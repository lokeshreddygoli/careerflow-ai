import { describe, expect, it } from "vitest";
import {
  calculateMatch,
  calculateAllMatches,
  extractResumeKeywords,
  resumeContainsSkill,
} from "@/lib/match-engine";
import { jobs } from "@/data/jobs";
import { DEMO_RESUME } from "@/lib/constants";
import { postJobSchema, newsletterSchema } from "@/lib/validations";
import { filterJobs, formatSalary, slugify } from "@/lib/utils";

describe("match-engine", () => {
  it("detects React and TypeScript in demo resume", () => {
    expect(resumeContainsSkill(DEMO_RESUME, "React")).toBe(true);
    expect(resumeContainsSkill(DEMO_RESUME, "TypeScript")).toBe(true);
    expect(resumeContainsSkill(DEMO_RESUME, "Kubernetes")).toBe(false);
  });

  it("extracts canonical keywords from resume text", () => {
    const keywords = extractResumeKeywords(DEMO_RESUME);
    expect(keywords).toContain("react");
    expect(keywords).toContain("typescript");
    expect(keywords.length).toBeGreaterThan(5);
  });

  it("returns enriched match result for a frontend job", () => {
    const frontend = jobs.find((j) => j.id === "job-001")!;
    const match = calculateMatch(DEMO_RESUME, frontend);
    expect(match.score).toBeGreaterThan(50);
    expect(match.matchedSkills.length).toBeGreaterThan(0);
    expect(match.confidence).toBeGreaterThan(0);
    expect(match.resumeScore).toBeGreaterThan(40);
    expect(match.compatibilityScore).toBe(match.score);
    expect(match.learningSuggestions.length).toBeGreaterThanOrEqual(0);
    expect(Object.keys(match.matchedByGroup).length).toBeGreaterThan(0);
  });

  it("ranks jobs by match score", () => {
    const ranked = calculateAllMatches(DEMO_RESUME, jobs.slice(0, 8));
    expect(ranked.length).toBe(8);
    for (let i = 1; i < ranked.length; i++) {
      expect(ranked[i - 1].match.score).toBeGreaterThanOrEqual(ranked[i].match.score);
    }
  });
});

describe("validations", () => {
  it("accepts a valid post job payload", () => {
    const result = postJobSchema.safeParse({
      title: "Senior Frontend Engineer",
      company: "Acme",
      salaryMin: 100000,
      salaryMax: 150000,
      location: "Remote",
      type: "Full-time",
      description: "A".repeat(60),
      requirements: "B".repeat(30),
      benefits: "Health, equity, PTO",
      skills: "React, TypeScript, Next.js",
      experience: "Senior",
      remote: true,
      category: "Frontend",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid newsletter email", () => {
    expect(newsletterSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
    expect(newsletterSchema.safeParse({ email: "you@company.com" }).success).toBe(true);
  });

  it("rejects salary max below min", () => {
    const result = postJobSchema.safeParse({
      title: "Engineer Role",
      company: "Acme",
      salaryMin: 200000,
      salaryMax: 100000,
      location: "NYC",
      type: "Full-time",
      description: "A".repeat(60),
      requirements: "B".repeat(30),
      benefits: "Health",
      skills: "Go",
      experience: "Mid",
      remote: false,
      category: "Backend",
    });
    expect(result.success).toBe(false);
  });
});

describe("utils", () => {
  it("formats salary compactly", () => {
    expect(formatSalary(100000, 150000)).toMatch(/100/);
  });

  it("slugifies titles", () => {
    expect(slugify("Senior Frontend Engineer!")).toBe("senior-frontend-engineer");
  });

  it("filters jobs by query and remote", () => {
    const remote = filterJobs(jobs, { query: "React", remote: true });
    expect(remote.every((j) => j.remote)).toBe(true);
    expect(remote.length).toBeGreaterThan(0);
  });
});
