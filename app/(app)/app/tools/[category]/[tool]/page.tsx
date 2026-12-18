import { notFound } from "next/navigation";

import { ToolRenderer } from "@/components/tools/tool-renderer";
import { getToolBySlugs, toolCategories } from "@/lib/tools-data";

type Props = {
    params: Promise<{ category: string; tool: string }>;
};

export async function generateStaticParams() {
    return toolCategories.flatMap((category) =>
        category.tools.map((tool) => ({ category: category.slug, tool: tool.slug }))
    );
}

export async function generateMetadata({ params }: Props) {
    const { category, tool } = await params;
    const data = getToolBySlugs(category, tool);
    return { title: data?.tool.name ?? "Tool" };
}

/** The tool alone, for the mobile app. Title, back button and menus are native. */
export default async function NativeAppToolPage({ params }: Props) {
    const { category, tool } = await params;
    const data = getToolBySlugs(category, tool);

    if (!data) notFound();

    return (
        <div className="px-3 py-4">
            <ToolRenderer
                toolSlug={data.tool.slug}
                toolName={data.tool.name}
                categoryName={data.category.title}
                backHref={`/tools/${data.category.slug}`}
            />
        </div>
    );
}
