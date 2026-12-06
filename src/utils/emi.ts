import type { EmiResult } from '../types';

export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number,
): EmiResult {
  let monthlyEmi: number;

  if (annualRatePercent === 0) {
    // Zero-interest loan: no compounding, just split the principal evenly
    monthlyEmi = principal / tenureMonths;
  }
  else {
    const monthlyRate = annualRatePercent / 12 / 100;
    const growth = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEmi = (principal * monthlyRate * growth) / (growth - 1);
  }

  const totalAmount = monthlyEmi * tenureMonths;
  const totalInterest = totalAmount - principal;

  return { monthlyEmi, totalInterest, totalAmount };
}