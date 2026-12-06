import type { ChangeEvent } from 'react';
import type { LoanFormValues } from '../types';

interface LoanFormProps {
  values: LoanFormValues;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onReset: () => void;
}

function LoanForm({ values, onChange, onReset }: LoanFormProps) {
  return (
    <form className="panel" onSubmit={(e) => e.preventDefault()} noValidate>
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
        />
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
        />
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
          />
          <select id="tenureUnit" name="tenureUnit" aria-label="Tenure unit" value={values.tenureUnit} onChange={onChange}>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
      </div>

      <div className="actions">
        <button type="submit" className="btn btn-primary">Calculate</button>
        <button type="button" className="btn" onClick={onReset}>Reset</button>
      </div>
    </form>
  );
}

export default LoanForm;