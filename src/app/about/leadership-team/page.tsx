import CTASection from "@/src/components/CTASection";
import Team from "@/src/components/about/Team";

export const metadata = {
  title: "Our Team | RKSS Consultants",
  description: "Chartered Accountants, Cost & Management Accountants, Company Secretaries and Legal Professionals at RKSS Consultants.",
};

export default function Page() {
  return (
    <>
      <Team />
      <CTASection />
    </>
  );
}
