import type { ChangeEvent, FormEvent, FocusEvent } from 'react';
import type { FormErrors, LoanFormValues } from '../types';

interface LoanFormProps {
  values: LoanFormValues;
  errors: FormErrors;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onBlur: (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

function LoanForm({ values, errors, onChange, onBlur, onSubmit, onReset }: LoanFormProps) {
  return (
    <form className="panel" onSubmit={onSubmit} noValidate>
      <h2 className="panel-title">Loan details</h2>

      <div className="field">
        <label htmlFor="amount">Loan amount (₹)</label>
        <input
          id="amount"
          name="amount"
          type="number"
          inputMode="decimal"
          min="0"
          placeholder="e.g. 500000"
          value={values.amount}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={errors.amount ? true : undefined}
          aria-describedby={errors.amount ? 'amount-error' : undefined}
        />
        {errors.amount && (
          <p className="field-error" id="amount-error">
            {errors.amount}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="rate">Annual interest rate (%)</label>
        <input
          id="rate"
          name="rate"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          placeholder="e.g. 8.5"
          value={values.rate}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={errors.rate ? true : undefined}
          aria-describedby={errors.rate ? 'rate-error' : undefined}
        />
        {errors.rate && (
          <p className="field-error" id="rate-error">
            {errors.rate}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="tenure">Loan tenure</label>
        <div className="field-row">
          <input
            id="tenure"
            name="tenure"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            placeholder="e.g. 5"
            value={values.tenure}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={errors.tenure ? true : undefined}
            aria-describedby={errors.tenure ? 'tenure-error' : undefined}
          />
          <select
            id="tenureUnit"
            name="tenureUnit"
            aria-label="Tenure unit"
            value={values.tenureUnit}
            onChange={onChange}
          >
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
        {errors.tenure && (
          <p className="field-error" id="tenure-error">
            {errors.tenure}
          </p>
        )}
      </div>

      <div className="actions">
        <button type="submit" className="btn btn-primary">Calculate</button>
        <button type="button" className="btn" onClick={onReset}>Reset</button>
      </div>
    </form>
  );
}

export default LoanForm;