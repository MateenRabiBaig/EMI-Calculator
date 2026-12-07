import { describe, expect, it } from 'vitest';
import { calculateEmi } from './emi';

describe('calculateEmi', () => {
  it('calculates a typical loan (5,00,000 at 8.5% for 60 months)', () => {
    const result = calculateEmi(500000, 8.5, 60);
    expect(result.monthlyEmi).toBeCloseTo(10258.27, 0);
    expect(result.totalInterest).toBeCloseTo(115496, -1);
    expect(result.totalAmount).toBeCloseTo(615496, -1);
  });

  it('calculates a long loan (10,00,000 at 10% for 120 months)', () => {
    const result = calculateEmi(1000000, 10, 120);
    expect(result.monthlyEmi).toBeCloseTo(13215.07, 0);
  });

  it('calculates a one-year loan (10,00,000 at 12% for 12 months)', () => {
    const result = calculateEmi(1000000, 12, 12);
    expect(result.monthlyEmi).toBeCloseTo(88848.79, 0);
  });

  it('handles a single-month loan exactly (1% monthly rate)', () => {
    // EMI for 1 month = principal * (1 + r) = 100000 * 1.01
    const result = calculateEmi(100000, 12, 1);
    expect(result.monthlyEmi).toBeCloseTo(101000, 5);
    expect(result.totalInterest).toBeCloseTo(1000, 5);
  });

  it('handles zero interest without dividing by zero', () => {
    const result = calculateEmi(120000, 0, 12);
    expect(result.monthlyEmi).toBe(10000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalAmount).toBe(120000);
  });

  it('stays finite for a very small interest rate', () => {
    const result = calculateEmi(500000, 0.01, 60);
    expect(Number.isFinite(result.monthlyEmi)).toBe(true);
    expect(result.monthlyEmi).toBeGreaterThan(500000 / 60);
  });

  it('calculates a positive rate too small to change 1 in floating-point arithmetic', () => {
    const result = calculateEmi(500000, 1e-14, 60);
    expect(result.monthlyEmi).toBeCloseTo(500000 / 60, 8);
    expect(result.totalInterest).toBeCloseTo(0, 8);
    expect(result.totalAmount).toBeCloseTo(500000, 8);
  });

  it('stays finite at the maximum allowed inputs', () => {
    const result = calculateEmi(1_00_00_00_000, 50, 360);
    expect(Number.isFinite(result.monthlyEmi)).toBe(true);
    expect(Number.isFinite(result.totalAmount)).toBe(true);
  });

  it('keeps totals consistent with the EMI', () => {
    const principal = 750000;
    const months = 84;
    const result = calculateEmi(principal, 9.25, months);
    expect(result.totalAmount).toBeCloseTo(result.monthlyEmi * months, 6);
    expect(result.totalInterest).toBeCloseTo(result.totalAmount - principal, 6);
  });
});