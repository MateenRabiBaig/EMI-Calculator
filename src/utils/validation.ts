import type { FormErrors, LoanFormValues } from '../types';

const MAX_AMOUNT = 1_00_00_00_000;
const MAX_RATE = 50;
const MAX_TENURE_YEARS = 30;
const MAX_TENURE_MONTHS = MAX_TENURE_YEARS * 12;

export function validateLoanForm(values: LoanFormValues): FormErrors {
  const errors: FormErrors = {};

  // Loan amount
  if (values.amount.trim() === '') {
    errors.amount = 'Enter the loan amount.';
  } else {
    const amount = Number(values.amount);
    if (!Number.isFinite(amount)) {
      errors.amount = 'Enter a valid number.';
    } else if (amount <= 0) {
      errors.amount = 'Loan amount must be greater than 0.';
    } else if (amount > MAX_AMOUNT) {
      errors.amount = 'Loan amount cannot exceed ₹100 crore.';
    }
  }

  // Interest rate
  if (values.rate.trim() === '') {
    errors.rate = 'Enter the annual interest rate.';
  } else {
    const rate = Number(values.rate);
    if (!Number.isFinite(rate)) {
      errors.rate = 'Enter a valid number.';
    } else if (rate < 0) {
      errors.rate = 'Interest rate cannot be negative.';
    } else if (rate > MAX_RATE) {
      errors.rate = `Interest rate cannot exceed ${MAX_RATE}%.`;
    }
  }

  // Tenure
  if (values.tenure.trim() === '') {
    errors.tenure = 'Enter the loan tenure.';
  } else {
    const tenure = Number(values.tenure);
    if (!Number.isFinite(tenure)) {
      errors.tenure = 'Enter a valid number.';
    } else if (!Number.isInteger(tenure)) {
      errors.tenure = 'Tenure must be a whole number.';
    } else if (tenure < 1) {
      errors.tenure = 'Tenure must be at least 1.';
    } else {
      const maxTenure =
        values.tenureUnit === 'years' ? MAX_TENURE_YEARS : MAX_TENURE_MONTHS;
      if (tenure > maxTenure) {
        errors.tenure = `Tenure cannot exceed ${maxTenure} ${values.tenureUnit}.`;
      }
    }
  }

  return errors;
}