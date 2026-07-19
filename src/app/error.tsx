"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <p className="mb-2 text-sm font-medium text-destructive">Something went wrong</p>
      <h1 className="mb-3 text-3xl font-semibold tracking-tight">Unexpected error</h1>
      <p className="mb-8 text-muted-foreground">
        An error occurred while rendering this page. You can try again or return home.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <Link href="/">
          <Button variant="outline">Back home</Button>
        </Link>
      </div>
      {error.digest && (
        <p className="mt-6 font-mono text-xs text-muted-foreground">Digest: {error.digest}</p>
      )}
    </div>
  );
}
