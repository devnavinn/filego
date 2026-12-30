import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PdfFormsTool } from "@/components/tools/pdf-forms-tool";
import { FORM_TEMPLATES } from "@/lib/pdf-form-templates";

type Props = {
    params: Promise<{ slug: string }>;
};

const MCQ_SLUG = "mcq-quiz";
const UPLOAD_SLUG = "upload";

function PageHeading({ title, description }: { title: string; description: string }) {
    return (
        <header className="mb-6">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
        </header>
    );
}

export async function generateStaticParams() {
    return [
        ...FORM_TEMPLATES.map((template) => ({ slug: template.id })),
        { slug: MCQ_SLUG },
        { slug: UPLOAD_SLUG },
    ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const alternates = { canonical: `https://www.filego.in/pdf-forms/${slug}` };

    if (slug === MCQ_SLUG) {
        return {
            alternates,
            title: "MCQ / Quiz Builder – Create a Fillable Quiz PDF",
            description:
                "Build a multiple-choice quiz or test with your own questions and answer choices, then download it as a fillable PDF.",
        };
    }

    if (slug === UPLOAD_SLUG) {
        return {
            alternates,
            title: "Upload Your PDF Form – Fill or Add Fields Online",
            description:
                "Upload any PDF to fill in its existing fields, or add new text fields and checkboxes to it, then download the completed document.",
        };
    }

    const template = FORM_TEMPLATES.find((t) => t.id === slug);
    if (!template) return {};

    return {
        alternates,
        title: `${template.name} – Free Fillable PDF Template`,
        description: template.description,
    };
}

export default async function PdfFormTemplatePage({ params }: Props) {
    const { slug } = await params;

    if (slug === MCQ_SLUG) {
        return (
            <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10">
                <PdfFormsTool initialMode="mcq" />
            </main>
        );
    }

    if (slug === UPLOAD_SLUG) {
        return (
            <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10">
                <PageHeading
                    title="Fill In a PDF Form Online"
                    description="Type into the fields of a PDF you already have, or add your own text fields and checkboxes."
                />
                <PdfFormsTool initialMode="upload" />
            </main>
        );
    }

    const template = FORM_TEMPLATES.find((t) => t.id === slug);
    if (!template) notFound();

    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10">
            <PageHeading title={`${template.name} Template`} description={template.description} />
            <PdfFormsTool initialTemplateId={template.id} />
        </main>
    );
}
