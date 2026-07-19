"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { postJobSchema, type PostJobFormValues } from "@/lib/validations";
import { CATEGORIES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ConfettiBurst } from "@/components/ui/confetti-burst";

export function PostJobForm() {
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PostJobFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(postJobSchema as any),
    defaultValues: {
      type: "Full-time",
      experience: "Mid",
      category: "Engineering",
      remote: false,
      salaryMin: 80000,
      salaryMax: 120000,
    },
  });

  const onSubmit = async (data: PostJobFormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    console.info("Posted job:", data.title, "at", data.company);
    setSuccess(true);
    toast.success("Job posted successfully!", {
      description: "Your listing is live for candidates to discover.",
    });
    reset();
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Post a job
        </h1>
        <p className="text-muted-foreground">
          Reach ambitious candidates with a polished listing. Takes about 3 minutes.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex flex-col items-center overflow-hidden rounded-2xl border border-success/20 bg-success/5 px-8 py-16 text-center"
          >
            <ConfettiBurst active={success} />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-success text-white shadow-glow"
            >
              <CheckCircle2 className="h-8 w-8" />
            </motion.div>
            <h2 className="relative z-10 mb-2 text-2xl font-semibold tracking-tight">
              Your job is live
            </h2>
            <p className="relative z-10 mb-8 max-w-md text-muted-foreground">
              Candidates can now discover and apply. You can post another role anytime.
            </p>
            <div className="relative z-10">
              <Button onClick={() => setSuccess(false)}>
                <Briefcase className="h-4 w-4" />
                Post another job
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Role details</CardTitle>
                <CardDescription>
                  Fields marked required are validated with Zod before submission.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Job title" error={errors.title?.message}>
                      <Input
                        placeholder="Senior Frontend Engineer"
                        {...register("title")}
                        aria-invalid={!!errors.title}
                      />
                    </Field>
                    <Field label="Company" error={errors.company?.message}>
                      <Input
                        placeholder="Acme Inc."
                        {...register("company")}
                        aria-invalid={!!errors.company}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Min salary (USD)" error={errors.salaryMin?.message}>
                      <Input
                        type="number"
                        {...register("salaryMin")}
                        aria-invalid={!!errors.salaryMin}
                      />
                    </Field>
                    <Field label="Max salary (USD)" error={errors.salaryMax?.message}>
                      <Input
                        type="number"
                        {...register("salaryMax")}
                        aria-invalid={!!errors.salaryMax}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Location" error={errors.location?.message}>
                      <Input
                        placeholder="San Francisco, CA"
                        {...register("location")}
                      />
                    </Field>
                    <Field label="Job type" error={errors.type?.message}>
                      <Select {...register("type")}>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                      </Select>
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Experience" error={errors.experience?.message}>
                      <Select {...register("experience")}>
                        <option value="Intern">Intern</option>
                        <option value="Junior">Junior</option>
                        <option value="Mid">Mid</option>
                        <option value="Senior">Senior</option>
                        <option value="Lead">Lead</option>
                        <option value="Executive">Executive</option>
                      </Select>
                    </Field>
                    <Field label="Category" error={errors.category?.message}>
                      <Select {...register("category")}>
                        {CATEGORIES.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  </div>

                  <Field
                    label="Skills (comma-separated)"
                    error={errors.skills?.message}
                  >
                    <Input
                      placeholder="React, TypeScript, Next.js"
                      {...register("skills")}
                    />
                  </Field>

                  <Field label="Description" error={errors.description?.message}>
                    <Textarea
                      placeholder="Describe the role, team, and impact…"
                      {...register("description")}
                    />
                  </Field>

                  <Field label="Requirements" error={errors.requirements?.message}>
                    <Textarea
                      placeholder="List key requirements…"
                      {...register("requirements")}
                    />
                  </Field>

                  <Field label="Benefits" error={errors.benefits?.message}>
                    <Textarea
                      placeholder="Equity, health, remote stipend…"
                      {...register("benefits")}
                    />
                  </Field>

                  <label className="flex items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-border text-primary focus:ring-primary/30"
                      {...register("remote")}
                    />
                    This role is remote-friendly
                  </label>

                  <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                    {isSubmitting ? "Publishing…" : "Publish job"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
