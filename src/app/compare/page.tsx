"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { jobs } from "@/data/jobs";
import { formatSalaryFull, cn } from "@/lib/utils";
import { useCompareJobs } from "@/hooks/use-local-storage";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CompanyLogo } from "@/components/ui/avatar";
import { getCompanyBySlug } from "@/data/companies";
import type { Job } from "@/types";

export default function ComparePage() {
  const { ids, clear, hydrated, toggleCompare } = useCompareJobs();
  const compared = jobs.filter((j) => ids.includes(j.id));

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="h-64 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  if (compared.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-3xl font-semibold tracking-tight">Compare jobs</h1>
        <EmptyState
          icon="inbox"
          title="Nothing to compare"
          description="Add up to 3 roles from job cards or detail pages, then return here for a side-by-side view."
          actionLabel="Browse jobs"
          actionHref="/jobs"
        />
      </div>
    );
  }

  const rows: { label: string; get: (j: Job) => ReactNode }[] = [
    {
      label: "Company",
      get: (j) => j.company,
    },
    {
      label: "Salary",
      get: (j) => formatSalaryFull(j.salary.min, j.salary.max, j.salary.currency),
    },
    { label: "Location", get: (j) => j.location },
    { label: "Remote", get: (j) => (j.remote ? "Yes" : "No") },
    { label: "Type", get: (j) => j.type },
    { label: "Experience", get: (j) => j.experience },
    { label: "Category", get: (j) => j.category },
    {
      label: "Skills",
      get: (j) => (
        <div className="flex flex-wrap gap-1">
          {j.skills.slice(0, 5).map((s) => (
            <Badge key={s} variant="secondary" className="text-[10px]">
              {s}
            </Badge>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight">Compare jobs</h1>
          <p className="text-muted-foreground">
            Side-by-side view of {compared.length} selected{" "}
            {compared.length === 1 ? "role" : "roles"}
          </p>
        </div>
        <Button variant="outline" onClick={clear}>
          Clear compare
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-soft">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="w-36 p-4 font-medium text-muted-foreground"> </th>
              {compared.map((job) => {
                const company = getCompanyBySlug(job.companySlug);
                return (
                  <th key={job.id} className="p-4 align-top">
                    <div className="mb-3">
                      <CompanyLogo
                        name={job.company}
                        logo={job.logo}
                        color={company?.color}
                        size="md"
                      />
                    </div>
                    <Link
                      href={`/jobs/${job.id}`}
                      className="font-semibold tracking-tight hover:text-primary"
                    >
                      {job.title}
                    </Link>
                    <div className="mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleCompare(job.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.label}
                className={cn("border-b border-border/50", i % 2 === 0 && "bg-muted/20")}
              >
                <td className="p-4 font-medium text-muted-foreground">{row.label}</td>
                {compared.map((job) => (
                  <td key={job.id} className="p-4">
                    {row.get(job)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
