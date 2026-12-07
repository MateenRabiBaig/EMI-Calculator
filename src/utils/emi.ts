import type { EmiResult } from '../types';

export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number,
): EmiResult {
  const monthlyRate = annualRatePercent / 12 / 100;

  if (monthlyRate === 0) {
    // Zero-interest loan: no compounding, just split the principal evenly
    return { monthlyEmi: principal / tenureMonths, totalInterest: 0, totalAmount: principal };
  }

  // log1p and expm1 retain precision when the monthly rate is close to zero.
  const discount = -Math.expm1(-tenureMonths * Math.log1p(monthlyRate));
  const monthlyEmi = principal * (monthlyRate / discount);
  const totalAmount = monthlyEmi * tenureMonths;
  const totalInterest = Math.max(0, totalAmount - principal);

  return { monthlyEmi, totalInterest, totalAmount };
}