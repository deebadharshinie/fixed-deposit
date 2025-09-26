export type YearlyBreakdown = {
  year: number;
  openingBalance: number;
  interestEarned: number;
  closingBalance: number;
};

export type CalculationResults = {
  maturityAmount: number;
  totalInterest: number;
  yearlyBreakdown: YearlyBreakdown[];
};
