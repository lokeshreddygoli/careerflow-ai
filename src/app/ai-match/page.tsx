import type { Metadata } from "next";
import { AiResumeMatch } from "@/components/ai/ai-resume-match";

export const metadata: Metadata = {
  title: "AI Resume Match",
  description:
    "Upload your resume and get instant match scores, matched skills, gaps, and AI recommendations for every open role.",
};

export default function AiMatchPage() {
  return <AiResumeMatch />;
}
