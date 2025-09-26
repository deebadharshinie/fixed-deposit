"use server";

import {
  getPersonalizedInvestmentAdvice,
  type PersonalizedInvestmentAdviceInput,
} from "@/ai/flows/personalized-investment-advice";

export async function fetchInvestmentAdvice(
  input: PersonalizedInvestmentAdviceInput
) {
  try {
    const result = await getPersonalizedInvestmentAdvice(input);
    return { success: true, advice: result.advice };
  } catch (error) {
    console.error("Error fetching AI advice:", error);
    return { success: false, error: "Failed to generate AI advice." };
  }
}
