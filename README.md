# Loan EMI Calculator

A responsive Loan EMI calculator built with React. Enter a loan amount, annual interest rate and tenure to see the monthly EMI, total interest and total amount payable.

![Loan EMI Calculator screenshot](docs/screenshot.png)

## Features

- Calculates monthly EMI, total interest payable and total amount payable
- Tenure can be entered in years or months
- Handles zero-interest loans separately (no division by zero)
- Field-level validation with messages next to each input
- Results appear only after clicking Calculate, and clear when any input changes
- Amounts formatted in Indian Rupees with Indian digit grouping (e.g. ₹5,00,000.00)
- Responsive layout for desktop and mobile
- Accessible form: labelled inputs, `aria-invalid` and `aria-describedby` on errors, live region for results

## Tech Stack

- React 19 with hooks
- TypeScript
- Vite
- Plain CSS
- Vitest (dev dependency, for unit tests)

No UI or utility libraries are used. Currency formatting uses the built-in `Intl.NumberFormat`.

> Note: the original brief specified JavaScript. This project is written in TypeScript. <!-- Edit or remove this line depending on what was agreed -->

## EMI Formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- **P** = principal loan amount
- **r** = monthly interest rate (annual rate ÷ 12 ÷ 100)
- **n** = tenure in months

For a zero-interest loan the formula would divide by zero, so the EMI is simply `P ÷ n`.

```
Total amount   = EMI × n
Total interest = Total amount − P
```

## Validation Rules

| Field | Rule |
|---|---|
| Loan amount | Required, greater than 0, at most ₹100 crore |
| Interest rate | Required, not negative, at most 50% |
| Tenure | Required, whole number, at least 1, at most 30 years or 360 months |

The upper limits are practical caps to prevent unrealistic input.

## Getting Started

Requires Node.js 18 or newer.

```bash
git clone <your-repository-url>
cd loan-emi-calculator
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests |

## Project Structure

```
src/
├── components/
│   └── LoanForm.tsx      # Form fields, error messages, buttons
├── utils/
│   ├── emi.ts            # EMI calculation (pure function)
│   ├── format.ts         # INR currency formatter
│   ├── validation.ts     # Form validation rules
│   ├── emi.test.ts
│   └── validation.test.ts
├── App.tsx               # State, layout, results panel
├── types.ts              # Shared types
├── index.css             # Global styles
└── main.tsx              # Entry point
```

Calculation and validation logic live in `utils/`, separate from the UI, so they can be tested without rendering anything.