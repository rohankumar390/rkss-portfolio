import type { Blog } from "./types";

export const blog: Blog = {
  slug: "aoc-4-mgt-7-due-date-31-january-2027",
  title: "AOC-4 and MGT-7: File by 31 January 2027 Without Additional Fee",
  description:
    "MCA has given companies until 31 January 2027 to file FY 2025–26 accounts and annual returns. See what is covered, what is not, and what a delay costs.",
  publishedAt: "2027-01-01",
  sections: [
    {
      heading: "The Short Answer",
      content: `
Companies can file AOC-4 and MGT-7 or MGT-7A for FY 2025–26 until 31 January 2027 without paying additional fee.

AOC-4 was earlier allowed until 31 December 2026 under General Circular 05/2026. MCA extended it by a month through General Circular 07/2026 dated 30 December 2026. MGT-7 and MGT-7A already had the 31 January date.

31 January 2027 is a Sunday and the circular gives no extra day, so plan to file by Friday, 29 January.
      `,
    },
    {
      heading: "Which Forms Are Covered",
      content: `
1. AOC-4 — Financial statements, including the CFS, XBRL and NBFC (Ind AS) versions.

2. MGT-7 — Annual return for companies other than small companies and OPCs.

3. MGT-7A — Annual return for small companies and OPCs. A small company has paid-up capital of up to ₹10 crore and turnover of up to ₹100 crore, limits that apply from 1 December 2025.
      `,
    },
    {
      heading: "What Is Not Extended",
      content: `
The date for holding the annual general meeting has not been extended. If your AGM was not held in time, that is a separate default.

ADT-1, the auditor appointment form, is not covered by the circulars.

The relief is only for FY 2025–26. Accounts and annual returns pending for earlier years still attract additional fee.
      `,
    },
    {
      heading: "What a Delay Costs",
      content: `
The additional fee is ₹100 a day for each form. After the relief ends, it is counted from the original due date and not from 31 January.

Take a company that held its AGM on 30 September 2026 and files both forms on 1 February 2027, one day late.

1. AOC-4 — Originally due on 30 October 2026, so 94 days and ₹9,400.

2. MGT-7 — Originally due on 29 November 2026, so 64 days and ₹6,400.

One day's delay costs ₹15,800. Separately, directors can be disqualified for five years if a company does not file its financial statements or annual returns for three financial years in a row.
      `,
    },
    {
      heading: "Checklist Before You File",
      content: `
Confirm that the accounts are signed by the board and the auditor and were adopted at the AGM.

Check that each signing director's DIN is active and their digital signature has not expired.

Keep the board report, audit report, notice of AGM, and list of shareholders ready.

Confirm whether your company needs XBRL filing or consolidated accounts.

File AOC-4 first, then MGT-7 or MGT-7A, and save the SRN and payment receipt for each.

Do not wait for the last two days. If the portal gives an error, take a dated screenshot.
      `,
    },
  ],
};
