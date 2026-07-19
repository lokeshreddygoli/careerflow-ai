export const SITE_NAME = "CareerFlow AI";
export const SITE_TAGLINE = "Find smarter. Apply faster. Get hired.";
export const SITE_DESCRIPTION =
  "Discover your next opportunity with AI-powered matching. CareerFlow AI helps you find smarter roles, apply faster, and get hired.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://careerflow-ai.vercel.app";
export const SITE_VERSION = "1.0.0";

export const OWNER = {
  name: "Lokesh Reddy",
  github: "lokeshreddygoli",
  githubUrl: "https://github.com/lokeshreddygoli",
  repoUrl: "https://github.com/lokeshreddygoli/careerflow-ai",
  linkedinUrl: "https://www.linkedin.com/in/lokeshreddygoli",
  email: "lokeshreddygoli2005@gmail.com",
  liveDemoUrl: "https://careerflow-ai.vercel.app",
} as const;

export const NAV_LINKS = [
  { href: "/jobs", label: "Jobs" },
  { href: "/companies", label: "Companies" },
  { href: "/post-job", label: "Post Job" },
  { href: "/saved", label: "Saved" },
  { href: "/ai-match", label: "AI Match" },
  { href: "/about", label: "About" },
] as const;

export const POPULAR_SEARCHES = [
  "Frontend Engineer",
  "AI Engineer",
  "Product Manager",
  "DevOps",
  "Remote",
  "React",
] as const;

export const TRUSTED_COMPANIES = [
  "Google",
  "Microsoft",
  "Amazon",
  "OpenAI",
  "Adobe",
  "Netflix",
  "Atlassian",
  "NVIDIA",
  "Salesforce",
  "Uber",
  "Swiggy",
  "Flipkart",
  "Razorpay",
  "Zoho",
] as const;

export const CATEGORIES = [
  { name: "Engineering", icon: "Code2", count: 48 },
  { name: "AI", icon: "Sparkles", count: 32 },
  { name: "Frontend", icon: "Layout", count: 28 },
  { name: "Backend", icon: "Server", count: 24 },
  { name: "Full Stack", icon: "Layers", count: 36 },
  { name: "DevOps", icon: "GitBranch", count: 18 },
  { name: "Cloud", icon: "Cloud", count: 22 },
  { name: "Data Science", icon: "BarChart3", count: 20 },
  { name: "Cyber Security", icon: "Shield", count: 14 },
  { name: "UI/UX", icon: "Palette", count: 16 },
  { name: "Product", icon: "Box", count: 19 },
  { name: "Marketing", icon: "Megaphone", count: 12 },
  { name: "Sales", icon: "TrendingUp", count: 10 },
  { name: "HR", icon: "Users", count: 8 },
  { name: "Finance", icon: "Wallet", count: 11 },
] as const;

export const TRENDING_SKILLS = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Java",
  "Go",
  "AWS",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "MongoDB",
  "TypeScript",
  "TensorFlow",
  "PyTorch",
  "LLMs",
  "LangChain",
  "OpenAI API",
] as const;

export const EXPERIENCE_LEVELS = [
  "All",
  "Intern",
  "Junior",
  "Mid",
  "Senior",
  "Lead",
  "Executive",
] as const;

export const JOB_TYPES = ["All", "Full-time", "Part-time", "Contract", "Internship"] as const;

export const JOBS_PER_PAGE = 9;

export const STORAGE_KEYS = {
  savedJobs: "careerflow-saved-jobs",
  recentlyViewed: "careerflow-recently-viewed",
  compareJobs: "careerflow-compare-jobs",
} as const;

export const DEMO_RESUME = `
LOKESH SHARMA
Senior Frontend Engineer | React · TypeScript · Next.js

SUMMARY
Product-focused frontend engineer with 5+ years building scalable web applications.
Experienced in React, TypeScript, Next.js, Node.js, REST APIs, GraphQL, Tailwind CSS,
and modern design systems. Passionate about performance, accessibility, and AI-assisted workflows.

SKILLS
React, TypeScript, Next.js, JavaScript, HTML, CSS, Tailwind CSS, Node.js, Express,
REST API, GraphQL, PostgreSQL, MongoDB, Git, Jest, Cypress, Figma, Framer Motion,
Redux, Zustand, React Query, Webpack, Vite, CI/CD, Agile

EXPERIENCE
Senior Frontend Engineer — TechCorp (2022–Present)
• Led migration to Next.js App Router improving LCP by 40%
• Built design system used across 12 product surfaces
• Mentored 4 engineers on TypeScript and testing practices

Frontend Engineer — StartupXYZ (2019–2022)
• Shipped customer dashboard serving 200k MAU
• Implemented real-time features with WebSockets
• Collaborated with design on accessible component library

EDUCATION
B.Tech Computer Science — National Institute of Technology
`.trim();

export const CAREER_TIPS = [
  "Tailor your resume keywords to each job description for better ATS scores.",
  "Quantify impact with metrics — hiring managers scan for numbers first.",
  "Keep your LinkedIn headline aligned with the roles you're targeting.",
  "Practice system design for senior roles even if the job looks frontend-heavy.",
  "Remote roles reward clear async communication — show it in your cover note.",
  "Learn one adjacent skill (Docker, AWS, or SQL) to unlock more matches.",
] as const;
