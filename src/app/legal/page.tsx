import Link from "next/link";
import PageHeader from "@/src/components/PageHeader";

export const metadata = {
  title: "Legal | RKSS Consultants",
  description: "Privacy policy, terms of use and disclaimer of RKSS Consultants.",
};

const pages = [
  { label: "Privacy policy", href: "/legal/privacy-policy" },
  { label: "Terms of use", href: "/legal/terms-of-use" },
  { label: "Disclaimer", href: "/legal/disclaimer" },
];

export default function LegalIndexPage() {
  return (
    <>
      <PageHeader title="Legal" />
      <ul className="wrap band">
        {pages.map(({ label, href }) => (
          <li key={href} className="border-b border-line">
            <Link href={href} className="block py-6 text-[clamp(25px,2.5vw,34px)] font-semibold hover:text-cobalt">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
