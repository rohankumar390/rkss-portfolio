export interface Service {
  name: string;
  summary: string;
  scope: string[];
}

export interface ServiceGroup {
  name: string;
  services: Service[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    name: "Tax",
    services: [
      {
        name: "Direct tax and income tax",
        summary: "Tax planning, TDS/TCS compliance and representation in assessments.",
        scope: [
          "Personal and corporate tax planning",
          "TDS/TCS compliance",
          "Representation in assessments",
          "Tax optimisation",
        ],
      },
      {
        name: "GST and indirect tax",
        summary: "Registration, filings, audits, refund claims and help with notices.",
        scope: [
          "GST registration",
          "Monthly and quarterly filings",
          "Audits and refund claims",
          "Notices and departmental queries",
        ],
      },
    ],
  },
  {
    name: "Books and payroll",
    services: [
      {
        name: "Accounting and bookkeeping",
        summary: "Cloud accounting, MIS reports and year-end financial statements.",
        scope: [
          "End-to-end bookkeeping",
          "MIS reports",
          "Cloud accounting setup",
          "Year-end statements and ledger clean-up",
        ],
      },
      {
        name: "Payroll and HR compliance",
        summary: "Payroll processing, salary structuring, PF/ESI registration and returns.",
        scope: [
          "Payroll outsourcing",
          "PF/ESI registration and returns",
          "Salary structuring",
          "HR statutory support",
        ],
      },
    ],
  },
  {
    name: "Your company",
    services: [
      {
        name: "Startup and business setup",
        summary: "Company, LLP and OPC formation, MSME and Startup India support.",
        scope: [
          "Company incorporation",
          "LLP and OPC formation",
          "MSME and Startup India",
          "GST, PAN and TAN onboarding",
        ],
      },
      {
        name: "Corporate and statutory compliance",
        summary: "ROC and LLP filings, annual returns, AGM support and share allotment.",
        scope: [
          "ROC filings and annual returns",
          "Director compliance",
          "AGM support",
          "Share allotment and secretarial governance",
        ],
      },
    ],
  },
  {
    name: "Assurance and finance",
    services: [
      {
        name: "Audit and assurance",
        summary: "Internal, statutory and tax audits, and due diligence.",
        scope: [
          "Internal audits",
          "Statutory audits",
          "Tax audits",
          "Due diligence and risk evaluation",
        ],
      },
      {
        name: "Virtual CFO and financial advisory",
        summary: "Budgeting, cash flow, investor reporting and fundraising support.",
        scope: [
          "Budgeting and cash flow strategy",
          "Investor reporting",
          "Fundraising support",
          "Long-term financial planning",
        ],
      },
    ],
  },
];

export const services = serviceGroups.flatMap((group) => group.services);
