import Link from "next/link";
import { Mail, Sparkles } from "lucide-react";
import {
  OWNER,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_VERSION,
} from "@/lib/constants";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/jobs", label: "Browse Jobs" },
      { href: "/companies", label: "Companies" },
      { href: "/ai-match", label: "AI Resume Match" },
      { href: "/post-job", label: "Post a Job" },
      { href: "/compare", label: "Compare Jobs" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/about", label: "About" },
      { href: "/saved", label: "Saved Jobs" },
      { href: "/jobs?remote=true", label: "Remote Roles" },
      { href: "/jobs?category=AI", label: "AI Jobs" },
      { href: "/jobs?sort=salary", label: "Top Salaries" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: OWNER.repoUrl, label: "GitHub Repository", external: true },
      { href: `${OWNER.repoUrl}/issues`, label: "Issues", external: true },
      { href: "/about#privacy", label: "Privacy" },
      { href: "/about#terms", label: "Terms" },
      { href: `${OWNER.repoUrl}/blob/main/LICENSE`, label: "MIT License", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-muted/25">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-4 inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent shadow-glow">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-[15px] font-semibold tracking-tight">
                {SITE_NAME}
              </span>
            </Link>
            <p className="mb-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE_TAGLINE}
            </p>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              AI-powered job matching for ambitious professionals — built as a
              production-grade portfolio product by{" "}
              <span className="font-medium text-foreground">{OWNER.name}</span>.
            </p>
            <div className="flex gap-2">
              {[
                { icon: GithubIcon, label: "GitHub", href: OWNER.githubUrl },
                { icon: LinkedinIcon, label: "LinkedIn", href: OWNER.linkedinUrl },
                { icon: Mail, label: "Email", href: `mailto:${OWNER.email}` },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground hover:shadow-soft"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-semibold tracking-tight">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {SITE_NAME}. Built by{" "}
            <a
              href={OWNER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-2 hover:underline"
            >
              {OWNER.name}
            </a>
            . MIT License.
          </p>
          <p className="text-xs text-muted-foreground">
            v{SITE_VERSION} ·{" "}
            <a
              href={OWNER.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              github.com/{OWNER.github}/careerflow-ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
