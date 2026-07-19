import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Job } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSalary(min: number, max: number, currency = "USD"): string {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    notation: min >= 1000 ? "compact" : "standard",
  });
  return `${formatter.format(min)} – ${formatter.format(max)}`;
}

export function formatSalaryFull(min: number, max: number, currency = "USD"): string {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });
  return `${formatter.format(min)} – ${formatter.format(max)}`;
}

export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)}w ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function absoluteUrl(path: string): string {
  const base =
    process.env.NEXT_PUBLIC_APP_URL ?? "https://careerflow-ai.vercel.app";
  return `${base}${path}`;
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function filterJobs(
  jobs: Job[],
  filters: {
    query?: string;
    location?: string;
    salaryMin?: number;
    experience?: string;
    category?: string;
    type?: string;
    remote?: boolean | null;
    company?: string;
    sort?: "newest" | "salary" | "relevant";
  }
): Job[] {
  let result = [...jobs];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q)) ||
        j.description.toLowerCase().includes(q) ||
        j.category.toLowerCase().includes(q)
    );
  }

  if (filters.location) {
    const loc = filters.location.toLowerCase();
    result = result.filter((j) => j.location.toLowerCase().includes(loc));
  }

  if (filters.salaryMin && filters.salaryMin > 0) {
    result = result.filter((j) => j.salary.max >= filters.salaryMin!);
  }

  if (filters.experience && filters.experience !== "All") {
    result = result.filter((j) => j.experience === filters.experience);
  }

  if (filters.category && filters.category !== "All") {
    result = result.filter((j) => j.category === filters.category);
  }

  if (filters.type && filters.type !== "All") {
    result = result.filter((j) => j.type === filters.type);
  }

  if (filters.remote === true) {
    result = result.filter((j) => j.remote);
  } else if (filters.remote === false) {
    result = result.filter((j) => !j.remote);
  }

  if (filters.company) {
    const c = filters.company.toLowerCase();
    result = result.filter((j) => j.company.toLowerCase().includes(c));
  }

  switch (filters.sort) {
    case "salary":
      result.sort((a, b) => b.salary.max - a.salary.max);
      break;
    case "newest":
      result.sort(
        (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
      );
      break;
    case "relevant":
    default:
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
  }

  return result;
}

export function paginate<T>(items: T[], page: number, perPage: number) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    total,
    totalPages,
    currentPage,
    perPage,
  };
}
