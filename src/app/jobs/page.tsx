import type { Metadata } from "next";
import { Suspense } from "react";
import { JobsExplorer } from "@/components/jobs/jobs-explorer";
import { JobCardSkeleton } from "@/components/jobs/job-card";

export const metadata: Metadata = {
  title: "Browse Jobs",
  description:
    "Search and filter 30+ tech roles across engineering, AI, product, and more. Sort by salary, relevance, or newest.",
};

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="mb-8 h-10 w-64 animate-pulse rounded-xl bg-muted" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <JobCardSkeleton key={i} />
            ))}
          </div>
        </div>
      }
    >
      <JobsExplorer />
    </Suspense>
  );
}
