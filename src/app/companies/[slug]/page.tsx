import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, MapPin, Users, Building2, Calendar } from "lucide-react";
import { companies, getCompanyBySlug } from "@/data/companies";
import { getJobsByCompany } from "@/data/jobs";
import { CompanyLogo } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JobCard } from "@/components/jobs/job-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return { title: "Company not found" };
  return {
    title: company.name,
    description: company.description.slice(0, 160),
  };
}

export default async function CompanyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const openJobs = getJobsByCompany(company.slug);

  return (
    <div>
      <div className={`h-40 bg-gradient-to-r sm:h-52 ${company.banner}`} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-12 mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <CompanyLogo
              name={company.name}
              logo={company.logo}
              color={company.color}
              size="xl"
              className="ring-4 ring-background"
            />
            <div>
              <h1 className="mb-1 text-3xl font-semibold tracking-tight">
                {company.name}
              </h1>
              <p className="text-sm text-muted-foreground">
                {company.industry} · Founded {company.founded}
              </p>
            </div>
          </div>
          <a href={company.website} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">
              <ExternalLink className="h-4 w-4" />
              Visit website
            </Button>
          </a>
        </div>

        <div className="grid gap-8 pb-16 lg:grid-cols-[1fr_300px]">
          <div className="space-y-8">
            <section>
              <h2 className="mb-3 text-xl font-semibold tracking-tight">About</h2>
              <p className="leading-relaxed text-muted-foreground">
                {company.description}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {company.culture}
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold tracking-tight">Benefits</h2>
              <div className="flex flex-wrap gap-2">
                {company.benefits.map((b) => (
                  <Badge key={b} variant="secondary">
                    {b}
                  </Badge>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold tracking-tight">
                  Open positions
                </h2>
                <Link href={`/jobs?company=${encodeURIComponent(company.name)}`}>
                  <Button variant="ghost" size="sm">
                    View all
                  </Button>
                </Link>
              </div>
              {openJobs.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No open roles right now. Check back soon.
                </p>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {openJobs.map((job, i) => (
                    <JobCard key={job.id} job={job} index={i} />
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Company info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" />
                  {company.location}
                </p>
                <p className="flex items-center gap-2">
                  <Users className="h-4 w-4 shrink-0" />
                  {company.employees} employees
                </p>
                <p className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 shrink-0" />
                  {company.industry}
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0" />
                  Founded {company.founded}
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
