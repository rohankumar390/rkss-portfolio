export interface ServicePage {
  slug: string;
  /** Short name for links. */
  name: string;
  title: string;
  metaTitle: string;
  description: string;
  lead: string;
  /** What the visitor needs, for the WhatsApp message: "I need help with ..." */
  need: string;
  area: string;
  sections: {
    heading: string;
    text?: string[];
    steps?: { name: string; detail: string }[];
    list?: string[];
    table?: { head: string[]; rows: string[][] };
  }[];
  faqs: { q: string; a: string }[];
  related: string[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "gst-registration",
    name: "GST registration",
    title: "GST registration in Delhi",
    metaTitle: "GST Registration in Delhi: Documents and Process | RKSS Consultants",
    description:
      "Who needs GST registration in Delhi, the documents to keep ready, the biometric step and how long approval takes. Help from RKSS Consultants, New Delhi.",
    lead: "We check whether you need to register, prepare the application, and reply to the officer’s queries until you have your GSTIN.",
    need: "GST registration",
    area: "Delhi",
    sections: [
      {
        heading: "Who needs to register",
        text: ["You need GST registration in Delhi if any of these applies to you."],
        list: [
          "You sell goods and your turnover in a financial year crosses ₹40 lakh.",
          "You provide services and your turnover crosses ₹20 lakh.",
          "You sell goods to customers in another state, whatever your turnover.",
          "You have to pay GST under reverse charge.",
          "You run a temporary stall or event business in a state where you are not registered.",
        ],
      },
      {
        heading: "Documents to keep ready",
        table: {
          head: ["Business type", "Documents"],
          rows: [
            ["Proprietorship", "PAN, Aadhaar and photo of the proprietor, and bank proof"],
            ["Partnership", "Partnership deed, firm’s PAN, PAN, Aadhaar and photo of each partner, and an authorisation letter"],
            ["LLP or company", "Certificate of incorporation, PAN, PAN, Aadhaar and photo of partners or directors, a resolution, and a digital signature"],
            ["Own premises", "Electricity bill, property tax receipt or municipal record"],
            ["Rented premises", "Rent agreement and the landlord’s ownership proof"],
            ["Premises used free of rent", "Owner’s consent letter and ownership proof"],
          ],
        },
      },
      {
        heading: "How registration works",
        steps: [
          { name: "Check", detail: "We confirm whether you need to register and which scheme suits you: regular, composition or the simplified route." },
          { name: "Apply", detail: "We file Form REG-01 with your documents on the GST portal." },
          { name: "Verify", detail: "You complete Aadhaar authentication. This can include a visit to a GST centre for biometrics." },
          { name: "Reply", detail: "If the officer asks for clarification, we draft and file the reply." },
          { name: "Start", detail: "You get your GSTIN. We help you add bank details and set up your first returns." },
        ],
      },
      {
        heading: "How long it takes",
        text: [
          "With Aadhaar authentication, the time limit is 7 working days. Without it, or where the premises are physically verified, it can take up to 30 days.",
          "A simplified route under Rule 14A aims for approval within 3 working days. It is for applicants whose GST on sales to registered businesses will not be more than ₹2.5 lakh a month.",
          "In September 2026 the Delhi High Court directed, as an interim measure, that new registrations should not be allowed without biometric Aadhaar authentication. Check the current position with us before you apply.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a government fee for GST registration?", a: "No. Registration on the GST portal is free. Our professional charges depend on your case, and we tell you before starting." },
      { q: "When should I apply?", a: "Within 30 days of becoming liable to register. If you apply in time, registration is effective from the date you became liable." },
      { q: "Can I register from a rented or shared office?", a: "Yes, with a rent agreement or consent letter and proof of the owner’s title. The address should be one where the officer can verify your business." },
      { q: "Do I need to add a bank account?", a: "Yes. Add it within 30 days of registration or before your first GSTR-1, whichever is earlier." },
    ],
    related: ["gst-return-filing", "gst-notice-reply", "company-registration", "tax-consultant-delhi"],
  },
  {
    slug: "gst-notice-reply",
    name: "GST notice reply",
    title: "Help with GST notices",
    metaTitle: "GST Notice Reply: Forms, Time Limits and Help | RKSS Consultants",
    description:
      "What common GST notices mean, how many days you have to reply and what to send. Help with replies, hearings and appeals from RKSS Consultants, New Delhi.",
    lead: "Send us a photo of the notice. We tell you what it means, the last date to reply, and what we need to prepare the answer.",
    need: "a GST notice",
    area: "Delhi, Noida and Gurugram",
    sections: [
      {
        heading: "What your notice means",
        text: ["The form number is at the top of the notice. If the notice gives its own date, follow that date."],
        table: {
          head: ["Form", "Why it is sent", "Time to act"],
          rows: [
            ["GSTR-3A", "A return has not been filed", "15 days to file it"],
            ["DRC-01B", "GSTR-1 shows more tax than GSTR-3B", "7 days"],
            ["DRC-01C", "Credit claimed is more than GSTR-2B shows", "7 days"],
            ["ASMT-10", "The officer found differences in your returns", "Date in the notice, usually up to 30 days"],
            ["REG-17", "Your registration may be cancelled", "7 working days"],
            ["DRC-01", "Show cause notice demanding tax", "Date in the notice"],
            ["DRC-07", "A demand order has been passed", "3 months to appeal"],
          ],
        },
      },
      {
        heading: "What to do first",
        steps: [
          { name: "Note the date", detail: "Write down the date of the notice and the last date to reply. For some notices it is only seven days." },
          { name: "Check it is genuine", detail: "Log in to the GST portal and look for the same notice there. Do not pay through a link sent by message." },
          { name: "Do not ignore it", detail: "If you miss a DRC-01B or DRC-01C reply, your next GSTR-1 can be blocked. Other notices can end in a demand or cancellation without your side being heard." },
          { name: "Do not pay in a hurry", detail: "Many differences come from timing or a supplier’s mistake. Check the figures before you accept the amount." },
        ],
      },
      {
        heading: "What to send us",
        list: [
          "The notice and any annexure, as a PDF or clear photos",
          "GSTR-1, GSTR-3B and GSTR-2B for the months mentioned",
          "Purchase and sales registers for the same months",
          "Any earlier replies or orders on the same issue",
        ],
      },
      {
        heading: "How we handle it",
        steps: [
          { name: "Read", detail: "We explain the notice in plain language and confirm the last date." },
          { name: "Match", detail: "We compare your returns, books and GSTR-2B to find the reason for the difference." },
          { name: "Reply", detail: "We draft the reply with documents, show it to you, and file it on the portal." },
          { name: "Follow up", detail: "We attend the hearing where one is given, and advise on an appeal if the order goes against you." },
        ],
      },
      {
        heading: "What changes from 1 April 2027",
        text: [
          "Under the CGST (Amendment) Act, 2026, a demand notice cannot be issued where the tax involved is less than ₹10,000. Pending notices below that amount are to be decided in the same way.",
          "Until then, keep replying to every notice on time, whatever the amount.",
        ],
      },
    ],
    faqs: [
      { q: "The last date has passed. Can anything be done?", a: "Often, yes. If no order has been passed, we can still file a reply and ask for it to be considered. If there is an order, we check whether an appeal is open." },
      { q: "How long do I have to appeal?", a: "Three months from the date the order is communicated to you. The appeal authority can allow one more month for a good reason. You normally have to deposit 10% of the disputed tax." },
      { q: "Will I have to visit the GST office?", a: "Most replies are filed online. If there is a hearing, we can represent you with your authorisation." },
      { q: "Can you guarantee that the demand will be dropped?", a: "No one can. We tell you honestly how strong your case is before you decide what to do." },
    ],
    related: ["gst-return-filing", "gst-registration", "tax-consultant-delhi"],
  },
  {
    slug: "gst-return-filing",
    name: "GST return filing",
    title: "GST return filing",
    metaTitle: "GST Return Filing: GSTR-1, GSTR-3B and Late Fees | RKSS Consultants",
    description:
      "Due dates for GSTR-1, GSTR-3B and CMP-08, late fees and interest, and help with monthly, quarterly and pending GST returns in Delhi NCR.",
    lead: "We file your monthly or quarterly GST returns, match your input tax credit, and clear returns that are pending.",
    need: "GST return filing",
    area: "Delhi, Noida and Gurugram",
    sections: [
      {
        heading: "Which returns you file",
        table: {
          head: ["Return", "Who files it", "Due"],
          rows: [
            ["GSTR-1", "Monthly filers, for sales", "11th of the next month"],
            ["GSTR-3B", "Monthly filers, for tax payment", "20th of the next month"],
            ["GSTR-1 (quarterly)", "QRMP scheme", "13th after the quarter"],
            ["GSTR-3B (quarterly)", "QRMP scheme", "24th after the quarter in Delhi"],
            ["PMT-06", "QRMP scheme, first two months of a quarter", "25th of the next month"],
            ["CMP-08", "Composition scheme", "18th after the quarter"],
            ["GSTR-9", "Yearly return, where it applies", "31 December"],
          ],
        },
        text: ["The QRMP scheme lets a business with turnover of up to ₹5 crore file quarterly and pay monthly."],
      },
      {
        heading: "What a late return costs",
        table: {
          head: ["Turnover last year", "Late fee a day", "Maximum for each return"],
          rows: [
            ["Nil return", "₹20", "₹500"],
            ["Up to ₹1.5 crore", "₹50", "₹2,000"],
            ["₹1.5 crore to ₹5 crore", "₹50", "₹5,000"],
            ["Above ₹5 crore", "₹50", "₹10,000"],
          ],
        },
        text: [
          "Interest at 18% a year is charged on tax paid late. You also cannot file the next return until the earlier one is filed.",
          "From 1 April 2027, a business with turnover of up to ₹5 crore will not pay a late fee if it files GSTR-3B by the last day of the month in which it is due.",
        ],
      },
      {
        heading: "How we work each month",
        steps: [
          { name: "Collect", detail: "You send sales and purchase bills, or give us access to your accounting software." },
          { name: "Match", detail: "We compare your purchases with GSTR-2B and list suppliers who have not filed." },
          { name: "Confirm", detail: "We send you the tax payable and credit claimed for approval before filing." },
          { name: "File", detail: "We file the returns and send you the receipts." },
        ],
      },
      {
        heading: "If returns are pending",
        text: [
          "File them soon. At present a return cannot be filed once three years have passed from its due date.",
          "From 1 April 2027 the time is shorter: 30 November after the end of the financial year, or the date the annual return is filed, whichever is earlier.",
          "We list every pending month, work out the late fee and interest, and file them in order.",
        ],
      },
    ],
    faqs: [
      { q: "I had no sales this month. Do I still need to file?", a: "Yes. A nil return is needed for every period while your registration is active. It takes very little time." },
      { q: "My supplier has not filed. Can I claim the credit?", a: "Generally not until the invoice appears in your GSTR-2B. We give you a list each month so you can follow up with the supplier." },
      { q: "Can I change a GSTR-3B after filing?", a: "No, it cannot be revised. Most mistakes are corrected in a later return, within the time allowed." },
      { q: "Should I file monthly or quarterly?", a: "Quarterly filing means fewer returns. Monthly filing may suit you better if your customers want their credit every month. We can help you choose." },
    ],
    related: ["gst-notice-reply", "gst-registration", "tds-return-filing"],
  },
  {
    slug: "tds-return-filing",
    name: "TDS return filing",
    title: "TDS return filing",
    metaTitle: "TDS Return Filing: Forms 138, 140 and 144 | RKSS Consultants",
    description:
      "TDS payment and return due dates, the new form numbers, late fees and interest, and help with TDS returns and corrections from RKSS Consultants.",
    lead: "We work out the TDS, file the quarterly returns in the new forms, and issue certificates to your staff and vendors.",
    need: "TDS return filing",
    area: "Delhi, Noida and Gurugram",
    sections: [
      {
        heading: "Returns and due dates",
        text: ["Form numbers changed from 1 April 2026 under the Income-tax Act, 2025."],
        table: {
          head: ["Form", "For", "Old form"],
          rows: [
            ["Form 138", "Salary", "24Q"],
            ["Form 140", "Other payments to residents", "26Q"],
            ["Form 144", "Payments to non-residents", "27Q"],
            ["Form 143", "Tax collected at source", "27EQ"],
          ],
        },
      },
      {
        heading: "When to pay and file",
        table: {
          head: ["Period", "Return due", "Certificate due"],
          rows: [
            ["April to June", "31 July", "15 August"],
            ["July to September", "31 October", "15 November"],
            ["October to December", "31 January", "15 February"],
            ["January to March", "31 May", "15 June"],
          ],
        },
        text: [
          "TDS is paid by the 7th of the next month. For March, it is paid by 30 April.",
          "The certificate dates are for Form 131, which vendors receive, and Form 133 for TCS. Salary certificates are issued once a year.",
        ],
      },
      {
        heading: "What a mistake costs",
        list: [
          "Late return: ₹200 a day, up to the amount of TDS in the return.",
          "TDS not deducted on time: interest at 1% a month.",
          "TDS deducted but not paid on time: interest at 1.5% a month.",
          "No valid PAN: TDS at a higher rate, often 20%.",
          "TDS not deducted or paid: part of the expense can be disallowed in your income tax calculation.",
        ],
      },
      {
        heading: "How we work",
        steps: [
          { name: "Check", detail: "We review your payments each month and tell you where TDS applies and at what rate." },
          { name: "Pay", detail: "We prepare the challan before the 7th. You approve and pay." },
          { name: "File", detail: "We check PANs and challans and file the quarterly return." },
          { name: "Issue", detail: "We download the certificates and send them to you to share." },
          { name: "Correct", detail: "If the department raises a default, we find the error and file the correction." },
        ],
      },
    ],
    faqs: [
      { q: "Do I need a TAN?", a: "Yes, if you deduct or collect tax. A few cases do not need one, such as an individual buying property or paying rent. Those are reported in Form 141 with your PAN." },
      { q: "We had no TDS this quarter. Do we need to file?", a: "A return is generally not needed when no tax was deducted. We check your payments first to be sure nothing was missed." },
      { q: "Can an old return be corrected?", a: "Yes, within a time limit. Periods up to March 2026 are corrected in the old forms. For the new forms, the limit is two years from the end of the tax year in which the return was due." },
    ],
    related: ["gst-return-filing", "roc-annual-filing", "tax-consultant-delhi"],
  },
  {
    slug: "company-registration",
    name: "Company registration",
    title: "Company registration in Delhi",
    metaTitle: "Private Limited Company Registration in Delhi | RKSS Consultants",
    description:
      "Steps, documents and first-year duties for registering a private limited company in Delhi, with help from RKSS Consultants, New Delhi.",
    lead: "We register your private limited company, from name approval to the certificate, and set up the filings that follow.",
    need: "company registration",
    area: "Delhi",
    sections: [
      {
        heading: "What you need to start",
        list: [
          "At least two shareholders and two directors. The same two people can be both.",
          "At least one director who has stayed in India for 182 days or more in the financial year.",
          "A registered office address in India. It can be rented or owned.",
          "Two name options that are not close to an existing company or trademark.",
        ],
      },
      {
        heading: "Documents to keep ready",
        table: {
          head: ["For", "Documents"],
          rows: [
            ["Each director and shareholder", "PAN, Aadhaar, photo, and address proof not older than two months"],
            ["Foreign nationals", "Passport and address proof, apostilled or notarised as required"],
            ["Registered office", "Utility bill not older than two months and the owner’s no-objection letter"],
            ["Rented office", "Rent agreement as well"],
          ],
        },
      },
      {
        heading: "How registration works",
        steps: [
          { name: "Digital signatures", detail: "We arrange a Class 3 digital signature for each person who signs." },
          { name: "Name", detail: "We apply for the name in SPICe+ Part A. An approved name is valid for 20 days." },
          { name: "Application", detail: "We file SPICe+ Part B with the e-MoA and e-AoA. It also covers DIN, PAN and TAN." },
          { name: "Linked registrations", detail: "AGILE-PRO-S covers EPFO, ESIC and a bank account, and GST if you want it." },
          { name: "Certificate", detail: "The Registrar issues the certificate of incorporation with your company’s PAN and TAN." },
        ],
      },
      {
        heading: "What to do after incorporation",
        text: ["Many new companies miss these dates. We keep track of them for you."],
        table: {
          head: ["Within", "What is due"],
          rows: [
            ["30 days", "First board meeting, and appointment of the first auditor"],
            ["60 days", "Share certificates to the first shareholders"],
            ["180 days", "INC-20A, the declaration that business has commenced"],
            ["Every year", "Annual accounts, AGM, AOC-4, MGT-7A and income tax return"],
          ],
        },
      },
    ],
    faqs: [
      { q: "Is there a minimum capital?", a: "No. You can start with any amount that suits the business. The MCA filing fee is nil for authorised capital up to ₹15 lakh. Stamp duty depends on the state and the capital." },
      { q: "Can I use my home as the registered office?", a: "Yes, with a recent utility bill and the owner’s no-objection letter." },
      { q: "Should I choose a private limited company or an LLP?", a: "A private limited company suits businesses that plan to raise investment or issue ESOPs. An LLP has fewer yearly filings and suits professional firms and partnerships. Talk to us before you decide, because changing later takes time." },
      { q: "Are the incorporation rules changing?", a: "MCA published draft changes in April 2026. We had not found a final notification when this page was last reviewed, so the current SPICe+ process applies." },
    ],
    related: ["roc-annual-filing", "gst-registration", "tax-consultant-delhi"],
  },
  {
    slug: "roc-annual-filing",
    name: "ROC annual filing",
    title: "ROC annual filing for companies and LLPs",
    metaTitle: "ROC Annual Filing: AOC-4, MGT-7 and LLP Forms | RKSS Consultants",
    description:
      "Due dates for AOC-4, MGT-7, ADT-1, DPT-3, DIR-3 KYC and LLP Forms 8 and 11, what a delay costs, and help with pending years from RKSS Consultants.",
    lead: "We prepare and file your yearly MCA forms, and help you clear years that are pending.",
    need: "ROC annual filing",
    area: "Delhi, Noida and Gurugram",
    sections: [
      {
        heading: "Due this month",
        text: [
          "AOC-4, MGT-7 and MGT-7A for FY 2025–26 can be filed without additional fee until 31 January 2027. That is a Sunday, so plan to file by Friday, 29 January.",
        ],
      },
      {
        heading: "Yearly forms for companies",
        text: ["These dates assume a financial year ending on 31 March."],
        table: {
          head: ["Form", "What it is for", "Due"],
          rows: [
            ["ADT-1", "Auditor appointment", "15 days after the AGM"],
            ["AOC-4", "Financial statements", "30 days after the AGM"],
            ["MGT-7 or MGT-7A", "Annual return. MGT-7A is for small companies and OPCs", "60 days after the AGM"],
            ["DPT-3", "Deposits, loans and similar amounts", "30 June"],
            ["MSME-1", "Dues to micro and small suppliers", "30 April and 31 October"],
            ["DIR-3 KYC", "Director details", "30 June, once in three financial years"],
          ],
        },
      },
      {
        heading: "Yearly forms for LLPs",
        table: {
          head: ["Form", "What it is for", "Due"],
          rows: [
            ["Form 11", "Annual return", "30 May"],
            ["Form 8", "Statement of account and solvency", "30 October"],
          ],
        },
      },
      {
        heading: "What a delay costs",
        text: [
          "For AOC-4 and MGT-7, the additional fee is ₹100 a day for each form, counted from the original due date.",
          "If a company does not file its financial statements or annual returns for three financial years in a row, its directors can be disqualified for five years.",
        ],
      },
      {
        heading: "How we work",
        steps: [
          { name: "Review", detail: "We check your MCA record and list what is filed and what is pending." },
          { name: "Prepare", detail: "We collect the accounts, board report and shareholder details, and draft the forms." },
          { name: "Sign", detail: "Directors approve and sign with their digital signatures." },
          { name: "File", detail: "We file each form and send you the receipts." },
        ],
      },
    ],
    faqs: [
      { q: "My company did no business. Do I still need to file?", a: "Yes. A company with no transactions still has to file its accounts and annual return every year until it is closed or gets dormant status." },
      { q: "We have not filed for several years. Can it be fixed?", a: "Usually, yes. We start with the MCA record, work out the additional fee, and file year by year, oldest first." },
      { q: "Is ROC filing the same as the income tax return?", a: "No. They are separate. A company files with both the Registrar of Companies and the Income Tax Department." },
    ],
    related: ["company-registration", "tax-consultant-noida", "tax-consultant-gurugram"],
  },
  {
    slug: "tax-consultant-delhi",
    name: "Tax consultant in Delhi",
    title: "Tax consultant in Delhi",
    metaTitle: "Tax Consultant in Delhi for GST, Income Tax and ROC | RKSS Consultants",
    description:
      "Income tax, GST, company and payroll compliance for Delhi businesses, from our office at World Trade Centre, Babar Road, New Delhi.",
    lead: "Our office is at World Trade Centre on Babar Road, in central Delhi. Meet us there, or work with us by phone and WhatsApp.",
    need: "tax and compliance for my business in Delhi",
    area: "Delhi",
    sections: [
      {
        heading: "What we do for Delhi businesses",
        list: [
          "GST registration, returns, refund claims and replies to notices",
          "Income tax returns, tax planning and representation in assessments",
          "TDS and TCS payments and quarterly statements",
          "Company and LLP registration, and yearly ROC filing",
          "Accounting, payroll, PF and ESI",
          "Internal, statutory and tax audits",
        ],
      },
      {
        heading: "What is specific to Delhi",
        table: {
          head: ["Topic", "For a business in Delhi"],
          rows: [
            ["GST", "Registration is for Delhi only. A godown or office in Noida or Gurugram needs its own GSTIN."],
            ["Quarterly GSTR-3B", "Delhi is in the group due on the 24th of the month after the quarter."],
            ["Registrar of Companies", "Since 16 February 2026 Delhi has two offices. South, South West, South East, East and New Delhi districts come under one, and the other districts come under the second."],
            ["Professional tax", "Delhi does not levy it."],
          ],
        },
      },
      {
        heading: "When businesses usually call us",
        steps: [
          { name: "A notice has arrived", detail: "We read it, tell you what it means and the last date to reply, and prepare the response." },
          { name: "Returns are pending", detail: "We list what is overdue, work out the late fee and interest, and file in the right order." },
          { name: "A new business is starting", detail: "We set up the company, GST and payroll registrations together." },
          { name: "The accountant has left", detail: "We take over the books, check what was filed, and continue from there." },
        ],
      },
    ],
    faqs: [
      { q: "Where is your office?", a: "42, GF, WTC, Babar Road, New Delhi 110 001. Please call or message before you visit so the right person is available." },
      { q: "Do I need to visit to get started?", a: "No. You can send documents on WhatsApp or email. Some steps, such as GST biometrics, need you to go to a government centre in person." },
      { q: "What should I send first?", a: "Your PAN, GSTIN if you have one, and a photo of any notice. That is enough for us to tell you the next step." },
    ],
    related: ["gst-notice-reply", "gst-registration", "tds-return-filing", "company-registration", "tax-consultant-noida", "tax-consultant-gurugram"],
  },
  {
    slug: "tax-consultant-noida",
    name: "Tax consultant in Noida",
    title: "Tax consultant for Noida businesses",
    metaTitle: "Tax Consultant for Noida Businesses: GST, ROC, Income Tax | RKSS",
    description:
      "GST, income tax, ROC and payroll support for companies in Noida and Greater Noida, with the Uttar Pradesh rules that apply. From RKSS Consultants, New Delhi.",
    lead: "We work with Noida and Greater Noida businesses from our New Delhi office, by phone, WhatsApp and email.",
    need: "tax and compliance for my business in Noida",
    area: "Noida",
    sections: [
      {
        heading: "Noida follows Uttar Pradesh rules, not Delhi’s",
        text: [
          "Noida is part of the NCR, but for GST and company law it is in Uttar Pradesh. Many businesses that move from Delhi miss this.",
        ],
        table: {
          head: ["Topic", "For a business in Noida"],
          rows: [
            ["GST", "You need an Uttar Pradesh GSTIN. A Delhi GSTIN does not cover a Noida office or warehouse."],
            ["Sales to Delhi", "These are inter-state supplies, so you charge IGST and not CGST and SGST."],
            ["Registrar of Companies", "Since 16 February 2026 western Uttar Pradesh, including Gautam Buddha Nagar, has its own Registrar office in Noida. Earlier it came under Kanpur."],
            ["Professional tax", "Uttar Pradesh does not levy it."],
          ],
        },
      },
      {
        heading: "Moving from Delhi to Noida",
        steps: [
          { name: "New GSTIN", detail: "Apply for registration in Uttar Pradesh before you start billing from Noida." },
          { name: "Stock", detail: "Goods moved from your Delhi GSTIN to your Noida GSTIN are a taxable supply. They need an invoice, IGST and an e-way bill where it applies." },
          { name: "Registered office", detail: "Moving a company’s registered office to another state needs shareholder and government approval. Opening a branch does not." },
          { name: "Old registration", detail: "Keep the Delhi GSTIN if you still work there. Otherwise cancel it after the last return and stock transfer." },
        ],
      },
      {
        heading: "What we do for Noida businesses",
        list: [
          "Uttar Pradesh GST registration and returns, alongside your Delhi filings",
          "GST refund claims for exporters and software companies",
          "ROC filings for companies and LLPs",
          "Payroll, PF, ESI and TDS for growing teams",
          "Accounting and MIS reports for startups",
        ],
      },
    ],
    faqs: [
      { q: "Do you have an office in Noida?", a: "No. Our office is in central Delhi. Most work is done online, and you can visit us in Delhi when you want to meet." },
      { q: "I have a Delhi company with a small Noida office. Do I need two GST registrations?", a: "If you supply goods or services from the Noida office, yes. Each state needs its own registration. Talk to us about how the office is used before you apply." },
      { q: "Can one team handle both my Delhi and Noida GST?", a: "Yes. We file for both GSTINs and match the transfers between them each month." },
    ],
    related: ["gst-notice-reply", "gst-return-filing", "gst-registration", "tax-consultant-delhi", "tax-consultant-gurugram"],
  },
  {
    slug: "tax-consultant-gurugram",
    name: "Tax consultant in Gurugram",
    title: "Tax consultant for Gurugram businesses",
    metaTitle: "Tax Consultant for Gurugram Businesses: GST, Payroll, ROC | RKSS",
    description:
      "GST, TDS, payroll and ROC support for companies in Gurugram, with the Haryana rules that apply. From RKSS Consultants, New Delhi.",
    lead: "We work with Gurugram companies from our New Delhi office, by phone, WhatsApp and email.",
    need: "tax and compliance for my business in Gurugram",
    area: "Gurugram",
    sections: [
      {
        heading: "What is specific to Gurugram",
        text: ["Gurugram is in Haryana, so some of your filings differ from a Delhi company’s."],
        table: {
          head: ["Topic", "For a business in Gurugram"],
          rows: [
            ["GST", "You need a Haryana GSTIN. Billing a Delhi client is an inter-state supply with IGST."],
            ["Registrar of Companies", "Since 16 February 2026 Haryana comes under the Registrar at Chandigarh. Earlier it was handled from Delhi."],
            ["Labour welfare fund", "Haryana has a labour welfare fund with employee and employer contributions. Include it in payroll."],
            ["Professional tax", "Haryana does not levy it."],
          ],
        },
      },
      {
        heading: "Common needs of Gurugram companies",
        steps: [
          { name: "Foreign payments", detail: "Software, cloud and consulting bought from abroad attract GST under reverse charge. From 1 January 2027, businesses on e-invoicing also need an IRN for these self-invoices." },
          { name: "ESOPs and foreign shares", detail: "Employees of multinational companies need to report foreign shares in their returns. The FAST-DS disclosure window closes on 31 January 2027." },
          { name: "Payroll", detail: "The PF wage ceiling rose to ₹25,000 in September 2026, which can bring more employees under PF." },
          { name: "Several states", detail: "A company with offices in Gurugram, Delhi and Noida needs three GSTINs and a clear way to share common costs between them." },
        ],
      },
      {
        heading: "What we do for Gurugram businesses",
        list: [
          "Haryana GST registration, returns and replies to notices",
          "TDS on salaries, rent, contractors and foreign payments",
          "Payroll with PF, ESI and Haryana labour welfare fund",
          "Virtual CFO support, budgets and investor reports",
          "ROC filings and yearly compliance for companies and LLPs",
        ],
      },
    ],
    faqs: [
      { q: "Do you have an office in Gurugram?", a: "No. Our office is in central Delhi. Most work is done online, and you can visit us in Delhi when you want to meet." },
      { q: "My company is registered in Delhi but works from Gurugram. Is that a problem?", a: "It is allowed, but the Gurugram office needs its own Haryana GST registration if you supply from there. Your ROC filings continue in Delhi, where the registered office is." },
      { q: "Can you work with our in-house accountant?", a: "Yes. Your accountant can keep the books while we review them and handle the filings." },
    ],
    related: ["tds-return-filing", "gst-notice-reply", "gst-registration", "tax-consultant-delhi", "tax-consultant-noida"],
  },
];

export const findServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);
