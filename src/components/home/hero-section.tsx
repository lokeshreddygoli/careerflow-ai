"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight, Sparkles, MapPin, Command } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { POPULAR_SEARCHES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { MouseGlow } from "@/components/home/mouse-glow";
import { formatSalary, cn } from "@/lib/utils";
import { getFeaturedJobs } from "@/data/jobs";
import { jobs } from "@/data/jobs";

const floatingJobs = getFeaturedJobs(3);

const SUGGESTIONS_STORAGE = "careerflow-recent-searches";

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SUGGESTIONS_STORAGE);
      if (raw) setRecent(JSON.parse(raw) as string[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const liveSuggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const titles = jobs
      .filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.skills.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 5)
      .map((j) => j.title);
    return Array.from(new Set(titles));
  }, [query]);

  const search = (q?: string) => {
    const term = (q ?? query).trim();
    if (term) {
      const next = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
      setRecent(next);
      localStorage.setItem(SUGGESTIONS_STORAGE, JSON.stringify(next));
    }
    setOpen(false);
    router.push(term ? `/jobs?q=${encodeURIComponent(term)}` : "/jobs");
  };

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.22),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.3),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_15%,rgba(124,58,237,0.16),transparent)]" />
        <motion.div
          className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-primary/25 blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, 35, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.4] dark:opacity-[0.25]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(128,128,128,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,128,128,0.07) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse at 50% 30%, black 15%, transparent 72%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>
      <MouseGlow />

      <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border/50 bg-background/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-soft backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI-powered career matching · Live
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-3 text-sm font-medium tracking-wide text-primary"
          >
            Find smarter. Apply faster. Get hired.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-5 max-w-xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            Discover your next opportunity with{" "}
            <span className="bg-gradient-to-r from-primary via-blue-500 to-accent bg-clip-text text-transparent">
              AI-powered matching.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="mb-8 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            CareerFlow AI matches your skills to roles at the world&apos;s best
            companies — with instant scores, clear skill gaps, and a workflow built
            for focused candidates.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            ref={wrapRef}
            className="relative mb-4"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                search();
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setOpen(true);
                  }}
                  onFocus={() => setOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setOpen(false);
                  }}
                  placeholder="Role, skill, or company…"
                  className="h-12 border-border/60 bg-background/80 pl-11 pr-20 shadow-glow backdrop-blur-md"
                  aria-label="Search jobs"
                  aria-autocomplete="list"
                  aria-expanded={open}
                />
                <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
                  <Command className="h-2.5 w-2.5" />K
                </kbd>
              </div>
              <Button type="submit" size="lg" className="h-12 shrink-0 shadow-glow">
                Search
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <AnimatePresence>
              {open && (liveSuggestions.length > 0 || recent.length > 0 || !query) && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-border/60 bg-card/95 shadow-glow backdrop-blur-xl"
                  role="listbox"
                >
                  {liveSuggestions.length > 0 ? (
                    <div className="p-2">
                      <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Suggestions
                      </p>
                      {liveSuggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          role="option"
                          aria-selected={false}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted"
                          onClick={() => search(s)}
                        >
                          <Search className="h-3.5 w-3.5 text-muted-foreground" />
                          {s}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-2">
                      {recent.length > 0 && (
                        <>
                          <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Recent
                          </p>
                          {recent.map((s) => (
                            <button
                              key={s}
                              type="button"
                              className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted"
                              onClick={() => search(s)}
                            >
                              {s}
                            </button>
                          ))}
                        </>
                      )}
                      <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Popular
                      </p>
                      {POPULAR_SEARCHES.slice(0, 4).map((s) => (
                        <button
                          key={s}
                          type="button"
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted"
                          onClick={() => search(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-8 flex flex-wrap gap-2"
          >
            <span className="mr-1 self-center text-xs text-muted-foreground">Popular:</span>
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => search(term)}
                className={cn(
                  "rounded-full border border-border/50 bg-background/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-all",
                  "hover:border-primary/40 hover:bg-primary/5 hover:text-foreground hover:shadow-soft"
                )}
              >
                {term}
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mb-12 flex flex-wrap gap-3"
          >
            <Link href="/jobs">
              <Button size="lg" className="shadow-glow">
                Browse Jobs
              </Button>
            </Link>
            <Link href="/post-job">
              <Button size="lg" variant="outline" className="backdrop-blur-sm">
                Post a Job
              </Button>
            </Link>
            <Link href="/ai-match">
              <Button size="lg" variant="ghost">
                Try AI Match
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
            className="grid grid-cols-2 gap-6 rounded-2xl border border-border/50 bg-card/40 p-5 shadow-soft backdrop-blur-md sm:grid-cols-4"
          >
            <AnimatedCounter value={30} suffix="+" label="Companies" />
            <AnimatedCounter value={500} suffix="+" label="Jobs indexed" />
            <AnimatedCounter value={95} suffix="%" label="AI match accuracy" />
            <AnimatedCounter value={10} suffix="K+" label="Candidates" />
          </motion.div>
        </div>

        {/* Floating illustration */}
        <div className="relative hidden min-h-[460px] lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-accent/15 ring-1 ring-inset ring-white/10"
          />
          {floatingJobs.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
              className="absolute"
              style={{
                top: `${10 + i * 27}%`,
                left: i === 1 ? "4%" : i === 2 ? "14%" : "22%",
                right: i === 0 ? "6%" : "auto",
                zIndex: 3 - i,
              }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4.5 + i * 0.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="w-[310px] rounded-2xl border border-white/10 bg-card/80 p-5 shadow-glow backdrop-blur-xl"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-sm font-bold text-white shadow-soft">
                    {job.logo}
                  </div>
                  {job.remote && <Badge variant="remote">Remote</Badge>}
                </div>
                <p className="mb-0.5 font-semibold tracking-tight">{job.title}</p>
                <p className="mb-3 text-sm text-muted-foreground">{job.company}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {job.location.split(",")[0]}
                  </span>
                  <span className="font-medium text-foreground">
                    {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
