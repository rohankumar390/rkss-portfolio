const reasons = [
  {
    title: "Transparent and ethical",
    desc: "Clear communication, honest advisory and a zero-compromise approach to documentation.",
  },
  {
    title: "End to end",
    desc: "From income tax and GST to ROC filings and payroll, one team manages it all.",
  },
  {
    title: "Cloud accounting, human judgment",
    desc: "Automation tools for accuracy, professionals for the decisions.",
  },
  {
    title: "Client first",
    desc: "Personal attention, proactive updates and on-time deliverables.",
  },
  {
    title: "Across India",
    desc: "On-site and virtual support for clients in major cities.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-cobalt text-white">
      <div className="wrap band grid gap-x-[clamp(40px,6vw,96px)] gap-y-12 lg:grid-cols-[1fr_1.2fr]">
        <h2>
          <span className="block text-[clamp(120px,17vw,248px)] font-bold leading-[0.8] tracking-[-0.05em] text-sun">
            30+
          </span>{" "}
          <span className="mt-7 block text-[clamp(30px,3vw,42px)] font-bold leading-[1.08]">
            years of expertise in tax, finance, audit and corporate compliance
          </span>
        </h2>
        <ul className="divide-y divide-[#5c8cc0]">
          {reasons.map((reason) => (
            <li key={reason.title} className="py-[26px] first:pt-0 last:pb-0">
              <h3 className="mb-1.5 text-[27px] font-semibold leading-tight">{reason.title}</h3>
              <p className="text-[19px]">{reason.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
