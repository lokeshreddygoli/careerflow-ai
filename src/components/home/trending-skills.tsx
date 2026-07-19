"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TRENDING_SKILLS } from "@/lib/constants";

export function TrendingSkills() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Trending skills
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Skills hiring managers are searching for this week.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          {TRENDING_SKILLS.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.03, 0.4) }}
              whileHover={{ scale: 1.05 }}
            >
              <Link
                href={`/jobs?q=${encodeURIComponent(skill)}`}
                className="inline-flex rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
              >
                {skill}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
