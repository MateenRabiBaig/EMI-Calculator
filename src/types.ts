export type TenureUnit = 'years' | 'months';

export interface LoanFormValues {
  amount: string;
  rate: string;
  tenure: string;
  tenureUnit: TenureUnit;
}