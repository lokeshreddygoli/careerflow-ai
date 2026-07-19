import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { TrustedCompanies } from "@/components/home/trusted-companies";
import { FeaturedJobs } from "@/components/home/featured-jobs";
import { BrowseCategories } from "@/components/home/browse-categories";
import { TrendingSkills } from "@/components/home/trending-skills";
import { WhyCareerFlow } from "@/components/home/why-careerflow";
import { Testimonials } from "@/components/home/testimonials";
import { Newsletter } from "@/components/home/newsletter";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Find smarter. Apply faster. Get hired.`,
  description: SITE_DESCRIPTION,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedCompanies />
      <FeaturedJobs />
      <BrowseCategories />
      <TrendingSkills />
      <WhyCareerFlow />
      <Testimonials />
      <Newsletter />
    </>
  );
}
