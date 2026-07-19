"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedJobs } from "@/data/jobs";
import { JobCard } from "@/components/jobs/job-card";
import { Button } from "@/components/ui/button";

export function FeaturedJobs() {
  const featured = getFeaturedJobs(6);

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Featured roles
            </h2>
            <p className="max-w-lg text-muted-foreground">
              Hand-picked opportunities from companies hiring ambitious talent right now.
            </p>
          </div>
          <Link href="/jobs">
            <Button variant="outline" className="gap-2">
              View all jobs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
