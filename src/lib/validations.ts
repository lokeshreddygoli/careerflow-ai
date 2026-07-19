import { z } from "zod";

export const postJobSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(100, "Title must be under 100 characters"),
  company: z
    .string()
    .min(2, "Company name is required")
    .max(80, "Company name is too long"),
  salaryMin: z.coerce
    .number()
    .min(0, "Minimum salary must be positive")
    .max(1000000, "Salary seems unrealistic"),
  salaryMax: z.coerce
    .number()
    .min(0, "Maximum salary must be positive")
    .max(2000000, "Salary seems unrealistic"),
  location: z.string().min(2, "Location is required"),
  type: z.enum(["Full-time", "Part-time", "Contract", "Internship"]),
  description: z
    .string()
    .min(50, "Description must be at least 50 characters")
    .max(5000, "Description is too long"),
  requirements: z
    .string()
    .min(20, "Add at least a few requirements")
    .max(3000, "Requirements are too long"),
  benefits: z
    .string()
    .min(10, "Add at least one benefit")
    .max(2000, "Benefits are too long"),
  skills: z
    .string()
    .min(3, "Add at least one skill")
    .refine(
      (val) => val.split(",").filter((s) => s.trim()).length >= 1,
      "Add at least one skill (comma-separated)"
    ),
  experience: z.enum(["Intern", "Junior", "Mid", "Senior", "Lead", "Executive"]),
  remote: z.boolean(),
  category: z.enum([
    "Engineering",
    "AI",
    "Frontend",
    "Backend",
    "Full Stack",
    "DevOps",
    "Cloud",
    "Data Science",
    "Cyber Security",
    "UI/UX",
    "Product",
    "Marketing",
    "Sales",
    "HR",
    "Finance",
  ]),
}).refine((data) => data.salaryMax >= data.salaryMin, {
  message: "Maximum salary must be greater than or equal to minimum",
  path: ["salaryMax"],
});

export type PostJobFormValues = z.infer<typeof postJobSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
