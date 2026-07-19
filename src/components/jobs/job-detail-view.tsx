"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bookmark,
  BookmarkCheck,
  Share2,
  Link2,
  MapPin,
  Briefcase,
  Clock,
  Building2,
  ExternalLink,
  GitCompare,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import type { Job } from "@/types";
import { formatSalaryFull, timeAgo, copyToClipboard, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompanyLogo } from "@/components/ui/avatar";
import { JobCard } from "@/components/jobs/job-card";
import { getCompanyBySlug } from "@/data/companies";
import { getRelatedJobs } from "@/data/jobs";
import {
  useSavedJobs,
  useRecentlyViewed,
  useCompareJobs,
} from "@/hooks/use-local-storage";

interface JobDetailViewProps {
  job: Job;
}

export function JobDetailView({ job }: JobDetailViewProps) {
  const company = getCompanyBySlug(job.companySlug);
  const related = getRelatedJobs(job, 3);
  const { isSaved, toggleSave, hydrated } = useSavedJobs();
  const { addView } = useRecentlyViewed();
  const { isComparing, toggleCompare } = useCompareJobs();
  const saved = hydrated && isSaved(job.id);

  useEffect(() => {
    addView(job.id);
  }, [job.id, addView]);

  const apply = () => {
    toast.success("Application started", {
      description: `You're applying to ${job.title} at ${job.company}`,
    });
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: job.title, text: `${job.title} at ${job.company}`, url });
        return;
      } catch {
        /* fall through */
      }
    }
    await copyToClipboard(url);
    toast.success("Link copied to clipboard");
  };

  const copyLink = async () => {
    await copyToClipboard(window.location.href);
    toast.success("Job link copied");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft"
          >
            <div
              className={cn(
                "h-28 bg-gradient-to-r",
                company?.banner ?? "from-primary/80 to-accent/80"
              )}
            />
            <div className="relative px-6 pb-6 pt-0 sm:px-8">
              <div className="-mt-8 mb-5">
                <CompanyLogo
                  name={job.company}
                  logo={job.logo}
                  color={company?.color}
                  size="xl"
                  className="ring-4 ring-card"
                />
              </div>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="mb-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {job.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    <Link
                      href={`/companies/${job.companySlug}`}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {job.company}
                    </Link>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                    <span>·</span>
                    <span>Posted {timeAgo(job.postedAt)}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={apply}>Apply now</Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      toggleSave(job.id);
                      toast.success(saved ? "Removed from saved" : "Job saved");
                    }}
                    aria-label={saved ? "Unsave" : "Save"}
                  >
                    {saved ? (
                      <BookmarkCheck className="h-4 w-4" />
                    ) : (
                      <Bookmark className="h-4 w-4" />
                    )}
                    {saved ? "Saved" : "Save"}
                  </Button>
                  <Button variant="outline" size="icon" onClick={share} aria-label="Share">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {job.remote && <Badge variant="remote">Remote</Badge>}
                <Badge variant="secondary">{job.type}</Badge>
                <Badge variant="outline">{job.experience}</Badge>
                <Badge variant="accent">{job.category}</Badge>
                <Badge variant="default">
                  {formatSalaryFull(job.salary.min, job.salary.max, job.salary.currency)}
                </Badge>
              </div>
            </div>
          </motion.div>

          <Tabs defaultValue="overview">
            <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="responsibilities">Responsibilities</TabsTrigger>
              <TabsTrigger value="requirements">Requirements</TabsTrigger>
              <TabsTrigger value="benefits">Benefits</TabsTrigger>
              <TabsTrigger value="company">Company</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>About the role</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-muted-foreground">{job.description}</p>
                  <div className="mt-6">
                    <h4 className="mb-3 text-sm font-semibold">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((s) => (
                        <Badge key={s} variant="secondary">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="responsibilities">
              <Card>
                <CardHeader>
                  <CardTitle>Responsibilities</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="requirements">
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {job.requirements.map((r) => (
                      <li key={r} className="flex gap-3 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="benefits">
              <Card>
                <CardHeader>
                  <CardTitle>Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {job.benefits.map((b) => (
                      <li key={b} className="flex gap-3 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="company">
              <Card>
                <CardHeader>
                  <CardTitle>{job.company}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {company?.description}
                  </p>
                  <div className="grid gap-3 text-sm sm:grid-cols-2">
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Industry:</span>{" "}
                      {company?.industry}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Size:</span>{" "}
                      {company?.employees}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">HQ:</span>{" "}
                      {company?.location}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Founded:</span>{" "}
                      {company?.founded}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/companies/${job.companySlug}`}>
                      <Button variant="outline" size="sm">
                        <Building2 className="h-4 w-4" />
                        View company
                      </Button>
                    </Link>
                    {company?.website && (
                      <a href={company.website} target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="h-4 w-4" />
                          Website
                        </Button>
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-6 text-xl font-semibold tracking-tight">Related roles</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((j, i) => (
                  <JobCard key={j.id} job={j} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky apply card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="shadow-glow">
            <CardHeader>
              <CardTitle className="text-base">Quick apply</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  {job.type}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {job.experience} level
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </p>
                <p className="text-lg font-semibold text-foreground">
                  {formatSalaryFull(job.salary.min, job.salary.max, job.salary.currency)}
                </p>
                {job.applicants && (
                  <p className="text-xs text-muted-foreground">
                    {job.applicants} people have viewed this role
                  </p>
                )}
              </div>
              <Button className="w-full" onClick={apply}>
                Apply now
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    toggleSave(job.id);
                    toast.success(saved ? "Removed" : "Saved");
                  }}
                >
                  {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                  Save
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    toggleCompare(job.id);
                    toast.message(
                      isComparing(job.id) ? "Removed from compare" : "Added to compare"
                    );
                  }}
                >
                  <GitCompare className="h-4 w-4" />
                  Compare
                </Button>
              </div>
              <Button variant="ghost" size="sm" className="w-full" onClick={copyLink}>
                <Link2 className="h-4 w-4" />
                Copy job link
              </Button>
              <Link href="/ai-match" className="block">
                <Button variant="secondary" size="sm" className="w-full">
                  Check AI match score
                </Button>
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
