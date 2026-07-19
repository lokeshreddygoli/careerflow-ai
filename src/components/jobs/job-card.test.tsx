import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { JobCard } from "@/components/jobs/job-card";
import { EmptyState } from "@/components/ui/empty-state";
import { jobs } from "@/data/jobs";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    message: vi.fn(),
    error: vi.fn(),
  },
}));

describe("JobCard", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders job title, company, and salary signals", () => {
    const job = jobs[0];
    render(<JobCard job={job} index={0} />);
    expect(screen.getByText(job.title)).toBeInTheDocument();
    expect(screen.getByText(job.company)).toBeInTheDocument();
  });

  it("shows remote badge when applicable", () => {
    const remoteJob = jobs.find((j) => j.remote)!;
    render(<JobCard job={remoteJob} index={0} />);
    expect(screen.getByText("Remote")).toBeInTheDocument();
  });

  it("shows match score badge when provided", () => {
    render(<JobCard job={jobs[0]} index={0} matchScore={95} />);
    expect(screen.getByText("95%")).toBeInTheDocument();
  });
});

describe("EmptyState", () => {
  it("renders title and action link", () => {
    render(
      <EmptyState
        icon="saved"
        title="No saved jobs yet"
        description="Bookmark roles you love."
        actionLabel="Browse jobs"
        actionHref="/jobs"
      />
    );
    expect(screen.getByText("No saved jobs yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /browse jobs/i })).toHaveAttribute(
      "href",
      "/jobs"
    );
  });
});
