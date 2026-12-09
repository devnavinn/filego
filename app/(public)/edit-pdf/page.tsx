import { PdfEditorTool } from "@/components/tools/pdf-editor-tool";
import { JsonLd } from "@/components/seo/json-ld";
import { buildToolMetadata, buildToolJsonLd } from "@/lib/seo";
import { AdSlot } from "@/components/ads/ad-slot";

const path = "/edit-pdf";
const title = "Edit PDF – Add Text, Images, Shapes & More Online | Filego";
const description =
  "Edit existing PDF text in place — keeping its font, bold/italic, colour and background — or add text, images, signatures, highlights and shapes, then rotate, reorder and delete pages. Free, in your browser.";

export const metadata = buildToolMetadata({
  path,
  title,
  description,
  keywords: [
    "edit pdf",
    "edit pdf online free",
    "pdf editor",
    "add text to pdf",
    "annotate pdf online",
    "filego edit pdf",
  ],
});

export default function EditPdfPage() {
  const jsonLd = buildToolJsonLd({
    path,
    name: title,
    description,
    featureList: [
      "Edit existing text while keeping its font weight, style, colour and background",
      "Add text, images, signatures, highlights, shapes, and freehand drawing",
      "Undo and redo every change",
      "Whiteout, rotate, reorder, and delete pages",
      "Browser-based local processing",
      "Instant download, no signup required",
    ],
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10">
      <JsonLd data={jsonLd} />
      <PdfEditorTool />
      <AdSlot placement="tool" className="mt-10" />
    </main>
  );
}
