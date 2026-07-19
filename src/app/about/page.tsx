import { Sparkles, Target, Zap, Shield, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OWNER, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { GithubIcon } from "@/components/ui/social-icons";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_NAME} — built by ${OWNER.name}. AI-powered job matching to find smarter, apply faster, and get hired.`,
  authors: [{ name: OWNER.name, url: OWNER.githubUrl }],
};

const values = [
  {
    icon: Target,
    title: "Signal over noise",
    description:
      "We optimize for relevant matches, not endless scroll. Every feature should help you decide faster.",
  },
  {
    icon: Zap,
    title: "Speed with craft",
    description:
      "Command palette, instant filters, dark mode, and motion — the details that make a product feel alive.",
  },
  {
    icon: Shield,
    title: "Privacy-minded",
    description:
      "Saved jobs and compare lists stay in your browser. Resume matching runs locally with keyword intelligence.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        About {SITE_NAME}
      </div>
      <h1 className="mb-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        {SITE_TAGLINE}
      </h1>
      <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
        {SITE_NAME} is a modern job board built for ambitious professionals and
        the teams who hire them. It combines premium product design with practical
        AI matching — so you spend less time searching and more time interviewing.
      </p>
      <p className="mb-8 leading-relaxed text-muted-foreground">
        Inspired by the craft of Linear, Vercel, Stripe, Notion, and Raycast, this
        project was designed and engineered by{" "}
        <strong className="font-semibold text-foreground">{OWNER.name}</strong> as a
        production-quality portfolio flagship — the kind of product you&apos;d
        ship at a funded startup.
      </p>

      <div className="mb-12 flex flex-wrap gap-3">
        <a href={OWNER.repoUrl} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <GithubIcon className="h-4 w-4" />
            View on GitHub
          </Button>
        </a>
        <a href={OWNER.liveDemoUrl} target="_blank" rel="noopener noreferrer">
          <Button size="sm">
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </Button>
        </a>
      </div>

      <div className="mb-16 grid gap-6 sm:grid-cols-3">
        {values.map((v) => (
          <div
            key={v.title}
            className="rounded-2xl border border-border/60 bg-card p-5 shadow-soft"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <v.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-1.5 text-sm font-semibold">{v.title}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {v.description}
            </p>
          </div>
        ))}
      </div>

      <section id="author" className="mb-12 scroll-mt-24">
        <h2 className="mb-3 text-xl font-semibold tracking-tight">Author</h2>
        <p className="mb-2 text-muted-foreground">
          <span className="font-medium text-foreground">{OWNER.name}</span>
          {" · "}
          Software Engineer
        </p>
        <p className="text-sm text-muted-foreground">
          GitHub:{" "}
          <a
            href={OWNER.githubUrl}
            className="text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            @{OWNER.github}
          </a>
          {" · "}
          Email:{" "}
          <a
            href={`mailto:${OWNER.email}`}
            className="text-primary underline-offset-2 hover:underline"
          >
            {OWNER.email}
          </a>
        </p>
      </section>

      <section id="careers" className="mb-12 scroll-mt-24">
        <h2 className="mb-3 text-xl font-semibold tracking-tight">Careers</h2>
        <p className="mb-4 text-muted-foreground">
          This is a portfolio product with mock listings. Explore open roles on the
          board to experience the candidate journey.
        </p>
        <Link href="/jobs">
          <Button>See open roles</Button>
        </Link>
      </section>

      <section id="contact" className="mb-12 scroll-mt-24">
        <h2 className="mb-3 text-xl font-semibold tracking-tight">Contact</h2>
        <p className="text-muted-foreground">
          Reach {OWNER.name} at{" "}
          <a href={`mailto:${OWNER.email}`} className="text-primary hover:underline">
            {OWNER.email}
          </a>{" "}
          · Press and partnerships welcome.
        </p>
      </section>

      <section id="privacy" className="mb-12 scroll-mt-24">
        <h2 className="mb-3 text-xl font-semibold tracking-tight">Privacy</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Bookmarks, recently viewed, and compare lists are stored in localStorage on
          your device. Resume text used for matching is processed in-browser and is
          not uploaded to a server in this demo.
        </p>
      </section>

      <section id="terms" className="scroll-mt-24">
        <h2 className="mb-3 text-xl font-semibold tracking-tight">Terms</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {SITE_NAME} is a demonstration product with mock job data by {OWNER.name}.
          Listings are illustrative and not real employment offers unless otherwise
          stated. Licensed under MIT.
        </p>
      </section>
    </div>
  );
}
