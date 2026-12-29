import Link from "next/link";
import { FilegoMark } from "@/components/filego-logo";
import { AuthLink } from "@/components/auth/auth-link";

const footerLinks = {
  Product: [
    { label: "All Tools", href: "/tools" },
    { label: "PDF Tools", href: "/tools/pdf-tools" },
    { label: "Image Tools", href: "/tools/image-tools" },
    { label: "AI Tools", href: "/tools/ai-tools" },
  ],
  Popular: [
    { label: "Compress Image", href: "/tools/image-tools/image-compressor" },
    { label: "Merge PDF", href: "/tools/pdf-tools/pdf-merge" },
    { label: "Split PDF", href: "/tools/pdf-tools/pdf-split" },
    { label: "JPG to PDF", href: "/tools/pdf-tools/jpg-to-pdf" },
  ],
  Resources: [
    { label: "Pricing", href: "/pricing" },
    { label: "Help Center", href: "/help" },
    { label: "Status", href: "/status" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Security", href: "/security" },
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
  ],
};

const BUILDER_URL =
  "https://devnavin.in/services?utm_source=filego&utm_medium=footer&utm_campaign=built_by#pricing";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/devnavinn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/devnavin/" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-muted/30">
      <div className="bg-gradient-brand pointer-events-none absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1.4fr]">
          <div className="max-w-md">
            <Link href="/" className="flex items-center gap-3">
              <FilegoMark size="lg" />

              <div>
                <div className="font-heading text-lg font-extrabold tracking-tight">
                  File<span className="text-gradient-brand">go</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Fast tools for modern file workflows
                </div>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Compress, convert, organize, and secure files with a clean product
              experience built for everyday work across PDF, image, document,
              and AI-powered workflows.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <AuthLink
                href="/register"
                className="bg-gradient-brand inline-flex rounded-full px-4 py-2 text-xs font-semibold text-white shadow-md shadow-primary/20 transition-opacity hover:opacity-90"
              >
                Sign up free
              </AuthLink>
              <Link
                href="/tools"
                className="inline-flex rounded-full border border-border/60 bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                Browse tools
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 xl:grid-cols-5">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  {title}
                </h4>

                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <a
          href={BUILDER_URL}
          target="_blank"
          rel="noopener"
          className="group mt-10 flex flex-col gap-2 rounded-2xl border border-border/60 bg-background/60 px-5 py-4 text-sm transition-colors hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">
              Built by Navin Kumar
            </span>{" "}
            — Need a fast custom web app or AI tool for your business?
          </p>
          <span className="shrink-0 font-semibold text-primary">
            See fixed-price packages at devnavin.in{" "}
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </a>

        <div className="mt-6 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 Filego. All rights reserved.</p>

          <div className="flex flex-wrap gap-4">
            {socialLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}