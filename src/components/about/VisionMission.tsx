const missions = [
  "Deliver reliable, timely and ethical advisory services.",
  "Simplify statutory and financial complexity, so organisations can focus on growth.",
  "Integrate technology and expertise for smarter, data-backed decisions.",
  "Create measurable impact for clients and the communities we serve.",
  "Nurture long-term relationships built on trust, transparency and performance.",
];

/** `heading` is "h1" when the section is a page of its own. */
export default function VisionMission({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <>
      <section className="bg-cobalt text-white">
        <div className="wrap band">
          <Heading className="mb-5 text-[26px] font-semibold text-sun">Our vision</Heading>
          <p className="text-[clamp(32px,4.2vw,58px)] font-semibold leading-[1.1] tracking-[-0.01em] text-balance">
            To be India’s most trusted and technology-driven consultancy, keeping businesses
            compliant, financially efficient and future-ready.
          </p>
        </div>
      </section>
      <section className="wrap band grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2.2fr]">
        <h2 className="title-2">Our mission</h2>
        <ul>
          {missions.map((mission) => (
            <li
              key={mission}
              className="border-t border-line py-5 text-[clamp(21px,1.9vw,26px)] font-medium leading-[1.3]"
            >
              {mission}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
