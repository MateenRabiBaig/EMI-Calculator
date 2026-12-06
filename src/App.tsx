import { useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import LoanForm from './components/LoanForm';
import type { EmiResult, FieldName, FormErrors, LoanFormValues } from './types';
import { calculateEmi } from './utils/emi';
import { formatCurrency } from './utils/format';
import { validateLoanForm } from './utils/validation';

const initialValues: LoanFormValues = {
  amount: '',
  rate: '',
  tenure: '',
  tenureUnit: 'years',
};

const fieldNames: FieldName[] = ['amount', 'rate', 'tenure'];

function App() {
  const [values, setValues] = useState<LoanFormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [result, setResult] = useState<EmiResult | null>(null);
  const errors = validateLoanForm(values);
  const isValid = Object.keys(errors).length === 0;
  const tenureMonths = values.tenureUnit === 'years' ? Number(values.tenure) * 12 : Number(values.tenure);
  const visibleErrors: FormErrors = {};

  for (const name of fieldNames) {
    if (touched[name] && errors[name]) {
      visibleErrors[name] = errors[name];
    }
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setResult(null);
  }

  function handleBlur(e: FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    const name = e.target.name as FieldName;
    if (fieldNames.includes(name)) {
      setTouched((prev) => ({ ...prev, [name]: true }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({ amount: true, rate: true, tenure: true });

    if (isValid) {
      setResult(calculateEmi(Number(values.amount), Number(values.rate), tenureMonths));
    }
    else {
      setResult(null);
    }
  }

  function handleReset() {
    setValues(initialValues);
    setTouched({});
    setResult(null);
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Loan EMI Calculator</h1>
        <p>Estimate your monthly instalment, total interest and total repayment.</p>
      </header>

      <div className="layout">
        <LoanForm
          values={values}
          errors={visibleErrors}
          onChange={handleChange}
          onBlur={handleBlur}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <section className="panel" aria-labelledby="results-title" aria-live="polite">
          <h2 className="panel-title" id="results-title">Repayment summary</h2>

          {!result && (
            <p className="results-hint">
              Enter your loan details and click Calculate.
            </p>
          )}

          <dl className="results">
            <div className="result result-primary">
              <dt>Monthly EMI</dt>
              <dd>{result ? formatCurrency(result.monthlyEmi) : '–'}</dd>
            </div>
            <div className="result">
              <dt>Total interest payable</dt>
              <dd>{result ? formatCurrency(result.totalInterest) : '–'}</dd>
            </div>
            <div className="result">
              <dt>Total amount payable</dt>
              <dd>{result ? formatCurrency(result.totalAmount) : '–'}</dd>
            </div>
          </dl>

          {result && (
            <p className="results-note">
              Principal {formatCurrency(Number(values.amount))} over{' '}
              {tenureMonths} months at {Number(values.rate)}% per year.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;