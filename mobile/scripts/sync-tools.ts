/**
 * Copies the tool catalog from the website (lib/tools-data.ts) into the app.
 * Run from mobile/: npm run sync-tools
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { toolCategories } from "../../lib/tools-data";

// Only tools that are built: the map's keys are their slugs. Read as text so
// the tool components (browser-only code) are never imported here.
const mapSource = readFileSync(resolve(__dirname, "../../lib/tool-component-map.ts"), "utf8");
const mapBody = mapSource.slice(mapSource.indexOf("export const toolComponentMap"));
const built = new Set([...mapBody.matchAll(/^\s+"([a-z0-9-]+)":/gm)].map((m) => m[1]));

const catalog = toolCategories.map((category) => ({
    id: category.id,
    slug: category.slug,
    title: category.title,
    description: category.description,
    tools: category.tools.filter((tool) => built.has(tool.slug)).map((tool) => ({
        name: tool.name,
        slug: tool.slug,
        shortDescription: tool.shortDescription,
    })),
}));

const out = resolve(__dirname, "../src/data/tools.json");
writeFileSync(out, JSON.stringify(catalog, null, 2) + "\n");
console.log(`Wrote ${catalog.reduce((n, c) => n + c.tools.length, 0)} tools in ${catalog.length} categories to ${out}`);
