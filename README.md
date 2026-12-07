# Loan EMI Calculator

This is a responsive Loan EMI calculator made with React. You can input the loan amount, annual interest rate, and loan term to find out your monthly EMI, the total interest you'll pay, and the total amount you need to repay.

Features include:
*   It calculates your monthly EMI, the total interest, and the total amount due.
*   You can enter the loan term in either years or months.
*   It handles loans with no interest separately to avoid errors.
*   Each field has validation and shows error messages right next to it.
*   You only see the results after you click "Calculate." The results also clear if you change any input.
*   All amounts are shown in Indian Rupees using the Indian number format, like ₹5,00,000.00.
*   The layout works well on both desktop and mobile devices.
*   The form is designed to be accessible, with proper labels, error indicators, and a live region for results.

The technology used is:
*   React 19 with hooks
*   TypeScript
*   Vite for building
*   Plain CSS for styling
*   Vitest for unit tests

No special UI or utility libraries were used. Currency formatting uses the built-in `Intl.NumberFormat`.

Here's the formula for calculating EMI:

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

Where:
*   P is the main loan amount.
*   r is the monthly interest rate, calculated as (annual rate ÷ 12 ÷ 100).
*   n is the loan term in months.

For loans with zero interest, the EMI is simply the principal amount divided by the number of months (P ÷ n), as the formula would cause a division-by-zero error.

The total amount to be repaid is EMI multiplied by the number of months (n).
The total interest paid is the total amount minus the principal amount (P).

Validation rules for the fields are:
*   Loan amount: Must be filled in, greater than 0, and not exceed ₹100 crore.
*   Interest rate: Must be filled in, not be negative, and not exceed 50%.
*   Tenure: Must be a whole number, at least 1 year (or 1 month), and at most 30 years (or 360 months).

These upper limits are set to prevent inputs that aren't realistic.

To get started, make sure you have Node.js version 22.12, 24.x, or 26 or later installed.

Then, run these commands:
git clone https://github.com/MateenRabiBaig/EMI-Calculator.git
cd EMI-Calculator
npm install
npm run dev

After that, open the web address that appears in your terminal, usually http://localhost:5173.

Available commands:
*   `npm run dev`: Starts the development server for coding.
*   `npm run build`: Checks your code for type errors and creates a production-ready version.
*   `npm run preview`: Lets you see how the production build looks locally.
*   `npm test`: Runs the unit tests.

The project structure is organized like this:
src/
├── components/
│   └── LoanForm.tsx      # Contains the form fields, error messages, and buttons
├── utils/
│   ├── emi.ts            # Handles EMI calculations (this is a pure function)
│   ├── format.ts         # Formats numbers as INR currency
│   ├── validation.ts     # Contains the form validation rules
│   ├── emi.test.ts       # Tests for the EMI calculation logic
│   └── validation.test.ts # Tests for the validation logic
├── App.tsx               # Manages the application's state, layout, and displays results
├── types.ts              # Defines shared data types
├── index.css             # Global styling rules
└── main.tsx              # The main starting point of the application

The calculation and validation code is kept in the `utils/` folder. This separation from the user interface allows for easier testing without needing to render anything on the screen.