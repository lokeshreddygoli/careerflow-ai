import type { Metadata } from "next";
import { companies } from "@/data/companies";
import { CompanyCard } from "@/components/companies/company-card";

export const metadata: Metadata = {
  title: "Companies",
  description:
    "Explore hiring companies on CareerFlow AI — from Google and OpenAI to Flipkart and Razorpay.",
};

export default function CompaniesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <h1 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Companies hiring now
        </h1>
        <p className="text-muted-foreground">
          Discover culture, benefits, and open roles at {companies.length} top employers.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {companies.map((company, i) => (
          <CompanyCard key={company.slug} company={company} index={i} />
        ))}
      </div>
    </div>
  );
}
