interface BlogSection {
  heading: string;
  content: string;
  image?: string;
}

interface Blog {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage: string;
  sections: BlogSection[];
}

export const blog: Blog = {
  slug: "companies-csr-policy-amendment-rules-2026",

  title: "Companies (CSR Policy) Amendment Rules, 2026",

  description:
    "How companies can spend CSR funds through Social Stock Exchange instruments under the 2026 rules, the 10% cap, and the further changes MCA has proposed.",

  publishedAt: "2026-05-27",
  updatedAt: "2027-01-01",

  coverImage: "/blogs/csr-rule-1.png",

  sections: [
    {
      heading: "Introduction",
      content: `
The Ministry of Corporate Affairs (MCA) has notified the Companies (Corporate Social Responsibility Policy) Amendment Rules, 2026 through G.S.R. 415(E) dated 27 May 2026. They took effect on the same day.

The new Rule 4A allows companies to undertake CSR activities through Zero Coupon Zero Principal (ZCZP) Instruments issued by eligible Not-for-Profit Organizations registered with the Social Stock Exchange.
      `,
    },

    {
      heading: "Key Amendments",
      image: "/blogs/csr-rule-2.png",

      content: `
The amendment introduces Zero Coupon Zero Principal (ZCZP) Instruments into the CSR framework.

Companies can now carry out CSR by subscribing to ZCZP instruments issued by eligible NPOs. A matching entry has been added to Schedule VII.

The rules also introduce new definitions for Not-for-Profit Organizations (NPOs) and ZCZP Instruments, providing better regulatory clarity.

Additionally, expenditure through ZCZP instruments cannot exceed 10% of the company's total CSR expenditure for the relevant financial year.
      `,
    },

    {
      heading: "Compliance & Impact",
      image: "/blogs/csr-rule-3.png",

      content: `
Companies subscribing to ZCZP instruments are exempt from undertaking impact assessments for projects funded through such instruments.

The project funded by the instrument can run for no more than three succeeding financial years from the date of issue. This duty falls on the NPO.

If the listing is terminated, the NPO must transfer the unspent amount to a Schedule VII fund and submit a compliance report to SEBI.

Existing CSR provisions continue to apply except where specifically modified under the amendment.
      `,
    },

    {
      heading: "Further Changes Proposed, Not Yet in Force",

      content: `
On 11 November 2026 MCA published a draft of the Companies (CSR Policy) Second Amendment Rules, 2026 along with a revised Schedule VII. Comments closed on 11 December 2026.

The draft proposes to make impact assessment voluntary, to set out how implementing agencies can be deregistered, and to replace the Schedule VII list of activities.

These are proposals only. We had found no final notification as of 1 January 2027, so the current rules continue to apply.
      `,
    },

    {
      heading: "Why This Matters",

      content: `
The amendment opens a new avenue for CSR deployment through Social Stock Exchanges.

It suits companies that want to fund a listed project without running it themselves, and it removes the cost of a separate impact assessment for that part of the spend.

Before subscribing, check that the NPO is registered with the Social Stock Exchange, that the amount stays within the 10% cap, and that your CSR policy and annual action plan cover it.
      `,
    },
  ],
};
