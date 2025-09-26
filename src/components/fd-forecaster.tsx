"use client";

import * as React from "react";
import { useForm, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AnimatePresence, motion } from "framer-motion";

import { useToast } from "@/hooks/use-toast";
import { type CalculationResults, type YearlyBreakdown } from "@/types";
import { CalculatorForm } from "@/components/calculator-form";
import { ResultsDisplay } from "@/components/results-display";
import { fetchInvestmentAdvice } from "@/app/actions";
import { Skeleton } from "./ui/skeleton";

const formSchema = z.object({
  principal: z.coerce
    .number({ invalid_type_error: "Please enter a number." })
    .min(1, "Principal must be at least 1."),
  rate: z.coerce
    .number({ invalid_type_error: "Please enter a number." })
    .min(0.1, "Rate must be at least 0.1%.")
    .max(100, "Rate cannot exceed 100%."),
  period: z.coerce
    .number({ invalid_type_error: "Please enter a whole number." })
    .int("Period must be a whole number of years.")
    .min(1, "Period must be at least 1 year.")
    .max(50, "Period cannot exceed 50 years."),
  frequency: z.enum([
    "Annually",
    "Semi-Annually",
    "Quarterly",
    "Monthly",
    "Weekly",
    "Daily",
  ]),
});

export type FormValues = z.infer<typeof formSchema>;

const frequencyMap: { [key in FormValues["frequency"]]: number } = {
  Daily: 365,
  Weekly: 52,
  Monthly: 12,
  Quarterly: 4,
  "Semi-Annually": 2,
  Annually: 1,
};

export function FdForecaster() {
  const [results, setResults] = React.useState<CalculationResults | null>(null);
  const [isCalculating, setIsCalculating] = React.useState(false);
  const [aiAdvice, setAiAdvice] = React.useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = React.useState(false);

  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      principal: 100000,
      rate: 6.5,
      period: 5,
      frequency: "Annually",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsCalculating(true);
    setResults(null);
    setAiAdvice(null);

    await new Promise((resolve) => setTimeout(resolve, 500));

    const p = values.principal;
    const r = values.rate / 100;
    const t = values.period;
    const n = frequencyMap[values.frequency];

    const maturityAmount = p * Math.pow(1 + r / n, n * t);
    const totalInterest = maturityAmount - p;

    const yearlyBreakdown: YearlyBreakdown[] = [];
    for (let year = 1; year <= t; year++) {
      const closingBalance = p * Math.pow(1 + r / n, n * year);
      const openingBalance = year === 1 ? p : p * Math.pow(1 + r / n, n * (year - 1));
      const interestEarned = closingBalance - openingBalance;
      yearlyBreakdown.push({
        year,
        openingBalance,
        interestEarned,
        closingBalance,
      });
    }

    setResults({ maturityAmount, totalInterest, yearlyBreakdown });
    setIsCalculating(false);
    setIsAiLoading(true);

    const aiInput = {
      principalAmount: p,
      interestRate: values.rate,
      depositPeriod: t,
      compoundingFrequency: values.frequency,
      maturityAmount: maturityAmount,
      totalInterestEarned: totalInterest,
    };

    const aiResult = await fetchInvestmentAdvice(aiInput);

    if (aiResult.success) {
      setAiAdvice(aiResult.advice);
    } else {
      toast({
        variant: "destructive",
        title: "AI Advisor Error",
        description: aiResult.error,
      });
    }
    setIsAiLoading(false);
  };

  const handleClear = () => {
    form.reset();
    setResults(null);
    setAiAdvice(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-2">
        <CalculatorForm form={form} onSubmit={onSubmit} onClear={handleClear} isCalculating={isCalculating} />
      </div>
      <div className="lg:col-span-3">
        <AnimatePresence>
          {isCalculating && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <CardSkeleton />
            </motion.div>
          )}
          {results && (
             <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <ResultsDisplay
                results={results}
                aiAdvice={aiAdvice}
                isAiLoading={isAiLoading}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const CardSkeleton = () => (
  <div className="bg-card p-6 rounded-lg shadow-md border border-border">
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Skeleton className="h-24 rounded-lg" />
        <Skeleton className="h-24 rounded-lg" />
      </div>
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="h-48 rounded-lg" />
    </div>
  </div>
);
