"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Users, ArrowUpRight } from "lucide-react";
import type { Company } from "@/types";
import { CompanyLogo } from "@/components/ui/avatar";
import { getJobsByCompany } from "@/data/jobs";

interface CompanyCardProps {
  company: Company;
  index?: number;
}

export function CompanyCard({ company, index = 0 }: CompanyCardProps) {
  const openRoles = getJobsByCompany(company.slug).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.04, 0.3) }}
      whileHover={{ y: -4 }}
    >
      <Link
        href={`/companies/${company.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft transition-all duration-300 hover:border-primary/25 hover:shadow-glow hover:-translate-y-0.5"
      >
        <div
          className={`h-24 bg-gradient-to-r ${company.banner}`}
          aria-hidden
        />
        <div className="relative flex flex-1 flex-col px-6 pb-6 pt-0">
          <div className="-mt-7 mb-4">
            <CompanyLogo
              name={company.name}
              logo={company.logo}
              color={company.color}
              size="lg"
              className="ring-4 ring-card"
            />
          </div>
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
              {company.name}
            </h3>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
            {company.description}
          </p>
          <div className="mt-auto space-y-2 text-xs text-muted-foreground">
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {company.location}
            </p>
            <p className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              {company.employees} · {openRoles} open{" "}
              {openRoles === 1 ? "role" : "roles"}
            </p>
          </div>
          <span className="mt-4 inline-flex w-fit rounded-lg bg-muted px-2.5 py-1 text-xs font-medium">
            {company.industry}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
