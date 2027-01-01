import type { Blog } from "./types";

export const blog: Blog = {
  slug: "fast-ds-2026-foreign-assets-disclosure",
  title: "FAST-DS 2026: Disclose Foreign Assets by 31 January 2027",
  description:
    "Who can use the one-time foreign asset disclosure scheme, what it costs, and the steps to take before the extended last date.",
  publishedAt: "2027-01-01",
  sections: [
    {
      heading: "The Short Answer",
      content: `
If you left a foreign bank account, shares, ESOPs or other overseas income out of an Indian tax return, the Foreign Assets of Small Taxpayers Disclosure Scheme, 2026 (FAST-DS) lets you declare it once, pay a fixed amount, and get immunity from penalty and prosecution under the Black Money Act for what you declare.

The last date was 31 December 2026. CBDT extended it to 31 January 2027 through Notification No. 169/2026 dated 30 December 2026.

31 January 2027 is a Sunday. Aim to file by Friday, 29 January.
      `,
    },
    {
      heading: "Two Categories, Two Very Different Costs",
      content: `
Which category you fall in depends on whether the money was taxed or explained earlier.

1. Undisclosed income or assets — For foreign income or assets that were never offered to tax. The total must not exceed ₹1 crore. You pay 30% tax plus an equal additional amount, which comes to 60% of the value.

2. Explained assets missing from the return — For assets bought from taxed or explained money but not reported in the return, for example in Schedule FA. The total must not exceed ₹5 crore. You pay a flat fee of ₹1 lakh.

Assets are valued at fair market value as on 31 March 2026. If you are above the limit for your category, the scheme is not open to you.
      `,
    },
    {
      heading: "Who Should Check Their Position",
      content: `
1. Salaried employees — Anyone holding ESOPs, RSUs or shares in a foreign parent company.

2. Returning Indians — People who kept a bank, retirement or brokerage account abroad after moving back.

3. Former students — Those with a foreign account still open from their studies.

4. Non-residents — NRIs who were resident in India when the income arose or the asset was acquired.

5. Investors — Residents using overseas trading platforms who did not fill in Schedule FA.
      `,
    },
    {
      heading: "Who Cannot Use It",
      content: `
The scheme does not cover proceeds of crime where money laundering proceedings have been initiated or are pending.

It also does not cover income or assets for which a Black Money Act assessment has already been completed.

If you have received a notice but no final order, take advice on your specific case before filing.
      `,
    },
    {
      heading: "How the Process Works",
      content: `
1. Form 1 — You file the declaration online by 31 January 2027.

2. Form 2 — The department issues an order with the amount payable, within one month from the end of the month in which you filed.

3. Payment and Form 3 — You pay within two months from the end of the month in which you receive Form 2, and report the payment. More time is allowed, up to four months in total, with interest at 1% a month.

4. Form 4 — The department issues the certificate that gives you immunity.

If the amount is not paid within the outer limit, the declaration becomes void.
      `,
    },
    {
      heading: "What Happens If You Do Nothing",
      content: `
Under the Black Money Act, failing to report a foreign asset in the return can attract a penalty of ₹10 lakh for a year. Undisclosed foreign income and assets can be taxed at 30% with a penalty of up to three times that tax, and prosecution is possible.

India also receives financial account information from other countries, so an account that is not in your return may already be visible to the department.
      `,
    },
    {
      heading: "Documents to Gather Now",
      content: `
Foreign bank and brokerage statements, including the balance or holding on 31 March 2026.

ESOP or RSU grant and vesting records, and the Form 16 showing what was taxed in India.

Bank advices for money sent abroad under the Liberalised Remittance Scheme.

Passport and travel records, if your residential status changed.

Copies of the returns for the years in which the asset was held.
      `,
    },
  ],
};
