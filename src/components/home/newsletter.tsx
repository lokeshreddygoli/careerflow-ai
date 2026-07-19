"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterSchema } from "@/lib/validations";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid email");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setEmail("");
    toast.success("You're subscribed!", {
      description: "Weekly role digests are on the way.",
    });
  };

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-accent px-8 py-14 text-center shadow-glow sm:px-16"
        >
          <div className="pointer-events-none absolute inset-0 opacity-30">
            <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
            <div className="absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-xl">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mb-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Stay ahead of the market
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-white/80 sm:text-base">
              Get curated roles, salary insights, and AI career tips — once a week, no spam.
            </p>
            <form
              onSubmit={subscribe}
              className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="h-12 border-white/20 bg-white/95 text-foreground placeholder:text-muted-foreground"
                aria-label="Email address"
                required
              />
              <Button
                type="submit"
                disabled={loading}
                className="h-12 shrink-0 bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
              >
                {loading ? "Subscribing…" : "Subscribe"}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
