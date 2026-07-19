import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJobById, jobs } from "@/data/jobs";
import { JobDetailView } from "@/components/jobs/job-detail-view";
import { JsonLdBreadcrumb } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/constants";
import { formatSalaryFull } from "@/lib/utils";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) return { title: "Job not found" };
  return {
    title: `${job.title} at ${job.company}`,
    description: job.description.slice(0, 160),
    alternates: {
      canonical: `/jobs/${job.id}`,
    },
    openGraph: {
      title: `${job.title} at ${job.company}`,
      description: job.description.slice(0, 160),
      type: "article",
      url: `${SITE_URL}/jobs/${job.id}`,
    },
  };
}

export default async function JobDetailPage({ params }: PageProps) {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.postedAt,
    employmentType: job.type.toUpperCase().replace("-", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
      sameAs: `${SITE_URL}/companies/${job.companySlug}`,
    },
    jobLocation: {
      "@type": "Place",
      address: job.location,
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: job.salary.currency,
      value: {
        "@type": "QuantitativeValue",
        minValue: job.salary.min,
        maxValue: job.salary.max,
        unitText: "YEAR",
      },
    },
    skills: job.skills.join(", "),
    url: `${SITE_URL}/jobs/${job.id}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <JsonLdBreadcrumb
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Jobs", url: `${SITE_URL}/jobs` },
          { name: job.title, url: `${SITE_URL}/jobs/${job.id}` },
        ]}
      />
      <span className="sr-only">
        Salary {formatSalaryFull(job.salary.min, job.salary.max, job.salary.currency)}
      </span>
      <JobDetailView job={job} />
    </>
  );
}
