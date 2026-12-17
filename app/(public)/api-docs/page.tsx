import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

// Placeholder until the docs exist; keep it out of search results.
export const metadata: Metadata = {
  title: "API Docs | Filego",
  robots: { index: false, follow: true },
};

export default function ApiDocsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <ComingSoon
        title="API documentation is coming soon."
        description="We’re preparing developer docs for the Filego API, including authentication, endpoints, request examples, and integration guides for file workflows."
        launchDate="2026-08-10T00:00:00"
        backHref="/"
      />
    </main>
  );
}