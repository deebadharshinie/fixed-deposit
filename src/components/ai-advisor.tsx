"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb } from "lucide-react";

interface AiAdvisorProps {
  advice: string | null;
  isLoading: boolean;
}

export function AiAdvisor({ advice, isLoading }: AiAdvisorProps) {
  if (isLoading) {
    return (
      <Card className="bg-secondary/30 border-dashed border-accent">
        <CardHeader>
           <CardTitle className="flex items-center text-accent">
            <Lightbulb className="mr-2 h-5 w-5 text-accent animate-pulse" />
            Generating AI Insights...
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (!advice) {
    return null;
  }

  return (
    <Card className="bg-secondary/30 border-accent/80">
      <CardHeader>
        <CardTitle className="flex items-center text-primary">
          <Lightbulb className="mr-2 h-5 w-5 text-accent" />
          Personalized AI Advisor
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-foreground/90 whitespace-pre-wrap font-body leading-relaxed">
          {advice}
        </p>
      </CardContent>
    </Card>
  );
}
