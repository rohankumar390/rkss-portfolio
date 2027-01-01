import type { Blog } from "./types";

export const blog: Blog = {
  slug: "new-tds-forms-138-140-144",
  title: "New TDS Forms: 24Q Is Now 138 and 26Q Is Now 140",
  description:
    "Old and new TDS and TCS form numbers under the Income-tax Act, 2025, which form to use for which period, and the due dates for the next returns.",
  publishedAt: "2027-01-01",
  sections: [
    {
      heading: "The Short Answer",
      content: `
The Income-tax Act, 2025 applies from 1 April 2026. TDS and TCS returns for periods from that date use new form numbers.

Salary TDS moves from Form 24Q to Form 138. TDS on other payments to residents moves from Form 26Q to Form 140. For payments to non-residents, Form 27Q becomes Form 144.

The next TDS and TCS returns, for October to December 2026, are due on 31 January 2027. That is a Sunday, so plan to file by Friday, 29 January.
      `,
    },
    {
      heading: "Quarterly Returns: Old and New Numbers",
      content: `
1. Form 24Q is now Form 138 — TDS on salary.

2. Form 26Q is now Form 140 — TDS on other payments to residents, such as rent, contractors and professional fees.

3. Form 27Q is now Form 144 — TDS on payments to non-residents.

4. Form 27EQ is now Form 143 — Tax collected at source.

5. Forms 26QB, 26QC, 26QD and 26QE are now Form 141 — Challan-cum-statement for property, rent, contract and virtual digital asset payments in the specified cases.
      `,
    },
    {
      heading: "Certificates and Other Forms",
      content: `
1. Form 16 is now Form 130 — Salary TDS certificate.

2. Form 16A is now Form 131 — Certificate for other TDS.

3. Forms 16B, 16C and 16D are now Form 132 — Certificate for payments reported in Form 141.

4. Form 27D is now Form 133 — TCS certificate.

5. Forms 15G and 15H are now Form 121 — Declaration for receiving income without TDS.

6. Form 13 is now Form 128 — Application for lower or nil deduction.

7. Forms 15CA and 15CB are now Forms 145 and 146 — Foreign remittances.

8. Form 26AS is now Form 168 — Annual tax statement.
      `,
    },
    {
      heading: "Which Form to Use for Which Period",
      content: `
Look at the date of credit or payment, whichever is earlier.

1. Up to 31 March 2026 — Use the old forms and old section codes, even if you are filing late or correcting a return today.

2. From 1 April 2026 — Use the new forms and new codes.

For example, a correction to the January to March 2026 salary return is still made in Form 24Q.
      `,
    },
    {
      heading: "Due Dates",
      content: `
1. TDS and TCS payment — 7th of the next month. For March, 30 April.

2. Quarterly returns — 31 July, 31 October, 31 January and 31 May.

3. Form 141 — Within 30 days from the end of the month of deduction.

The TCS return now follows the same dates as the TDS returns. Under the old rules it was due on the 15th.
      `,
    },
    {
      heading: "Mistakes to Avoid",
      content: `
Do not convert old section codes to new ones by hand. Choose the code from the list in the current return preparation utility.

Do not use an old version of the utility. New forms and old forms need different versions.

Check every PAN before filing. A missing or invalid PAN can mean deduction at a higher rate, often 20%.

Correct errors early. A return can now be corrected only within two years from the end of the tax year in which it was due.

A late return attracts a fee of ₹200 a day, up to the amount of tax in that return.
      `,
    },
  ],
};
