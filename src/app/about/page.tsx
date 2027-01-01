import CTASection from "@/src/components/CTASection";
import Firm from "@/src/components/about/Firm";
import Team from "@/src/components/about/Team";
import VisionMission from "@/src/components/about/VisionMission";

export const metadata = {
  title: "About Us | RKSS Consultants",
  description:
    "Know more about RKSS Consultants, our leadership, and our values.",
};

export default function AboutPage() {
  return (
    <>
      <Team />
      <Firm />
      <VisionMission />
      <CTASection />
    </>
  );
}
