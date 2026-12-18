import type { SymbolViewProps } from 'expo-symbols';

import catalog from '@/data/tools.json';

export type Tool = { name: string; slug: string; shortDescription: string };
export type Category = {
  id: string;
  slug: string;
  title: string;
  description: string;
  tools: Tool[];
};
export type ToolRef = Tool & { category: Category };

/** Generated from the website by `npm run sync-tools`. */
export const categories = catalog as Category[];

/** SF Symbol (iOS) and Material Symbol (Android) per category id. */
export const categoryIcons: Record<string, SymbolViewProps['name']> = {
  pdf: { ios: 'doc.richtext', android: 'picture_as_pdf' },
  image: { ios: 'photo', android: 'image' },
  office: { ios: 'doc.text', android: 'description' },
  video: { ios: 'film', android: 'movie' },
  audio: { ios: 'music.note', android: 'music_note' },
  security: { ios: 'lock.shield', android: 'shield' },
  archive: { ios: 'archivebox', android: 'folder_zip' },
  developer: { ios: 'chevron.left.forwardslash.chevron.right', android: 'code' },
  ai: { ios: 'sparkles', android: 'auto_awesome' },
};

export const allTools: ToolRef[] = categories.flatMap((category) =>
  category.tools.map((tool) => ({ ...tool, category }))
);

export function findCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function findTool(categorySlug: string, toolSlug: string): ToolRef | undefined {
  return allTools.find((t) => t.category.slug === categorySlug && t.slug === toolSlug);
}

const POPULAR_SLUGS = [
  'pdf-compress',
  'pdf-merge',
  'image-compressor',
  'jpg-to-pdf',
  'background-remover',
  'pdf-to-word',
  'ai-photo-editor',
  'video-compressor',
];

export const popularTools = POPULAR_SLUGS.map((slug) => allTools.find((t) => t.slug === slug)).filter(
  (t): t is ToolRef => Boolean(t)
);

export function searchTools(query: string): ToolRef[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return allTools.filter((tool) => {
    const haystack = `${tool.name} ${tool.shortDescription} ${tool.category.title}`.toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
}
