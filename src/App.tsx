import { useState } from 'react';
import type { ChangeEvent } from 'react';
import LoanForm from './components/LoanForm';
import type { LoanFormValues } from './types';

const initialValues: LoanFormValues = {
  amount: '',
  rate: '',
  tenure: '',
  tenureUnit: 'years',
};

function App() {
  const [values, setValues] = useState<LoanFormValues>(initialValues);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleReset() {
    setValues(initialValues);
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
          onChange={handleChange}
          onReset={handleReset}
        />

        <section className="panel" aria-labelledby="results-title">
          <h2 className="panel-title" id="results-title">Repayment summary</h2>
          <dl className="results">
            <div className="result result-primary">
              <dt>Monthly EMI</dt>
              <dd>–</dd>
            </div>
            <div className="result">
              <dt>Total interest payable</dt>
              <dd>–</dd>
            </div>
            <div className="result">
              <dt>Total amount payable</dt>
              <dd>–</dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}

export default App;