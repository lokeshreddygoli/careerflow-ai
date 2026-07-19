"use client";

import { useEffect, useState } from "react";
import { Lightbulb } from "lucide-react";
import { CAREER_TIPS } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CareerTipsSidebar() {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    setTipIndex(Math.floor(Math.random() * CAREER_TIPS.length));
    const id = setInterval(() => {
      setTipIndex((i) => (i + 1) % CAREER_TIPS.length);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  return (
    <Card className="border-primary/15 bg-gradient-to-br from-primary/5 to-accent/5">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Lightbulb className="h-4 w-4 text-warning" />
          AI Career Tip
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {CAREER_TIPS[tipIndex]}
        </p>
      </CardContent>
    </Card>
  );
}
