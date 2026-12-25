# MyTax Personal Tax Engine

A standalone TypeScript library extracted from [MYTax](https://mytaxs.online/en) for estimated Malaysian resident individual income tax (YA 2025 and YA 2026) and basic monthly PCB. It runs locally with no account, API key, network request or database. It is an independent tool, not associated with or endorsed by HASiL/LHDN.

**Status:** Initial public source release (v0.1.0), available under the MIT License. The source is reusable; no official tax certification or support guarantee is implied. This license applies only to the code and files in this standalone repository.

## Quick start (from source)

Requires Node.js 22.12+ and npm. Install development tools, run tests and compile:

```sh
npm ci
npm test
npm run typecheck
npm run build
```

In a Node ESM project (after compiling):

```js
import { calculatePersonalTax } from './dist/index.js';
const result = calculatePersonalTax({
  yearOfAssessment: 2026,
  income: { employment: 60000, commission: 0, rental: 0,
    interest: 0, dividend: 0, other: 0 },
  reliefs: [
    { reliefId: 'individual', amount: 9000 },
    { reliefId: 'epf_employee', amount: 4000 },
    { reliefId: 'socso_eis', amount: 350 }
  ],
  maritalStatus: 'single', spouseHasIncome: false,
  zakatAmount: 0, monthlyPcbPaid: 0, annualPcbPaid: 1500
});
console.log(result.taxAfterRebateAndZakat); // 1299
console.log(result.balanceTaxPayable); // -201 (estimated overpayment)
```

`estimateMonthlyPcb` estimates the monthly average for regular salary based on annual personal tax. It is not a statutory payroll withholding implementation and does not handle every bonus or cumulative deduction scenario. `getTaxRateRuleSet` and `getReliefRuleSet` expose rule versions, review dates, and source references. Unsupported assessment years are rejected.

## Scope and limitations

This subset models resident personal tax bands, certain qualifying relief caps, spouse/child claims, eligible dividends, rebates, and actual or estimated PCB deductions. It does not verify eligibility, residency, types of exempt income, documentation or whether relief claims are duplicated across family members. Inputs should be finite, valid amounts in MYR, with correct eligibility already determined. It does not provide professional tax or legal advice, prepare or submit tax returns, or guarantee legal accuracy. Verify with HASiL/LHDN or a licensed adviser before filing. YA 2026 official form and payroll reconciliation remain pending. The calculations are carried over from the source project, not newly certified. The examples use synthetic data only.

The advanced business calculators, e-filing UX, AI assistant, knowledge base, authentication, database, payment, subscription and administration features are outside this repository. No paid functionality or service integration is included.

## Sources and governance

- [LHDN Individual Income Tax Rates](https://www.hasil.gov.my/en/individual/individual-life-cycle/how-to-declare-income/tax-rate/)
- [Finance Act 2025 (Act 874)](https://lom.agc.gov.my/ilims/upload/portal/akta/outputaktap/3276537_BI/Act%20874%20-%20FINANCE%20ACT%202025.pdf), especially the YA 2026 personal-relief amendments.
- LHDN BE explanatory notes, TP1 notes and Public Ruling 7/2025; P.U. (A) 148/2025 for qualifying dividend rules.
- [PwC Malaysia personal income tax](https://www.pwc.com/my/en/publications/mtb/personal-income-tax.html), secondary comparison only.

The original calculation logic is derived from [MalaysiaTax_Tools](https://github.com/seang541-rgb/MalaysiaTax_Tools) at commit `7a5084d91b284d65f6cb7560b4df3b0c1ae1b637` (2026-12-14). No original repository history, training material or internal service configuration is included. Tests were selected and adapted from the same revision; regression success is not official certification.

## Contributing

When a rule changes, provide the official URL, clause and effective assessment year, plus a synthetic reproducible example and a regression test. Do not include actual tax returns, identities, salary records or private documents in issues or pull requests. Report uncertainty rather than silently defaulting to a different assessment year. Do not submit confidential information or credentials.
