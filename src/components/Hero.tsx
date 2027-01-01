import Link from "next/link";
import { getCalendarStart } from "@/src/content/tax-calendar";
import DueCalendar from "./DueCalendar";

export default function Hero() {
  const { month, today } = getCalendarStart();

  return (
    <section className="bg-sun">
      <div className="wrap grid items-center gap-x-[clamp(40px,5vw,72px)] gap-y-12 py-[clamp(40px,5vw,72px)] lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-7">
          <h1 className="text-[clamp(44px,5.4vw,76px)] font-bold leading-[0.98] tracking-[-0.02em] text-balance">
            Tax, audit and compliance, filed on time.
          </h1>
          <p className="lead max-w-[30em]">
            RKSS Consultants handles income tax, GST, ROC filings, payroll and audit for
            businesses across India, from our office in New Delhi.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-solid">
              Schedule a call
            </Link>
            <Link href="/services" className="btn btn-line">
              See our services
            </Link>
          </div>
        </div>
        <div className="w-full min-w-0 max-w-[620px]">
          <DueCalendar key={month.id} month={month} today={today} />
        </div>
      </div>
    </section>
  );
}
