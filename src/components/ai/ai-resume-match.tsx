"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Sparkles, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { jobs } from "@/data/jobs";
import { DEMO_RESUME } from "@/lib/constants";
import { calculateAllMatches } from "@/lib/match-engine";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "@/components/ui/circular-progress";
import { JobCard } from "@/components/jobs/job-card";
import type { MatchResult } from "@/types";

async function extractPdfText(file: File): Promise<string | null> {
  try {
    const pdfjs = await import("pdfjs-dist");
    // Use CDN worker for browser compatibility
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
    const buffer = await file.arrayBuffer();
    const doc = await pdfjs.getDocument({ data: buffer }).promise;
    const pages: string[] = [];
    for (let i = 1; i <= Math.min(doc.numPages, 8); i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      const text = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ");
      pages.push(text);
    }
    const joined = pages.join("\n").trim();
    return joined.length > 40 ? joined : null;
  } catch {
    return null;
  }
}

export function AiResumeMatch() {
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<
    Array<(typeof jobs)[0] & { match: MatchResult }> | null
  >(null);
  const [selected, setSelected] = useState<
    ((typeof jobs)[0] & { match: MatchResult }) | null
  >(null);

  const analyze = useCallback(async (text: string) => {
    setAnalyzing(true);
    await new Promise((r) => setTimeout(r, 900));
    const matched = calculateAllMatches(text, jobs);
    setResults(matched);
    setSelected(matched[0] ?? null);
    setAnalyzing(false);
    toast.success("Match analysis complete", {
      description: `Scored against ${jobs.length} open roles`,
    });
  }, []);

  const onFile = async (file: File | null) => {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      toast.error("Please upload a PDF resume");
      return;
    }
    setFileName(file.name);
    toast.message("Extracting text from PDF…");
    const extracted = await extractPdfText(file);
    if (extracted) {
      setResumeText(extracted);
      toast.success("Resume text extracted");
      await analyze(extracted);
    } else {
      toast.message("Using demo resume text", {
        description: "PDF extraction unavailable — demo profile loaded instead.",
      });
      setResumeText(DEMO_RESUME);
      await analyze(DEMO_RESUME);
    }
  };

  const useDemo = async () => {
    setFileName("demo-resume.pdf");
    setResumeText(DEMO_RESUME);
    await analyze(DEMO_RESUME);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Showcase feature
        </div>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          AI Resume Match
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Upload your PDF resume. We extract skills and score every open role —
          showing matched skills, gaps, and a personalized recommendation. No
          external AI required.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Upload resume</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <label
                htmlFor="resume-upload"
                className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-muted/30 px-6 py-12 transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                <Upload className="mb-3 h-8 w-8 text-muted-foreground" />
                <p className="mb-1 text-sm font-medium">
                  Drop your PDF here or click to browse
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF only · Max ~5MB recommended
                </p>
                <input
                  id="resume-upload"
                  type="file"
                  accept="application/pdf,.pdf"
                  className="sr-only"
                  onChange={(e) => onFile(e.target.files?.[0] ?? null)}
                />
              </label>

              {fileName && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  {fileName}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Button onClick={useDemo} variant="secondary" disabled={analyzing}>
                  Use demo resume
                </Button>
                <Button
                  onClick={() => resumeText && analyze(resumeText)}
                  disabled={!resumeText || analyzing}
                >
                  {analyzing ? "Analyzing…" : "Analyze matches"}
                </Button>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="resume-text">
                  Resume text
                </label>
                <Textarea
                  id="resume-text"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste resume text or upload a PDF…"
                  className="min-h-[180px] font-mono text-xs"
                />
              </div>
            </CardContent>
          </Card>

          <AnimatePresence>
            {analyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-border/60 bg-card p-8 text-center shadow-soft"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                  className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10"
                >
                  <Sparkles className="h-6 w-6 text-primary" />
                </motion.div>
                <p className="font-medium">Matching your profile…</p>
                <p className="text-sm text-muted-foreground">
                  Scoring skills across {jobs.length} roles
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {results && !analyzing && (
            <div>
              <h2 className="mb-4 text-xl font-semibold tracking-tight">
                Top matches
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {results.slice(0, 6).map((job, i) => (
                  <div
                    key={job.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelected(job)}
                    onKeyDown={(e) => e.key === "Enter" && setSelected(job)}
                    className={
                      selected?.id === job.id
                        ? "rounded-2xl ring-2 ring-primary"
                        : ""
                    }
                  >
                    <JobCard job={job} index={i} matchScore={job.match.score} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="shadow-glow">
                <CardHeader>
                  <CardTitle className="text-base">Match breakdown</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {selected.title} · {selected.company}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-center gap-4">
                    <CircularProgress
                      value={selected.match.score}
                      label="Match"
                      size={120}
                    />
                    <CircularProgress
                      value={selected.match.confidence}
                      label="Confidence"
                      size={120}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl bg-muted/50 p-3">
                      <p className="text-lg font-semibold">{selected.match.resumeScore}%</p>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Resume score
                      </p>
                    </div>
                    <div className="rounded-xl bg-muted/50 p-3">
                      <p className="text-lg font-semibold">
                        {selected.match.compatibilityScore}%
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Compatibility
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      Matched skills
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.match.matchedSkills.length ? (
                        selected.match.matchedSkills.map((s) => (
                          <Badge key={s} variant="success">
                            {s}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-xs text-muted-foreground">None detected</p>
                      )}
                    </div>
                    {Object.entries(selected.match.matchedByGroup).length > 0 && (
                      <div className="mt-3 space-y-2">
                        {Object.entries(selected.match.matchedByGroup).map(
                          ([group, skills]) => (
                            <p key={group} className="text-xs text-muted-foreground">
                              <span className="font-medium text-foreground">{group}:</span>{" "}
                              {(skills as string[]).join(", ")}
                            </p>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
                      <XCircle className="h-4 w-4 text-warning" />
                      Missing skills
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.match.missingSkills.length ? (
                        selected.match.missingSkills.map((s) => (
                          <Badge key={s} variant="warning">
                            {s}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-xs text-muted-foreground">Full coverage</p>
                      )}
                    </div>
                    {selected.match.missingSkills.slice(0, 3).map((skill) => (
                      <p key={skill} className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        <span className="font-medium text-foreground">{skill}:</span>{" "}
                        {selected.match.missingExplanations[skill]}
                      </p>
                    ))}
                  </div>

                  {selected.match.learningSuggestions.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold">Learning suggestions</h4>
                      {selected.match.learningSuggestions.map((tip) => (
                        <div
                          key={tip.skill}
                          className="rounded-xl border border-border/60 bg-background/50 p-3"
                        >
                          <p className="text-xs font-semibold text-primary">{tip.skill}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{tip.reason}</p>
                          <p className="mt-1 text-xs text-foreground/80">→ {tip.action}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="rounded-xl bg-muted/50 p-4">
                    <h4 className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold">
                      <Sparkles className="h-4 w-4 text-primary" />
                      AI recommendation
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {selected.match.recommendation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center py-12 text-center">
                <Sparkles className="mb-3 h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Upload a resume or use the demo to see match scores and skill gaps.
                </p>
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
