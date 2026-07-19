"use client";

import { motion } from "framer-motion";
import { Sparkles, Brain, MousePointerClick } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Matching",
    description:
      "Upload your resume and get instant match scores against every role — with clear skill gaps and personalized recommendations.",
  },
  {
    icon: Brain,
    title: "Smart Recommendations",
    description:
      "Surface roles aligned to your experience, preferred stack, and career trajectory — not just keyword spam.",
  },
  {
    icon: MousePointerClick,
    title: "One-click Apply",
    description:
      "Save roles, compare offers, share links, and apply faster with a workflow designed for focused job seekers.",
  },
];

export function WhyCareerFlow() {
  return (
    <section className="border-y border-border/40 bg-muted/15 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Why CareerFlow AI
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Built for people who take their careers seriously — and the teams who hire them.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 shadow-soft"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-glow">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
