import type { Job, MatchResult, SkillGroup, LearningSuggestion } from "@/types";

const SKILL_ALIASES: Record<string, string[]> = {
  react: ["reactjs", "react.js", "react native"],
  "next.js": ["nextjs", "next"],
  "node.js": ["nodejs", "node"],
  typescript: ["ts", "tsx"],
  javascript: ["js", "es6", "es2015"],
  postgresql: ["postgres", "psql"],
  mongodb: ["mongo"],
  kubernetes: ["k8s"],
  "rest api": ["rest", "restful", "rest apis", "apis", "api"],
  "openai api": ["openai", "gpt", "chatgpt"],
  llms: ["llm", "large language models", "generative ai"],
  langchain: ["lang chain"],
  tensorflow: ["tf"],
  pytorch: ["torch"],
  aws: ["amazon web services", "ec2", "s3", "lambda"],
  docker: ["containers", "containerization"],
  graphql: ["gql"],
  "tailwind css": ["tailwind", "tailwindcss"],
  "ci/cd": ["cicd", "continuous integration", "github actions"],
  figma: ["design systems", "ui design"],
  java: ["jvm", "spring", "spring boot"],
  go: ["golang"],
  python: ["django", "flask", "fastapi"],
  redis: ["cache", "caching"],
  kafka: ["event streaming", "pubsub"],
};

const SKILL_GROUPS: Record<string, SkillGroup> = {
  react: "Frontend",
  "next.js": "Frontend",
  typescript: "Frontend",
  javascript: "Frontend",
  "tailwind css": "Frontend",
  css: "Frontend",
  html: "Frontend",
  "react native": "Frontend",
  figma: "Product / Design",
  "ui/ux": "Product / Design",
  "design systems": "Product / Design",
  prototyping: "Product / Design",
  "node.js": "Backend",
  java: "Backend",
  go: "Backend",
  python: "Backend",
  "rest api": "Backend",
  graphql: "Backend",
  postgresql: "Backend",
  mongodb: "Backend",
  redis: "Backend",
  kafka: "Backend",
  express: "Backend",
  aws: "Cloud / DevOps",
  azure: "Cloud / DevOps",
  docker: "Cloud / DevOps",
  kubernetes: "Cloud / DevOps",
  terraform: "Cloud / DevOps",
  "ci/cd": "Cloud / DevOps",
  linux: "Cloud / DevOps",
  prometheus: "Cloud / DevOps",
  pytorch: "Data / AI",
  tensorflow: "Data / AI",
  llms: "Data / AI",
  langchain: "Data / AI",
  "openai api": "Data / AI",
  "machine learning": "Data / AI",
  spark: "Data / AI",
  sql: "Data / AI",
  cuda: "Data / AI",
};

const LEARNING_PATHS: Record<string, { reason: string; action: string }> = {
  docker: {
    reason: "Containers are table stakes for modern deployment pipelines.",
    action: "Containerize a Next.js app and push it to a container registry.",
  },
  kubernetes: {
    reason: "Orchestration skills unlock platform and SRE-adjacent roles.",
    action: "Deploy a sample service to a local Kubernetes cluster with Helm.",
  },
  aws: {
    reason: "Cloud fluency expands backend and full-stack opportunities.",
    action: "Ship a small API on Lambda or ECS and document the architecture.",
  },
  typescript: {
    reason: "Strong typing is expected on most senior frontend/full-stack teams.",
    action: "Migrate a JS module to strict TypeScript with zero `any`.",
  },
  graphql: {
    reason: "Many product companies expose GraphQL for client flexibility.",
    action: "Build a typed GraphQL resolver and consume it from React Query.",
  },
  python: {
    reason: "Python opens AI, data, and automation tracks.",
    action: "Write a FastAPI service with tests and a Dockerfile.",
  },
  pytorch: {
    reason: "Deep learning frameworks are core for AI platform roles.",
    action: "Fine-tune a small model and report metrics in a notebook.",
  },
  llms: {
    reason: "LLM application skills are highly demanded in 2025–26.",
    action: "Build a RAG demo with evaluation metrics and clear failure modes.",
  },
  langchain: {
    reason: "RAG tooling experience accelerates AI product interviews.",
    action: "Implement a retrieval chain with citations and eval harness.",
  },
  "rest api": {
    reason: "API design literacy is required across almost every stack.",
    action: "Design a versioned REST API with OpenAPI and idempotent writes.",
  },
};

const DEFAULT_LEARNING = {
  reason: "This skill appears frequently in similar high-match roles.",
  action: "Build a small project that demonstrates this skill end-to-end.",
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function expandSkill(skill: string): string[] {
  const key = normalize(skill);
  return [key, ...(SKILL_ALIASES[key] ?? [])];
}

export function resumeContainsSkill(resumeText: string, skill: string): boolean {
  const normalizedResume = normalize(resumeText);
  return expandSkill(skill).some((alias) => {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`\\b${escaped}\\b`, "i");
    return pattern.test(normalizedResume);
  });
}

export function extractResumeKeywords(resumeText: string): string[] {
  const normalized = normalize(resumeText);
  const found = new Set<string>();
  for (const [canonical, aliases] of Object.entries(SKILL_ALIASES)) {
    const terms = [canonical, ...aliases];
    if (terms.some((t) => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(normalized))) {
      found.add(canonical);
    }
  }
  return Array.from(found);
}

function groupSkills(skills: string[]): Partial<Record<SkillGroup, string[]>> {
  const groups: Partial<Record<SkillGroup, string[]>> = {};
  for (const skill of skills) {
    const key = normalize(skill);
    const group = SKILL_GROUPS[key] ?? "Other";
    groups[group] = [...(groups[group] ?? []), skill];
  }
  return groups;
}

function buildMissingExplanations(missing: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const skill of missing) {
    const path = LEARNING_PATHS[normalize(skill)];
    out[skill] = path?.reason ?? DEFAULT_LEARNING.reason;
  }
  return out;
}

function buildLearningSuggestions(missing: string[]): LearningSuggestion[] {
  return missing.slice(0, 5).map((skill) => {
    const path = LEARNING_PATHS[normalize(skill)] ?? DEFAULT_LEARNING;
    return {
      skill,
      reason: path.reason,
      action: path.action,
    };
  });
}

function computeResumeScore(resumeText: string): number {
  const length = resumeText.trim().length;
  const keywords = extractResumeKeywords(resumeText);
  const hasExperience = /experience|engineer|developer|built|led|shipped/i.test(resumeText);
  const hasEducation = /education|bachelor|master|b\.?tech|university|college/i.test(resumeText);
  const hasSummary = /summary|profile|about/i.test(resumeText);

  let score = 40;
  score += Math.min(25, Math.floor(length / 120));
  score += Math.min(20, keywords.length * 2);
  if (hasExperience) score += 5;
  if (hasEducation) score += 5;
  if (hasSummary) score += 5;
  return Math.min(98, Math.max(20, score));
}

function computeConfidence(
  resumeText: string,
  matched: string[],
  totalSkills: number
): number {
  const density = matched.length / Math.max(totalSkills, 1);
  const lengthFactor = Math.min(1, resumeText.trim().length / 800);
  const keywordFactor = Math.min(1, extractResumeKeywords(resumeText).length / 12);
  return Math.round(Math.min(99, (density * 55 + lengthFactor * 25 + keywordFactor * 20)));
}

function buildRecommendation(
  score: number,
  matched: string[],
  missing: string[],
  category: string
): string {
  if (score >= 90) {
    return `Exceptional match for this ${category} role. Your profile aligns strongly with ${matched.slice(0, 3).join(", ")}. Apply with confidence.`;
  }
  if (score >= 75) {
    const tip = missing[0] ? ` Learning ${missing[0]} could push you into the top tier.` : "";
    return `Strong candidate for this role. You already cover ${matched.slice(0, 3).join(", ")}.${tip}`;
  }
  if (score >= 55) {
    return `Solid foundation, but gaps remain. Focus on ${missing.slice(0, 2).join(" and ")} to meaningfully improve your match.`;
  }
  if (missing.length > 0) {
    return `Early-stage match. Prioritize ${missing.slice(0, 3).join(", ")} to become competitive for this ${category} position.`;
  }
  return `Partial overlap detected. Expand your skill set toward this ${category} role's core requirements.`;
}

export function calculateMatch(resumeText: string, job: Job): MatchResult {
  const skills = job.skills.length > 0 ? job.skills : ["JavaScript"];
  const matchedSkills = skills.filter((skill) => resumeContainsSkill(resumeText, skill));
  const missingSkills = skills.filter((skill) => !resumeContainsSkill(resumeText, skill));

  const skillScore = (matchedSkills.length / skills.length) * 100;
  const titleWords = job.title.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
  const titleHits = titleWords.filter((w) => normalize(resumeText).includes(w)).length;
  const titleBoost = Math.min(8, (titleHits / Math.max(titleWords.length, 1)) * 8);
  const score = Math.round(Math.min(99, skillScore * 0.92 + titleBoost));

  const learningSuggestions = buildLearningSuggestions(missingSkills);

  return {
    score,
    matchedSkills,
    missingSkills,
    recommendation: buildRecommendation(score, matchedSkills, missingSkills, job.category),
    confidence: computeConfidence(resumeText, matchedSkills, skills.length),
    resumeScore: computeResumeScore(resumeText),
    compatibilityScore: score,
    matchedByGroup: groupSkills(matchedSkills),
    missingByGroup: groupSkills(missingSkills),
    learningSuggestions,
    missingExplanations: buildMissingExplanations(missingSkills),
  };
}

export function calculateAllMatches(
  resumeText: string,
  jobs: Job[]
): Array<Job & { match: MatchResult }> {
  return jobs
    .map((job) => ({
      ...job,
      match: calculateMatch(resumeText, job),
    }))
    .sort((a, b) => b.match.score - a.match.score);
}
