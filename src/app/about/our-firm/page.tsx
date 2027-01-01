import CTASection from "@/src/components/CTASection";
import Firm from "@/src/components/about/Firm";

export const metadata = {
  title: "Our Firm | RKSS Consultants",
  description: "RKSS Consultants is an advisory firm for corporate finance, auditing, taxation, restructuring and management consultancy.",
};

export default function Page() {
  return (
    <>
      <Firm heading="h1" />
      <CTASection />
    </>
  );
}
