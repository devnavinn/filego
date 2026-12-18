import type { Metadata } from "next";

/** Pages loaded by the FileGo mobile app's WebView: no site chrome, never indexed. */
export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function NativeAppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <main className="min-h-screen bg-background text-foreground">{children}</main>;
}
