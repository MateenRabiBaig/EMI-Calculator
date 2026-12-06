import { describe, expect, it } from 'vitest';
import type { LoanFormValues } from '../types';
import { validateLoanForm } from './validation';

const validValues: LoanFormValues = {
  amount: '500000',
  rate: '8.5',
  tenure: '5',
  tenureUnit: 'years',
};

function check(overrides: Partial<LoanFormValues>) {
  return validateLoanForm({ ...validValues, ...overrides });
}

describe('validateLoanForm', () => {
  it('accepts valid input', () => {
    expect(check({})).toEqual({});
  });

  it('accepts a zero interest rate', () => {
    expect(check({ rate: '0' })).toEqual({});
  });

  it('accepts decimal amounts', () => {
    expect(check({ amount: '1000.50' })).toEqual({});
  });

  it('requires all fields', () => {
    const errors = check({ amount: '', rate: '', tenure: '' });
    expect(errors.amount).toBeDefined();
    expect(errors.rate).toBeDefined();
    expect(errors.tenure).toBeDefined();
  });

  it('treats whitespace-only input as empty', () => {
    expect(check({ amount: '   ' }).amount).toBeDefined();
  });

  it('rejects zero and negative amounts', () => {
    expect(check({ amount: '0' }).amount).toBeDefined();
    expect(check({ amount: '-100' }).amount).toBeDefined();
  });

  it('rejects an amount above the limit', () => {
    expect(check({ amount: '1000000001' }).amount).toBeDefined();
    expect(check({ amount: '1000000000' }).amount).toBeUndefined();
  });

  it('rejects a negative interest rate', () => {
    expect(check({ rate: '-1' }).rate).toBeDefined();
  });

  it('enforces the interest rate upper limit', () => {
    expect(check({ rate: '50' }).rate).toBeUndefined();
    expect(check({ rate: '50.01' }).rate).toBeDefined();
  });

  it('rejects non-integer, zero and negative tenure', () => {
    expect(check({ tenure: '2.5' }).tenure).toBeDefined();
    expect(check({ tenure: '0' }).tenure).toBeDefined();
    expect(check({ tenure: '-3' }).tenure).toBeDefined();
  });

  it('enforces the tenure limit per unit', () => {
    expect(check({ tenure: '30', tenureUnit: 'years' }).tenure).toBeUndefined();
    expect(check({ tenure: '31', tenureUnit: 'years' }).tenure).toBeDefined();
    expect(check({ tenure: '360', tenureUnit: 'months' }).tenure).toBeUndefined();
    expect(check({ tenure: '361', tenureUnit: 'months' }).tenure).toBeDefined();
  });

  it('rejects non-numeric text', () => {
    expect(check({ amount: 'abc' }).amount).toBeDefined();
  });
});