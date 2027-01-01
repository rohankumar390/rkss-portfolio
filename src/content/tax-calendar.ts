export type Category = "gst" | "tds" | "income" | "labour" | "internal";

export interface Filing {
  day: number;
  name: string;
  category: Category;
  details: string;
}

export interface CalendarMonth {
  /** "YYYY-MM" */
  id: string;
  filings: Filing[];
}

export const categoryLabels: Record<Category, string> = {
  gst: "GST",
  tds: "TDS/TCS",
  income: "Income tax",
  labour: "Labour law",
  internal: "Internal",
};

/**
 * Oldest month first. To publish a new month, add a block here: the home page
 * and the tax calendar open on the current month when it is listed, and
 * otherwise on the last one in this list.
 */
export const calendarMonths: CalendarMonth[] = [
  {
    id: "2026-05",
    filings: [
      { day: 7, name: "TDS/TCS Payment", category: "tds", details: "Deposit of TDS/TCS deducted or collected for April 2026" },
      { day: 7, name: "Form 27C", category: "tds", details: "Uploading declarations received in Form 27C for April 2026" },
      { day: 10, name: "GSTR-7", category: "gst", details: "GST TDS Return for April 2026" },
      { day: 10, name: "GSTR-8", category: "gst", details: "GST TCS Return for April 2026" },
      { day: 11, name: "GSTR-1", category: "gst", details: "Monthly GSTR-1 Return for April 2026" },
      { day: 13, name: "GSTR-5", category: "gst", details: "Return for Non-Resident Taxable Person" },
      { day: 13, name: "GSTR-6", category: "gst", details: "Return for Input Service Distributor (ISD)" },
      { day: 13, name: "IFF (Optional)", category: "gst", details: "Invoice Furnishing Facility for QRMP taxpayers" },
      { day: 15, name: "PF Contribution", category: "labour", details: "EPF payment for April 2026" },
      { day: 15, name: "ESIC Contribution", category: "labour", details: "ESIC payment for April 2026" },
      { day: 15, name: "Form 27EQ", category: "tds", details: "Quarterly TCS Return for Q4 FY 2025–26" },
      { day: 15, name: "TDS Certificates", category: "tds", details: "Issue of Form 16B / 16C / 16D for March 2026 deductions" },
      { day: 20, name: "GSTR-3B", category: "gst", details: "Monthly GST Return for April 2026" },
      { day: 20, name: "GSTR-5A", category: "gst", details: "Return for OIDAR service providers" },
      { day: 25, name: "PMT-06", category: "gst", details: "GST payment under QRMP Scheme for April 2026" },
      { day: 30, name: "Challan-cum-Statement", category: "tds", details: "Filing under Sections 194-IA, 194-IB, 194M & 194S" },
      { day: 31, name: "TDS Return", category: "tds", details: "Quarterly TDS Returns – Forms 24Q, 26Q & 27Q" },
      { day: 31, name: "Form 61A", category: "tds", details: "Statement of Financial Transactions (where applicable)" },
      { day: 31, name: "ITC-03", category: "gst", details: "ITC reversal for persons opting for composition scheme" },
    ],
  },
  {
    id: "2026-06",
    filings: [
      { day: 7, name: "TDS/TCS Payment", category: "tds", details: "Deposit of TDS/TCS deducted or collected during May 2026" },
      { day: 10, name: "GSTR-7 & GSTR-8", category: "gst", details: "GST TDS Return & GST TCS Return for May 2026" },
      { day: 11, name: "GSTR-1", category: "gst", details: "Monthly GSTR-1 Return for May 2026" },
      { day: 13, name: "GSTR-6 & IFF", category: "gst", details: "ISD Return & Invoice Furnishing Facility under QRMP Scheme" },
      { day: 15, name: "Advance Tax", category: "income", details: "1st Instalment of Advance Tax (15% of tax liability) for FY 2026–27" },
      { day: 15, name: "Form 16", category: "income", details: "Issue of Form 16 for FY 2025–26" },
      { day: 15, name: "Form 16A", category: "income", details: "Issue of Form 16A for Q4 FY 2025–26" },
      { day: 15, name: "PF Contribution", category: "labour", details: "Deposit of EPF Contribution for May 2026" },
      { day: 15, name: "ESIC Contribution", category: "labour", details: "Deposit of ESI Contribution for May 2026" },
      { day: 20, name: "GSTR-3B", category: "gst", details: "Monthly GST Return for May 2026" },
      { day: 20, name: "GSTR-5 & GSTR-5A", category: "gst", details: "Returns for Non-Resident & OIDAR service providers" },
      { day: 25, name: "PMT-06", category: "gst", details: "GST payment under QRMP Scheme for May 2026" },
      { day: 30, name: "Quarter-end Review", category: "internal", details: "Quarter-end review of GST, TDS, books & statutory records" },
    ],
  },
];

export const itrPeriod = "Financial Year (FY) 2025–26 / Assessment Year (AY) 2026–27";

export const itrDueDates = [
  { date: "31 July 2026", particulars: "Individuals/HUFs (ITR-1 & ITR-2) not liable for audit" },
  { date: "31 August 2026", particulars: "Businesses/Professionals filing ITR-3 or ITR-4 where audit is not required" },
  { date: "30 September 2026", particulars: "Tax Audit Report (Form 3CA/3CB-3CD)" },
  { date: "31 October 2026", particulars: "Tax Audit Cases under Section 44AB" },
  { date: "30 November 2026", particulars: "Assessees having International or Specified Domestic Transactions (Transfer Pricing)" },
  { date: "31 December 2026", particulars: "Belated Return under Section 139(4)" },
  { date: "31 March 2027", particulars: "Revised Return under Section 139(5)" },
  { date: "31 March 2031", particulars: "Updated Return (ITR-U)" },
];

export function monthLabel(id: string) {
  const [year, month] = id.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Today's date in India, and the month the calendars should open on. */
export function getCalendarStart(now = new Date()) {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const current = calendarMonths.find((m) => m.id === today.slice(0, 7));
  return {
    month: current ?? calendarMonths[calendarMonths.length - 1],
    today: current ? Number(today.slice(8)) : null,
  };
}
