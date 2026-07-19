import type { Metadata } from "next";
import { PostJobForm } from "@/components/jobs/post-job-form";

export const metadata: Metadata = {
  title: "Post a Job",
  description: "Publish a job listing and reach ambitious candidates on CareerFlow AI.",
};

export default function PostJobPage() {
  return <PostJobForm />;
}
