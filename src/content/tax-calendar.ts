export type Category = "gst" | "tds" | "income" | "labour" | "company" | "internal";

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
  company: "Company law",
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
  {
    id: "2027-01",
    filings: [
      { day: 7, name: "TDS/TCS payment", category: "tds", details: "Tax deducted or collected in December 2026" },
      { day: 7, name: "Form 121 and Form 127 upload", category: "tds", details: "Upload of declarations received" },
      { day: 10, name: "GSTR-7 and GSTR-8", category: "gst", details: "GST TDS and TCS returns for December 2026" },
      { day: 11, name: "GSTR-1 (monthly)", category: "gst", details: "Outward supplies for December 2026" },
      { day: 13, name: "GSTR-1 (QRMP)", category: "gst", details: "Outward supplies for October to December 2026" },
      { day: 13, name: "GSTR-6", category: "gst", details: "Input Service Distributor return for December 2026" },
      { day: 13, name: "GSTR-5", category: "gst", details: "Non-resident taxable person return for December 2026" },
      { day: 14, name: "Form 132 certificate", category: "tds", details: "For Form 141 deductions made in November 2026" },
      { day: 15, name: "PF and ESIC contribution", category: "labour", details: "For December 2026" },
      { day: 18, name: "CMP-08", category: "gst", details: "Composition taxpayers, October to December 2026" },
      { day: 20, name: "GSTR-3B (monthly)", category: "gst", details: "For December 2026" },
      { day: 20, name: "GSTR-5A", category: "gst", details: "OIDAR service providers, for December 2026" },
      { day: 22, name: "GSTR-3B (QRMP)", category: "gst", details: "October to December 2026, for the 22nd group of states (includes Maharashtra and Gujarat)" },
      { day: 24, name: "GSTR-3B (QRMP)", category: "gst", details: "October to December 2026, for the 24th group of states (includes Delhi)" },
      { day: 30, name: "Form 141 challan-cum-statement", category: "tds", details: "For deductions made in December 2026 (property, rent, contract and virtual digital asset payments)" },
      { day: 31, name: "Forms 138, 140 & 144", category: "tds", details: "Quarterly TDS statements, October to December 2026" },
      { day: 31, name: "Form 143", category: "tds", details: "Quarterly TCS statement, October to December 2026" },
      { day: 31, name: "AOC-4 & MGT-7/7A", category: "company", details: "FY 2025–26, last day without additional fee" },
      { day: 31, name: "QRMP opt in or out", category: "gst", details: "For the January to March 2027 quarter" },
    ],
  },
  {
    id: "2027-02",
    filings: [
      { day: 7, name: "TDS/TCS payment", category: "tds", details: "Tax deducted or collected in January 2027" },
      { day: 10, name: "GSTR-7 and GSTR-8", category: "gst", details: "GST TDS and TCS returns for January 2027" },
      { day: 11, name: "GSTR-1 (monthly)", category: "gst", details: "Outward supplies for January 2027" },
      { day: 13, name: "IFF (optional)", category: "gst", details: "QRMP taxpayers, invoices for January 2027" },
      { day: 13, name: "GSTR-6", category: "gst", details: "Input Service Distributor return for January 2027" },
      { day: 13, name: "GSTR-5", category: "gst", details: "Non-resident taxable person return for January 2027" },
      { day: 14, name: "Form 132 certificate", category: "tds", details: "For Form 141 deductions made in December 2026" },
      { day: 15, name: "Form 131 and Form 133 certificates", category: "tds", details: "TDS and TCS certificates for October to December 2026" },
      { day: 15, name: "PF and ESIC contribution", category: "labour", details: "For January 2027" },
      { day: 20, name: "GSTR-3B (monthly)", category: "gst", details: "For January 2027" },
      { day: 20, name: "GSTR-5A", category: "gst", details: "OIDAR service providers, for January 2027" },
      { day: 25, name: "PMT-06", category: "gst", details: "QRMP tax payment for January 2027" },
    ],
  },
  {
    id: "2027-03",
    filings: [
      { day: 2, name: "Form 141 challan-cum-statement", category: "tds", details: "For deductions made in January 2027" },
      { day: 7, name: "TDS/TCS payment", category: "tds", details: "Tax deducted or collected in February 2027" },
      { day: 10, name: "GSTR-7 and GSTR-8", category: "gst", details: "GST TDS and TCS returns for February 2027" },
      { day: 11, name: "GSTR-1 (monthly)", category: "gst", details: "Outward supplies for February 2027" },
      { day: 13, name: "IFF (optional)", category: "gst", details: "QRMP taxpayers, invoices for February 2027" },
      { day: 13, name: "GSTR-6", category: "gst", details: "Input Service Distributor return for February 2027" },
      { day: 13, name: "GSTR-5", category: "gst", details: "Non-resident taxable person return for February 2027" },
      { day: 15, name: "Advance Tax (final instalment)", category: "income", details: "100% of the liability for tax year 2026–27" },
      { day: 15, name: "PF and ESIC contribution", category: "labour", details: "For February 2027" },
      { day: 17, name: "Form 132 certificate", category: "tds", details: "For Form 141 deductions made in January 2027" },
      { day: 20, name: "GSTR-3B (monthly)", category: "gst", details: "For February 2027" },
      { day: 20, name: "GSTR-5A", category: "gst", details: "OIDAR service providers, for February 2027" },
      { day: 25, name: "PMT-06", category: "gst", details: "QRMP tax payment for February 2027" },
      { day: 30, name: "Form 141 challan-cum-statement", category: "tds", details: "For deductions made in February 2027" },
      { day: 31, name: "Revised return", category: "income", details: "FY 2025–26 (AY 2026–27); a fee applies to revisions after 31 December 2026" },
      { day: 31, name: "CMP-02", category: "gst", details: "Opt in to the composition scheme for FY 2027–28" },
      { day: 31, name: "LUT (Form RFD-11)", category: "gst", details: "Exports without IGST in FY 2027–28" },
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
