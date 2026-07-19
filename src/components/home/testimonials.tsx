"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Avatar } from "@/components/ui/avatar";

export function Testimonials() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Loved by candidates & hiring teams
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Real stories from people who found their next chapter with CareerFlow AI.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-border/60 bg-card p-7 shadow-soft"
            >
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star
                    key={si}
                    className="h-4 w-4 fill-warning text-warning"
                  />
                ))}
              </div>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-foreground/90">
                &ldquo;{t.content}&rdquo;
              </p>
              <footer className="flex items-center gap-3">
                <Avatar name={t.name} initials={t.avatar} />
                <div>
                  <cite className="not-italic text-sm font-semibold">{t.name}</cite>
                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
