"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { jobs } from "@/data/jobs";
import { companies } from "@/data/companies";
import {
  EXPERIENCE_LEVELS,
  JOB_TYPES,
  CATEGORIES,
  JOBS_PER_PAGE,
} from "@/lib/constants";
import { filterJobs, paginate, cn } from "@/lib/utils";
import { JobCard, JobCardSkeleton } from "@/components/jobs/job-card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/ui/empty-state";
import { CareerTipsSidebar } from "@/components/shared/career-tips-sidebar";
import { SalaryInsightsChart } from "@/components/shared/salary-insights-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ViewMode } from "@/types";
import { useDebounce } from "@/hooks/use-local-storage";

export function JobsExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewMode>("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const debouncedQuery = useDebounce(query, 250);

  const location = searchParams.get("location") ?? "";
  const salaryMin = Number(searchParams.get("salaryMin") ?? 0);
  const experience = searchParams.get("experience") ?? "All";
  const category = searchParams.get("category") ?? "All";
  const type = searchParams.get("type") ?? "All";
  const remoteParam = searchParams.get("remote");
  const remote =
    remoteParam === "true" ? true : remoteParam === "false" ? false : null;
  const company = searchParams.get("company") ?? "";
  const sort = (searchParams.get("sort") as "newest" | "salary" | "relevant") ?? "relevant";
  const page = Number(searchParams.get("page") ?? 1);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, [searchParams]);

  const updateParams = useCallback(
    (updates: Record<string, string | null>, resetPage = true) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "" || value === "All") params.delete(key);
        else params.set(key, value);
      });
      if (resetPage) params.delete("page");
      startTransition(() => {
        setLoading(true);
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [pathname, router, searchParams]
  );

  useEffect(() => {
    if (debouncedQuery !== (searchParams.get("q") ?? "")) {
      updateParams({ q: debouncedQuery || null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const filtered = useMemo(
    () =>
      filterJobs(jobs, {
        query: searchParams.get("q") ?? "",
        location,
        salaryMin,
        experience,
        category,
        type,
        remote,
        company,
        sort,
      }),
    [searchParams, location, salaryMin, experience, category, type, remote, company, sort]
  );

  const { items, total, totalPages, currentPage } = paginate(
    filtered,
    page,
    JOBS_PER_PAGE
  );

  const clearFilters = () => {
    setQuery("");
    router.push("/jobs");
    setLoading(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Find your next role
        </h1>
        <p className="text-muted-foreground">
          {total} opportunities matching your filters
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search title, skill, company…"
          className="lg:max-w-md"
          aria-label="Search jobs"
        />
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <Select
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            aria-label="Sort jobs"
            className="w-auto min-w-[160px]"
          >
            <option value="relevant">Most Relevant</option>
            <option value="newest">Newest</option>
            <option value="salary">Highest Salary</option>
          </Select>
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setFiltersOpen((o) => !o)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
          <div className="ml-auto flex items-center gap-1 rounded-xl border border-border p-1">
            <Button
              variant={view === "grid" ? "secondary" : "ghost"}
              size="icon-sm"
              aria-label="Grid view"
              onClick={() => setView("grid")}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="icon-sm"
              aria-label="List view"
              onClick={() => setView("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside
          className={cn(
            "space-y-6",
            filtersOpen ? "block" : "hidden lg:block"
          )}
        >
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-base">Filters</CardTitle>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-3.5 w-3.5" />
                Clear
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="loc">Location</Label>
                <Input
                  id="loc"
                  defaultValue={location}
                  placeholder="City or country"
                  onBlur={(e) => updateParams({ location: e.target.value || null })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salary">Min salary</Label>
                <Select
                  id="salary"
                  value={String(salaryMin || 0)}
                  onChange={(e) =>
                    updateParams({
                      salaryMin: e.target.value === "0" ? null : e.target.value,
                    })
                  }
                >
                  <option value="0">Any</option>
                  <option value="50000">$50k+</option>
                  <option value="100000">$100k+</option>
                  <option value="150000">$150k+</option>
                  <option value="200000">$200k+</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="exp">Experience</Label>
                <Select
                  id="exp"
                  value={experience}
                  onChange={(e) => updateParams({ experience: e.target.value })}
                >
                  {EXPERIENCE_LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cat">Category</Label>
                <Select
                  id="cat"
                  value={category}
                  onChange={(e) => updateParams({ category: e.target.value })}
                >
                  <option value="All">All</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Job type</Label>
                <Select
                  id="type"
                  value={type}
                  onChange={(e) => updateParams({ type: e.target.value })}
                >
                  {JOB_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="remote">Remote</Label>
                <Select
                  id="remote"
                  value={remote === null ? "all" : remote ? "true" : "false"}
                  onChange={(e) =>
                    updateParams({
                      remote: e.target.value === "all" ? null : e.target.value,
                    })
                  }
                >
                  <option value="all">All</option>
                  <option value="true">Remote only</option>
                  <option value="false">On-site</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Select
                  id="company"
                  value={company || "All"}
                  onChange={(e) =>
                    updateParams({
                      company: e.target.value === "All" ? null : e.target.value,
                    })
                  }
                >
                  <option value="All">All</option>
                  {companies.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="hidden lg:block">
            <CardHeader>
              <CardTitle className="text-base">Salary insights</CardTitle>
            </CardHeader>
            <CardContent>
              <SalaryInsightsChart />
            </CardContent>
          </Card>

          <div className="hidden lg:block">
            <CareerTipsSidebar />
          </div>
        </aside>

        <div>
          {loading || isPending ? (
            <div
              className={cn(
                "grid gap-5",
                view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
              )}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <JobCardSkeleton key={i} variant={view} />
              ))}
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              icon="search"
              title="No jobs found"
              description="Try adjusting filters or clearing your search to see more opportunities."
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          ) : (
            <>
              <div
                className={cn(
                  "grid gap-5",
                  view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
                )}
              >
                {items.map((job, i) => (
                  <JobCard key={job.id} job={job} index={i} variant={view} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={currentPage <= 1}
                    aria-label="Previous page"
                    onClick={() =>
                      updateParams({ page: String(currentPage - 1) }, false)
                    }
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="px-3 text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={currentPage >= totalPages}
                    aria-label="Next page"
                    onClick={() =>
                      updateParams({ page: String(currentPage + 1) }, false)
                    }
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
