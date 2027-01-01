import type { Blog } from "./types";

export const blog: Blog = {
  slug: "e-invoice-reverse-charge-january-2027",
  title: "E-Invoice on Reverse Charge Purchases From 1 January 2027",
  description:
    "Businesses already on e-invoicing now need an IRN for some reverse charge self-invoices. Check whether you are covered and what to change in your process.",
  publishedAt: "2027-01-01",
  sections: [
    {
      heading: "The Short Answer",
      content: `
From 1 January 2027, a business covered by GST e-invoicing must get an Invoice Reference Number (IRN) for two kinds of self-invoice: notified reverse charge purchases from unregistered persons, and import of services.

The change comes from Notification No. 04/2026-Central Tax dated 26 October 2026. It does not change the GST rate or who pays the tax.
      `,
    },
    {
      heading: "Who Is Covered",
      content: `
You are covered if your aggregate turnover crossed ₹5 crore in any financial year from 2017–18 onwards. Turnover is counted across India for the same PAN.

Classes already exempt from e-invoicing remain outside it. These include banks, NBFCs, insurers, goods transport agencies, passenger transport services, multiplexes, SEZ units and government departments.

If you are not covered by e-invoicing today, you continue to issue self-invoices as before.
      `,
    },
    {
      heading: "Which Transactions Need an IRN",
      content: `
1. Notified purchases from unregistered persons — For example, a service on which you pay reverse charge and the supplier has no GST registration. The supply type is RCMDOM.

2. Import of services — For example, software or consulting bought from a foreign company. The supply type is RCMIMP.

Purchases from a registered supplier under reverse charge do not need an IRN from you under this change. Import of goods is also outside it.
      `,
    },
    {
      heading: "Why Missing It Matters",
      content: `
Under Rule 48(5), an invoice that should have been reported on the Invoice Registration Portal but was not is not treated as a valid invoice.

That puts your input tax credit on the reverse charge tax at risk, even if the tax was paid.

Self-invoices also have their own time limit. They should generally be issued within 30 days of receiving the supply.
      `,
    },
    {
      heading: "What to Change This Month",
      content: `
List the vendors on whom you pay reverse charge and mark which are unregistered or outside India.

Ask your software provider whether Form GST INV-01 version 1.2 and the two new supply types are supported.

Decide who in your team creates the self-invoice and gets the IRN, and by when each month.

Get an IRN for any covered self-invoice dated 1 January 2027 or later, even if the service was received in December.

Match self-invoices with the reverse charge figures in GSTR-3B before filing.
      `,
    },
    {
      heading: "E-Way Bill Numbers Are Getting Longer Too",
      content: `
GSTN has also advised that e-way bill numbers will move from 12 to 14 digits from 1 January 2027, and consolidated e-way bill numbers from 10 to 11 digits.

If you store these numbers in accounting software, spreadsheets or transporter forms, check that the field accepts the longer number. The ₹50,000 limit for e-way bills is not affected.
      `,
    },
  ],
};
