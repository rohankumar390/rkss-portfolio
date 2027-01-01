import Link from "next/link";
import { services } from "@/src/content/services";

export default function ServicesPreview() {
  return (
    <section className="wrap band">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <h2 className="title-2">What we take off your desk</h2>
        <Link href="/services" className="text-link">
          All services in detail
        </Link>
      </div>
      <ul className="border-t-[3px] border-navy">
        {services.map((service) => (
          <li key={service.name} className="border-b border-line">
            <Link
              href="/services"
              className="grid items-baseline gap-x-10 gap-y-1.5 py-[22px] transition-colors hover:text-cobalt md:grid-cols-2"
            >
              <strong className="text-[clamp(25px,2.5vw,34px)] font-semibold leading-[1.1]">
                {service.name}
              </strong>
              <span className="text-[19px] leading-snug">{service.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
