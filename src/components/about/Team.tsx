import Tile from "../Tile";

const professions = [
  { name: "Chartered Accountants", yellow: true },
  { name: "Company Secretaries", yellow: false },
  { name: "Cost & Management Accountants", yellow: false },
  { name: "Legal Professionals", yellow: true },
];

export default function Team() {
  return (
    <section className="bg-mist">
      <div className="wrap band grid items-center gap-x-[72px] gap-y-12 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <h1 className="title-1">Four professions, one firm</h1>
          <p className="lead max-w-[32em]">
            Our team brings together the people a business usually has to find separately, so
            tax, accounts and company law are looked at side by side.
          </p>
        </div>
        <ul className="grid w-full max-w-[580px] grid-cols-2 bg-white">
          {professions.map(({ name, yellow }) => (
            <li key={name} className="relative aspect-square">
              <Tile className={yellow ? "text-sun" : "text-cobalt"} />
              <span
                className={`absolute inset-[16%] flex items-center justify-center text-center text-[clamp(17px,2vw,27px)] font-semibold leading-[1.1] ${
                  yellow ? "text-navy" : "text-white"
                }`}
              >
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
