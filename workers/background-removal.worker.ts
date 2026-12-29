/// <reference lib="webworker" />

import * as ort from "onnxruntime-web/wasm";

import type { BackgroundModel, WorkerRequest, WorkerResponse } from "@/lib/background-removal";

// Threads need cross-origin isolation, which would break ads and sign-in.
ort.env.wasm.numThreads = 1;

const CACHE_NAME = "filego-background-remover-v1";

type ModelConfig = {
    url: string;
    bytes: number;
    size: number;
    mean: [number, number, number];
    std: [number, number, number];
    /** The model returns raw scores that still need a sigmoid. */
    logits: boolean;
};

// Pinned to exact revisions so the files can't change under us.
const MODELS: Record<BackgroundModel, ModelConfig> = {
    // ormbg, Apache 2.0
    light: {
        url: "https://huggingface.co/onnx-community/ormbg-ONNX/resolve/034e2d884afbab897e10e78fc5bb566b29533fd6/onnx/model_quantized.onnx",
        bytes: 44_315_205,
        size: 1024,
        mean: [0, 0, 0],
        std: [1, 1, 1],
        logits: false,
    },
    // BiRefNet_lite at 512px, MIT. Needs about 2 GB of memory.
    detailed: {
        url: "https://huggingface.co/studioludens/birefnet-lite-512/resolve/962e67969ec6acec9c19fab76acee4f5e22e990c/onnx/model_fp16.onnx",
        bytes: 98_484_532,
        size: 512,
        mean: [0.485, 0.456, 0.406],
        std: [0.229, 0.224, 0.225],
        logits: true,
    },
};

const post = (message: WorkerResponse, transfer: Transferable[] = []) => self.postMessage(message, { transfer });

class DownloadError extends Error {}

async function readCache(url: string) {
    try {
        const hit = await (await caches.open(CACHE_NAME)).match(url);
        return hit ? await hit.arrayBuffer() : null;
    } catch {
        return null; // Private windows can block storage.
    }
}

/** Downloads a file with progress and keeps it for the next visit. */
async function download(url: string, expectedBytes: number, onProgress: (loaded: number) => void) {
    const cached = await readCache(url);
    if (cached?.byteLength === expectedBytes) return cached;

    const response = await fetch(url);
    if (!response.ok || !response.body) throw new Error(`Download failed (${response.status})`);

    const chunks: Uint8Array<ArrayBuffer>[] = [];
    let loaded = 0;
    const reader = response.body.getReader();
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.byteLength;
        onProgress(loaded);
    }
    if (loaded !== expectedBytes) throw new Error("Download was incomplete");

    const blob = new Blob(chunks);
    try {
        await (await caches.open(CACHE_NAME)).put(url, new Response(blob));
    } catch {
        // No room or storage blocked: the tool still works, it just downloads again next time.
    }
    return blob.arrayBuffer();
}

let session: Promise<ort.InferenceSession> | null = null;

async function createSession(model: BackgroundModel) {
    const { url, bytes } = MODELS[model];
    let data: ArrayBuffer;
    try {
        data = await download(url, bytes, (loaded) => post({ type: "download", progress: loaded / bytes }));
    } catch (err) {
        console.error("background remover download failed", err);
        throw new DownloadError();
    }
    post({ type: "starting" });
    return ort.InferenceSession.create(new Uint8Array(data), { executionProviders: ["wasm"] });
}

async function run({ id, model, pixels: buffer }: WorkerRequest) {
    // Each worker only ever serves one model; the page starts a new worker to switch.
    session ??= createSession(model).catch((err) => {
        session = null;
        throw err;
    });
    const loaded = await session;
    post({ type: "processing" });

    const { size, mean, std, logits } = MODELS[model];
    const pixels = new Uint8ClampedArray(buffer);
    const input = new Float32Array(3 * size * size);
    for (let i = 0; i < size * size; i++) {
        for (let c = 0; c < 3; c++) {
            input[c * size * size + i] = (pixels[i * 4 + c] / 255 - mean[c]) / std[c];
        }
    }

    const tensor = new ort.Tensor("float32", input, [1, 3, size, size]);
    const output = await loaded.run({ [loaded.inputNames[0]]: tensor });
    const scores = output[loaded.outputNames[0]].data as Float32Array;

    // A white image whose transparency is the mask.
    const mask = new Uint8ClampedArray(size * size * 4).fill(255);
    let kept = 0;
    for (let i = 0; i < size * size; i++) {
        const alpha = logits ? 1 / (1 + Math.exp(-scores[i])) : scores[i];
        mask[i * 4 + 3] = alpha * 255;
        if (alpha > 0.5) kept++;
    }
    post({ type: "done", id, mask: mask.buffer, kept: kept / (size * size) }, [mask.buffer]);
}

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
    run(event.data).catch((err) => {
        console.error("background remover failed", err);
        post({ type: "error", id: event.data.id, reason: err instanceof DownloadError ? "download" : "run" });
    });
};
