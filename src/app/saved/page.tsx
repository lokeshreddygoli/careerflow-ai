"use client";

import Link from "next/link";
import { jobs } from "@/data/jobs";
import { JobCard } from "@/components/jobs/job-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { useSavedJobs, useRecentlyViewed } from "@/hooks/use-local-storage";

export default function SavedJobsPage() {
  const { savedIds, clear, hydrated } = useSavedJobs();
  const { ids: recentIds } = useRecentlyViewed();

  const savedJobs = jobs.filter((j) => savedIds.includes(j.id));
  const recentJobs = jobs.filter((j) => recentIds.includes(j.id)).slice(0, 4);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 h-10 w-48 animate-pulse rounded-xl bg-muted" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Saved jobs
          </h1>
          <p className="text-muted-foreground">
            {savedJobs.length} bookmarked{" "}
            {savedJobs.length === 1 ? "role" : "roles"} · stored locally on this device
          </p>
        </div>
        {savedJobs.length > 0 && (
          <Button variant="outline" onClick={clear}>
            Clear all
          </Button>
        )}
      </div>

      {savedJobs.length === 0 ? (
        <EmptyState
          icon="saved"
          title="No saved jobs yet"
          description="Bookmark roles you love while browsing. They'll appear here so you can revisit and apply later."
          actionLabel="Browse jobs"
          actionHref="/jobs"
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedJobs.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>
      )}

      {recentJobs.length > 0 && (
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight">Recently viewed</h2>
            <Link href="/jobs">
              <Button variant="ghost" size="sm">
                Explore more
              </Button>
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recentJobs.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
