"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bookmark,
  BookmarkCheck,
  MapPin,
  Clock,
  Briefcase,
  GitCompare,
} from "lucide-react";
import { toast } from "sonner";
import type { Job } from "@/types";
import { formatSalary, timeAgo, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CompanyLogo } from "@/components/ui/avatar";
import { getCompanyBySlug } from "@/data/companies";
import {
  useSavedJobs,
  useCompareJobs,
} from "@/hooks/use-local-storage";

interface JobCardProps {
  job: Job;
  index?: number;
  variant?: "grid" | "list";
  matchScore?: number;
}

export function JobCard({
  job,
  index = 0,
  variant = "grid",
  matchScore,
}: JobCardProps) {
  const { isSaved, toggleSave, hydrated } = useSavedJobs();
  const { isComparing, toggleCompare } = useCompareJobs();
  const company = getCompanyBySlug(job.companySlug);
  const saved = hydrated && isSaved(job.id);
  const comparing = isComparing(job.id);

  const onSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSave(job.id);
    toast.success(saved ? "Removed from saved" : "Job saved", {
      description: job.title,
    });
  };

  const onCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(job.id);
    toast.message(comparing ? "Removed from compare" : "Added to compare", {
      description: "Open Compare to review side by side",
      action: {
        label: "Compare",
        onClick: () => {
          window.location.href = "/compare";
        },
      },
    });
  };

  if (variant === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index * 0.04, 0.3) }}
      >
        <Link
          href={`/jobs/${job.id}`}
          className="group flex flex-col gap-4 rounded-2xl border border-border/60 bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-glow sm:flex-row sm:items-center"
        >
          <CompanyLogo
            name={job.company}
            logo={job.logo}
            color={company?.color}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h3 className="truncate text-base font-semibold tracking-tight group-hover:text-primary transition-colors">
                {job.title}
              </h3>
              {job.remote && <Badge variant="remote">Remote</Badge>}
              {typeof matchScore === "number" && (
                <Badge variant={matchScore >= 75 ? "success" : "default"}>
                  {matchScore}% match
                </Badge>
              )}
            </div>
            <p className="mb-2 text-sm text-muted-foreground">
              {job.company} · {job.location}
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" />
                {job.type}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {job.experience}
              </span>
              <span className="font-medium text-foreground">
                {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onCompare}
              aria-label="Compare job"
              className={cn(comparing && "text-primary")}
            >
              <GitCompare className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onSave}
              aria-label={saved ? "Unsave job" : "Save job"}
              className={cn(saved && "text-primary")}
            >
              {saved ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
            <Button size="sm" className="pointer-events-none">
              Apply
            </Button>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: Math.min(index * 0.05, 0.35), duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      <Link
        href={`/jobs/${job.id}`}
        className="group flex h-full flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-soft transition-all duration-300 hover:border-primary/25 hover:shadow-glow hover:bg-gradient-to-b hover:from-card hover:to-primary/[0.02]"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <CompanyLogo
            name={job.company}
            logo={job.logo}
            color={company?.color}
            size="md"
          />
          <div className="flex gap-1">
            {typeof matchScore === "number" && (
              <Badge variant={matchScore >= 75 ? "success" : "default"}>
                {matchScore}%
              </Badge>
            )}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onSave}
              aria-label={saved ? "Unsave job" : "Save job"}
              className={cn("opacity-70 group-hover:opacity-100", saved && "text-primary opacity-100")}
            >
              {saved ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        <h3 className="mb-1 line-clamp-2 text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
          {job.title}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground">{job.company}</p>

        <div className="mb-4 flex flex-wrap gap-2">
          {job.remote && <Badge variant="remote">Remote</Badge>}
          <Badge variant="secondary">{job.type}</Badge>
          <Badge variant="outline">{job.experience}</Badge>
        </div>

        <div className="mb-4 space-y-2 text-sm text-muted-foreground">
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {job.location}
          </p>
          <p className="font-semibold text-foreground">
            {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
          </p>
        </div>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {job.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="rounded-md px-2 py-0.5 text-[11px] text-muted-foreground">
              +{job.skills.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-border/50 pt-4">
          <span className="text-xs text-muted-foreground">
            {timeAgo(job.postedAt)}
          </span>
          <span className="text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
            View role →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function JobCardSkeleton({ variant = "grid" }: { variant?: "grid" | "list" }) {
  if (variant === "list") {
    return (
      <div className="flex animate-pulse items-center gap-4 rounded-2xl border border-border/60 bg-card p-5">
        <div className="h-11 w-11 rounded-xl bg-muted" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/3 rounded bg-muted" />
          <div className="h-3 w-1/4 rounded bg-muted" />
        </div>
      </div>
    );
  }
  return (
    <div className="animate-pulse rounded-2xl border border-border/60 bg-card p-6">
      <div className="mb-4 h-11 w-11 rounded-xl bg-muted" />
      <div className="mb-2 h-4 w-3/4 rounded bg-muted" />
      <div className="mb-4 h-3 w-1/3 rounded bg-muted" />
      <div className="mb-4 flex gap-2">
        <div className="h-5 w-16 rounded-lg bg-muted" />
        <div className="h-5 w-16 rounded-lg bg-muted" />
      </div>
      <div className="h-3 w-1/2 rounded bg-muted" />
    </div>
  );
}
