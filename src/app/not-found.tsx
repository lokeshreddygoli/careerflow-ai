import Link from "next/link";
import { Button } from "@/components/ui/button";
import { OWNER, SITE_NAME } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="relative mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center overflow-hidden px-4 text-center">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12),transparent_70%)]" />
      <p className="mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-6xl font-semibold tracking-tight text-transparent">
        404
      </p>
      <h1 className="mb-3 text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mb-8 text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Head
        back to {SITE_NAME} and keep exploring.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/">
          <Button>Back home</Button>
        </Link>
        <Link href="/jobs">
          <Button variant="outline">Browse jobs</Button>
        </Link>
      </div>
      <p className="mt-10 text-xs text-muted-foreground">
        Built by{" "}
        <a href={OWNER.githubUrl} className="hover:text-foreground">
          {OWNER.name}
        </a>
      </p>
    </div>
  );
}
