import Link from "next/link";
import CTASection from "@/src/components/CTASection";
import PageHeader from "@/src/components/PageHeader";

export const metadata = {
  title: "Knowledge Hub | RKSS Consultants",
  description:
    "Articles and a tax calendar from RKSS Consultants’ knowledge hub.",
};

const resources = [
  {
    title: "Articles",
    desc: "Expert insights on taxation, compliance and business finance.",
    href: "/resources/blog",
    color: "bg-mist",
  },
  {
    title: "Tax calendar",
    desc: "Key due dates for income tax, GST, TDS and labour law.",
    href: "/resources/tax-calendar",
    color: "bg-cobalt text-white",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader title="Knowledge hub">
        <p>Insights and compliance tools that help you stay informed and compliant.</p>
      </PageHeader>
      <section className="wrap band grid gap-6 md:grid-cols-2">
        {resources.map((r) => (
          <Link key={r.href} href={r.href} className={`group p-[clamp(24px,3vw,40px)] ${r.color}`}>
            <h2 className="title-2 mb-4 group-hover:underline">{r.title}</h2>
            <p className="lead">{r.desc}</p>
          </Link>
        ))}
      </section>
      <CTASection />
    </>
  );
}
