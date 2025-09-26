"use client";

import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResultsSummary } from "@/components/results-summary";
import { BreakdownTable } from "@/components/breakdown-table";
import { EarningsChart } from "@/components/earnings-chart";
import { AiAdvisor } from "@/components/ai-advisor";
import { type CalculationResults } from "@/types";
import { LineChart, Table, Lightbulb } from "lucide-react";
import { ReturnsPieChart } from "./returns-pie-chart";

interface ResultsDisplayProps {
  results: CalculationResults;
  aiAdvice: string | null;
  isAiLoading: boolean;
}

export function ResultsDisplay({ results, aiAdvice, isAiLoading }: ResultsDisplayProps) {
  return (
    <Card className="shadow-lg border-border/80 w-full">
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <ResultsSummary
          maturityAmount={results.maturityAmount}
          totalInterest={results.totalInterest}
          principal={results.yearlyBreakdown[0].openingBalance}
        />
        <ReturnsPieChart
            principal={results.yearlyBreakdown[0].openingBalance}
            interest={results.totalInterest}
          />
      </div>

      <Tabs defaultValue="chart" className="w-full px-6 pb-6">
        <TabsList className="grid w-full grid-cols-3 bg-muted/80">
          <TabsTrigger value="chart">
            <LineChart className="mr-2 h-4 w-4" /> Growth
          </TabsTrigger>
          <TabsTrigger value="breakdown">
            <Table className="mr-2 h-4 w-4" /> Breakdown
          </TabsTrigger>
          <TabsTrigger value="advisor">
            <Lightbulb className="mr-2 h-4 w-4" /> AI Advisor
          </TabsTrigger>
        </TabsList>
        <TabsContent value="chart" className="mt-4">
          <EarningsChart data={results.yearlyBreakdown} />
        </TabsContent>
        <TabsContent value="breakdown" className="mt-4">
          <BreakdownTable data={results.yearlyBreakdown} />
        </TabsContent>
        <TabsContent value="advisor" className="mt-4">
          <AiAdvisor advice={aiAdvice} isLoading={isAiLoading} />
        </TabsContent>
      </Tabs>
    </Card>
  );
}
