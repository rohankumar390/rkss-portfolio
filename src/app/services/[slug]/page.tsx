import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/src/components/CTASection";
import WhatsAppIcon from "@/src/components/WhatsAppIcon";
import { findServicePage, servicePages } from "@/src/content/service-pages";
import { PHONE, PHONE_HREF, whatsappLink } from "@/src/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = findServicePage((await params).slug);
  return page ? { title: page.metaTitle, description: page.description } : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const page = findServicePage((await params).slug);
  if (!page) return notFound();

  const serviceData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.name,
    description: page.description,
    areaServed: page.area,
    url: `https://www.rkssconsultants.com/services/${page.slug}`,
    provider: {
      "@type": "AccountingService",
      name: "RKSS Consultants",
      url: "https://www.rkssconsultants.com",
      telephone: PHONE_HREF.replace("tel:", ""),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData) }}
      />
      <section className="bg-sun">
        <div className="wrap band">
          <h1 className="title-1 max-w-[14em]">{page.title}</h1>
          <p className="lead mt-7 max-w-[36em]">{page.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Hi RKSS Consultants. I need help with ${page.need}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid gap-2.5"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Ask on WhatsApp
            </a>
            <a href={PHONE_HREF} className="btn btn-line">
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>

      <div className="wrap band flex flex-col gap-[clamp(48px,6vw,80px)]">
        {page.sections.map((section) => (
          <section key={section.heading} className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-[clamp(28px,3vw,40px)] font-bold leading-[1.08] text-balance">
              {section.heading}
            </h2>
            <div className="flex min-w-0 flex-col gap-5">
              {section.text?.map((text) => (
                <p key={text} className="max-w-[40em] text-[19px] leading-normal">
                  {text}
                </p>
              ))}
              {section.list && (
                <ul className="border-t border-line">
                  {section.list.map((item) => (
                    <li key={item} className="border-b border-line py-[13px] text-[19px] leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.steps && (
                <ol className="border-t border-line">
                  {section.steps.map((step) => (
                    <li
                      key={step.name}
                      className="grid gap-x-8 gap-y-1 border-b border-line py-4 md:grid-cols-[1fr_2fr]"
                    >
                      <strong className="text-[21px] font-semibold leading-tight text-cobalt">
                        {step.name}
                      </strong>
                      <span className="text-[19px] leading-snug">{step.detail}</span>
                    </li>
                  ))}
                </ol>
              )}
              {section.table && (
                <table className="data-table">
                  <thead>
                    <tr>
                      {section.table.head.map((head) => (
                        <th key={head} scope="col">{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map(([name, ...cells]) => (
                      <tr key={name}>
                        <th scope="row" className="w-[32%]">{name}</th>
                        {cells.map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        ))}
      </div>

      <section className="bg-mist">
        <div className="wrap band grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
          <h2 className="title-2">Common questions</h2>
          <dl className="flex flex-col gap-8">
            {page.faqs.map(({ q, a }) => (
              <div key={q}>
                <dt className="mb-2 text-[23px] font-semibold leading-tight">{q}</dt>
                <dd className="max-w-[40em] text-[19px] leading-normal">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav aria-label="Related services" className="wrap py-14">
        <h2 className="mb-4 text-[26px] font-bold">Related</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {page.related.map(findServicePage).map(
            (related) =>
              related && (
                <li key={related.slug}>
                  <Link
                    href={`/services/${related.slug}`}
                    className="text-link inline-flex min-h-11 items-center text-[19px]"
                  >
                    {related.name}
                  </Link>
                </li>
              ),
          )}
        </ul>
      </nav>
      <CTASection />
    </>
  );
}
