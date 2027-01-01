import LegalPage from "@/src/components/LegalPage";

export const metadata = {
  title: "Terms of Use | RKSS Consultants",
  description:
    "Read the Terms of Use for accessing the RKSS Consultants website, services, and resources.",
};

export default function TermsOfUse() {
  return (
    <LegalPage title="Terms of Use" updated="11/16/2025">
      <p>
        These Terms of Use (“Terms”) govern your access and use of the website,
        tools, content, and services provided by RKSS Consultants. By using our
        website, you agree to comply with these Terms.
      </p>
      <h2>1. General Information</h2>
      <p>
        RKSS provides professional services in taxation, accounting, audit
        support, regulatory filings, compliance management, corporate advisory,
        and financial consultancy. Website content is intended for general
        awareness only and is not a substitute for professional advice.
      </p>
      <h2>2. No Professional Relationship</h2>
      <p>
        Accessing or browsing this website does not establish a client–advisor
        relationship. A professional relationship is created only when:
      </p>
      <ul>
        <li>1. RKSS accepts your engagement request, and</li>
        <li>
          2. A written agreement defining scope, timelines, responsibilities,
          and fees is executed.
        </li>
      </ul>
      <h2>3. Website Content & Accuracy</h2>
      <p>
        While we endeavour to keep content updated, financial, tax, and legal
        regulations change frequently. RKSS makes no representation or warranty
        regarding:
      </p>
      <ul>
        {[
          "Accuracy or completeness",
          "Applicability to your situation",
          "Errors, omissions, outdated content",
        ].map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <h2>4. Use of Website</h2>
      <p>You agree not to:</p>
      <ul>
        {[
          "Disrupt website security or functionality",
          "Attempt unauthorized access",
          "Modify, copy, extract, or use content without permission",
          "Use the website for unlawful activity",
          "Introduce malware, bots, or harmful code",
        ].map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <p>RKSS may suspend or block access without notice for misuse.</p>
      <h2>5. Intellectual Property</h2>
      <p>
        All content including text, graphics, layout, logo, and resources is the
        exclusive property of RKSS Consultants. No content may be copied,
        modified, or redistributed without written permission.
      </p>
      <h2>6. Third-Party Links</h2>
      <p>
        Our website may include links to third-party websites. RKSS is not
        responsible for:
      </p>
      <ul>
        {[
          "Accuracy of third-party content",
          "Privacy practices",
          "Security issues or data loss",
        ].map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <h2>7. Privacy & Data Usage</h2>
      <p>
        Information submitted through forms or emails will be used only as per
        our Privacy Policy.
      </p>
      <h2>8. Engagement Terms</h2>
      <h3>8.1 Client Responsibilities</h3>
      <ul>
        {[
          "Provide complete & accurate information",
          "Respond promptly to queries",
          "Review drafts and filings",
          "Inform RKSS of business or ownership changes",
        ].map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <h3>8.2 Scope of Work</h3>
      <p>
        Services will be defined in the engagement letter with clear
        deliverables, timelines, and fees.
      </p>
      <h3>8.3 Fees & Payment Terms</h3>
      <ul>
        {[
          "Fees must be paid as agreed",
          "Delays may suspend services",
          "Government fees excluded unless stated",
        ].map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <h3>8.4 Reliance on Client Information</h3>
      <p>
        Work is prepared based on client-provided data. RKSS is not responsible
        for consequences of incorrect inputs.
      </p>
      <h3>8.5 Confidentiality</h3>
      <p>
        RKSS maintains strict confidentiality unless disclosure is required by
        law.
      </p>
      <h3>8.6 Termination</h3>
      <p>
        Either party may terminate in writing. Fees for completed work remain
        payable.
      </p>
      <h2>9. Limitation of Liability</h2>
      <p>
        RKSS is not liable for loss of data, revenue, opportunities, indirect
        damages, or consequences arising from website use.
      </p>
      <h2>10. Indemnity</h2>
      <p>
        You agree to indemnify RKSS and its team from claims arising from misuse
        or breach of these Terms.
      </p>
      <h2>11. Amendments</h2>
      <p>
        RKSS may update these Terms at any time. Continued use indicates
        acceptance.
      </p>
      <h2>12. Governing Law & Jurisdiction</h2>
      <p>
        These Terms are governed by Indian law. All disputes fall under New
        Delhi jurisdiction.
      </p>
      <h2>Contact Information</h2>
      <p>
        <strong>RKSS Consultants</strong>
      </p>
      <p>42, GF, WTC, Babar Rd, New Delhi – 110001</p>
      <p>Email: rkssconsultantsindia@gmail.com</p>
      <p>Phone: (+91) 9289860204</p>
    </LegalPage>
  );
}
