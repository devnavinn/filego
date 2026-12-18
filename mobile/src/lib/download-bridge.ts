import { Directory, File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';

/**
 * Web tools save results by clicking an <a download href="blob:..."> link, which a
 * WebView can't do. This script runs in the page before it loads, catches those
 * clicks, reads the blob and posts it to the app in base64 chunks.
 *
 * Each chunk is a whole number of 3-byte groups, so every chunk is valid base64
 * by itself and the app can append them to a file one by one.
 */
export const DOWNLOAD_BRIDGE_JS = `
(function () {
  if (window.__filegoBridge) return;
  window.__filegoBridge = true;

  var CHUNK = 3 * 256 * 1024;
  var nextId = 1;
  function post(msg) { window.ReactNativeWebView.postMessage(JSON.stringify(msg)); }

  // Tools often revoke the blob URL right after clicking; keep it alive long enough to read.
  var revoke = URL.revokeObjectURL.bind(URL);
  URL.revokeObjectURL = function (url) { setTimeout(function () { revoke(url); }, 120000); };

  function readChunk(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { var s = String(reader.result); resolve(s.slice(s.indexOf(',') + 1)); };
      reader.onerror = function () { reject(reader.error); };
      reader.readAsDataURL(blob);
    });
  }

  async function send(href, name) {
    var id = nextId++;
    try {
      var blob = await (await fetch(href)).blob();
      post({ type: 'download-start', id: id, name: name || 'filego-download', mime: blob.type || 'application/octet-stream', size: blob.size });
      for (var offset = 0, index = 0; offset < blob.size; offset += CHUNK, index++) {
        post({ type: 'download-chunk', id: id, index: index, data: await readChunk(blob.slice(offset, offset + CHUNK)) });
      }
      post({ type: 'download-end', id: id });
    } catch (e) {
      post({ type: 'download-error', id: id, message: String(e && e.message || e) });
    }
  }

  function isSaveLink(a) {
    if (!a || a.tagName !== 'A' || !a.href) return false;
    var local = a.href.indexOf('blob:') === 0 || a.href.indexOf('data:') === 0;
    return local || (a.hasAttribute('download') && a.origin === location.origin);
  }

  function intercept(a) {
    if (!isSaveLink(a)) return false;
    var name = a.getAttribute('download') || decodeURIComponent((a.pathname || '').split('/').pop() || '');
    send(a.href, name);
    return true;
  }

  // link.click() on links that are often never added to the page.
  var click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (!intercept(this)) click.call(this); };

  // a.dispatchEvent(new MouseEvent('click')), used by file-saver.
  var dispatch = EventTarget.prototype.dispatchEvent;
  EventTarget.prototype.dispatchEvent = function (event) {
    if (event && event.type === 'click' && this instanceof HTMLAnchorElement && intercept(this)) return false;
    return dispatch.call(this, event);
  };

  // Real taps on download links in the page.
  document.addEventListener('click', function (event) {
    var a = event.target && event.target.closest ? event.target.closest('a') : null;
    if (a && intercept(a)) { event.preventDefault(); event.stopPropagation(); }
  }, true);

  // window.open(blobUrl) to show a result.
  var open = window.open;
  window.open = function (url) {
    if (typeof url === 'string' && (url.indexOf('blob:') === 0 || url.indexOf('data:') === 0)) { send(url, ''); return null; }
    return open.apply(window, arguments);
  };
})();
true;
`;

type Incoming = {
  file: File;
  name: string;
  mime: string;
  /** Chunks are written in order; each write waits for the previous one. */
  writing: Promise<void>;
};

export type BridgeMessage =
  | { type: 'download-start'; id: number; name: string; mime: string; size: number }
  | { type: 'download-chunk'; id: number; index: number; data: string }
  | { type: 'download-end'; id: number }
  | { type: 'download-error'; id: number; message: string };

function safeFileName(name: string) {
  const cleaned = name.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '_').trim();
  return cleaned.slice(-120) || 'filego-download';
}

/** Receives files from DOWNLOAD_BRIDGE_JS and offers to save or share each one. */
export function createDownloadReceiver(callbacks: { onProgress?: (busy: boolean) => void } = {}) {
  const incoming = new Map<number, Incoming>();
  const downloadsDir = new Directory(Paths.cache, 'downloads');

  function fail(id: number, message: string) {
    const item = incoming.get(id);
    incoming.delete(id);
    if (item?.file.exists) item.file.delete();
    callbacks.onProgress?.(incoming.size > 0);
    Alert.alert('Download failed', message);
  }

  async function finish(item: Incoming) {
    callbacks.onProgress?.(incoming.size > 0);
    const buttons: { text: string; onPress?: () => void; style?: 'cancel' }[] = [
      { text: 'Share', onPress: () => void shareFile(item) },
    ];
    if (Platform.OS === 'android') {
      buttons.unshift({ text: 'Save to device', onPress: () => void saveToFolder(item) });
    }
    buttons.push({ text: 'Close', style: 'cancel' });
    Alert.alert('File ready', item.name, buttons);
  }

  async function shareFile(item: Incoming) {
    try {
      await Sharing.shareAsync(item.file.uri, { mimeType: item.mime, dialogTitle: item.name });
    } catch (error) {
      Alert.alert('Could not share', String(error));
    }
  }

  /** Android: the user picks a folder (Downloads, Documents…) through the system picker. */
  async function saveToFolder(item: Incoming) {
    try {
      const folder = await Directory.pickDirectoryAsync();
      const target = folder.createFile(item.name, item.mime);
      target.write(await item.file.bytes());
      Alert.alert('Saved', `${item.name} was saved.`);
    } catch (error) {
      const message = String(error);
      if (!/cancel/i.test(message)) Alert.alert('Could not save', message);
    }
  }

  return function handle(message: BridgeMessage) {
    switch (message.type) {
      case 'download-start': {
        if (!downloadsDir.exists) downloadsDir.create({ intermediates: true });
        const name = safeFileName(message.name);
        const file = new File(downloadsDir, `${message.id}-${Date.now()}`, name);
        file.create({ intermediates: true, overwrite: true });
        incoming.set(message.id, { file, name, mime: message.mime, writing: Promise.resolve() });
        callbacks.onProgress?.(true);
        break;
      }
      case 'download-chunk': {
        const item = incoming.get(message.id);
        if (!item) return;
        item.writing = item.writing.then(() => item.file.write(message.data, { encoding: 'base64', append: true }));
        item.writing.catch((error) => fail(message.id, String(error)));
        break;
      }
      case 'download-end': {
        const item = incoming.get(message.id);
        if (!item) return;
        item.writing.then(() => {
          incoming.delete(message.id);
          void finish(item);
        }, () => {});
        break;
      }
      case 'download-error':
        fail(message.id, message.message);
        break;
    }
  };
}
