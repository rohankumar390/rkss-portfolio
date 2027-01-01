import CTASection from "@/src/components/CTASection";
import VisionMission from "@/src/components/about/VisionMission";

export const metadata = {
  title: "Vision & Mission | RKSS Consultants",
  description: "The vision and mission that guide RKSS Consultants.",
};

export default function Page() {
  return (
    <>
      <VisionMission heading="h1" />
      <CTASection />
    </>
  );
}
