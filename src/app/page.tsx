import ArticlesPreview from "../components/ArticlesPreview";
import CTASection from "../components/CTASection";
import Hero from "../components/Hero";
import ServicesPreview from "../components/ServicesPreview";
import WhyChooseUs from "../components/WhyChooseUs";
import { EMAIL, PHONE_HREF } from "../lib/site";

// Lets Google show the firm's phone number and address in search results.
const business = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "RKSS Consultants",
  url: "https://www.rkssconsultants.com",
  logo: "https://www.rkssconsultants.com/logo.png",
  image: "https://www.rkssconsultants.com/logo.png",
  telephone: PHONE_HREF.replace("tel:", ""),
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "42, GF, WTC, Babar Rd",
    addressLocality: "New Delhi",
    postalCode: "110001",
    addressCountry: "IN",
  },
  areaServed: "IN",
};

// The hero calendar follows today's date, so rebuild the page hourly.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
      />
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <ArticlesPreview />
      <CTASection />
    </>
  );
}
