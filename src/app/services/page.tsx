import Link from "next/link";
import CTASection from "@/src/components/CTASection";
import PageHeader from "@/src/components/PageHeader";
import { servicePages } from "@/src/content/service-pages";
import { serviceGroups } from "@/src/content/services";
import { whatsappLink } from "@/src/lib/site";

export const metadata = {
  title: "Services | RKSS Consultants",
  description:
    "Income tax, GST, accounting, payroll, company setup, ROC compliance, audit and virtual CFO services from RKSS Consultants, New Delhi.",
};

const bands = [
  { section: "", rule: "border-line" },
  { section: "bg-cobalt text-white", rule: "border-[#5c8cc0]" },
  { section: "", rule: "border-line" },
  { section: "bg-mist", rule: "border-[#a9bfd8]" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Eight services, one team">
        <p>
          Financial, tax and compliance work that helps businesses operate smoothly and grow
          confidently. Take one, or hand us the lot.
        </p>
      </PageHeader>
      {serviceGroups.map((group, i) => {
        const band = bands[i % bands.length];
        return (
          <section key={group.name} className={band.section}>
            <div className="wrap band grid gap-x-16 gap-y-9 lg:grid-cols-[1fr_2.6fr]">
              <h2 className="title-2">{group.name}</h2>
              <div className="grid gap-x-12 gap-y-11 md:grid-cols-2">
                {group.services.map((service) => (
                  <div key={service.name}>
                    <h3 className="mb-4 text-[29px] font-semibold leading-[1.1] text-balance">
                      {service.name}
                    </h3>
                    <ul>
                      {service.scope.map((item) => (
                        <li key={item} className={`border-t py-[13px] text-[19px] leading-snug ${band.rule}`}>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={whatsappLink(`Hi RKSS Consultants. I have a question about this service: ${service.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ask about ${service.name} on WhatsApp`}
                      className="mt-2 inline-flex min-h-11 items-center text-[19px] font-semibold underline underline-offset-4"
                    >
                      Ask about this on WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <section className="wrap band">
        <h2 className="title-2 mb-8">Guides and areas we serve</h2>
        <ul className="grid border-t-[3px] border-navy md:grid-cols-2 md:gap-x-12">
          {servicePages.map((page) => (
            <li key={page.slug} className="border-b border-line">
              <Link
                href={`/services/${page.slug}`}
                className="flex min-h-16 items-center text-[23px] font-semibold hover:text-cobalt hover:underline"
              >
                {page.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CTASection />
    </>
  );
}
