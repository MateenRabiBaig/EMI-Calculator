export type TenureUnit = 'years' | 'months';

export interface LoanFormValues {
  amount: string;
  rate: string;
  tenure: string;
  tenureUnit: TenureUnit;
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalAmount: number;
}

export type FieldName = 'amount' | 'rate' | 'tenure';
export type FormErrors = Partial<Record<FieldName, string>>;