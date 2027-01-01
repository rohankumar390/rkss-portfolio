/** `heading` is "h1" when the section is a page of its own. */
export default function Firm({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section className="wrap band grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2.2fr]">
      <Heading className="title-2">Who we are</Heading>
      <div className="flex flex-col gap-6">
        <p className="text-[clamp(24px,2.4vw,33px)] font-medium leading-[1.3]">
          RKSS Consultants is a professional advisory firm specialising in corporate finance,
          auditing, taxation, business restructuring and management consultancy.
        </p>
        <p className="max-w-[38em] text-xl leading-normal">
          We believe in integrity, client-first execution and innovation. With decades of
          combined experience, our leadership brings deep domain expertise to every engagement,
          for measurable outcomes and sustainable success.
        </p>
      </div>
    </section>
  );
}
