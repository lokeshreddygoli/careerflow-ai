"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Sparkles,
  Layout,
  Server,
  Layers,
  GitBranch,
  Cloud,
  BarChart3,
  Shield,
  Palette,
  Box,
  Megaphone,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

const iconLookup: Record<string, LucideIcon> = {
  Code2,
  Sparkles,
  Layout,
  Server,
  Layers,
  GitBranch,
  Cloud,
  BarChart3,
  Shield,
  Palette,
  Box,
  Megaphone,
  TrendingUp,
  Users,
  Wallet,
};

export function BrowseCategories() {
  return (
    <section className="border-y border-border/40 bg-muted/15 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Browse by category
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Explore roles across engineering, product, design, and go-to-market.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {CATEGORIES.map((cat, i) => {
            const Icon = iconLookup[cat.icon] ?? Code2;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.03, 0.4) }}
                whileHover={{ y: -3 }}
              >
                <Link
                  href={`/jobs?category=${encodeURIComponent(cat.name)}`}
                  className="flex flex-col items-start gap-3 rounded-2xl border border-border/60 bg-card p-5 shadow-soft transition-all hover:border-primary/25 hover:shadow-glow"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-tight">{cat.name}</p>
                    <p className="text-xs text-muted-foreground">{cat.count} roles</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
