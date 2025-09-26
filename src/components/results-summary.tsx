"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, PiggyBank, Landmark } from "lucide-react";

interface ResultsSummaryProps {
  maturityAmount: number;
  totalInterest: number;
  principal: number;
}

export function ResultsSummary({ maturityAmount, totalInterest, principal }: ResultsSummaryProps) {
  return (
    <div className="grid grid-cols-1 gap-4">
      <Card className="bg-secondary/50 border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Principal Amount</CardTitle>
          <Landmark className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline text-primary">
            {formatCurrency(principal)}
          </div>
           <p className="text-xs text-muted-foreground">
            Your initial investment.
          </p>
        </CardContent>
      </Card>
       <Card className="bg-secondary/50 border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Interest Earned</CardTitle>
          <PiggyBank className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline text-primary">
            {formatCurrency(totalInterest)}
          </div>
           <p className="text-xs text-muted-foreground">
            Your earnings from this investment.
          </p>
        </CardContent>
      </Card>
      <Card className="bg-secondary/50 border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Maturity Amount</CardTitle>
          <TrendingUp className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline text-primary">
            {formatCurrency(maturityAmount)}
          </div>
          <p className="text-xs text-muted-foreground">
            Total value after deposit period.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
