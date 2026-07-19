"use client";

import { Suspense, useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CommandPalette } from "@/components/layout/command-palette";
import { SkipLink } from "@/components/layout/skip-link";
import { ProgressBar } from "@/components/layout/progress-bar";
import { OfflineBanner } from "@/components/layout/offline-banner";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function SiteShell({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <SkipLink />
      <Suspense fallback={null}>
        <ProgressBar />
      </Suspense>
      <div className="relative flex min-h-screen flex-col">
        <Navbar onOpenSearch={() => setSearchOpen(true)} />
        <main id="main-content" className="flex-1 pt-16" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </div>
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
      <OfflineBanner />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "rounded-xl border border-border bg-card text-card-foreground shadow-soft",
        }}
        richColors
        closeButton
      />
    </ThemeProvider>
  );
}
