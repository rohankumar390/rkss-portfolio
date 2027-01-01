import ArticlesPreview from "../components/ArticlesPreview";
import CTASection from "../components/CTASection";
import Hero from "../components/Hero";
import ServicesPreview from "../components/ServicesPreview";
import WhyChooseUs from "../components/WhyChooseUs";

// The hero calendar follows today's date, so rebuild the page hourly.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <ArticlesPreview />
      <CTASection />
    </>
  );
}
