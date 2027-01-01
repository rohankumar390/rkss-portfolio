import Link from "next/link";
import { servicePages } from "@/src/content/service-pages";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF } from "@/src/lib/site";

const columns = [
  [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Tax calendar", href: "/resources/tax-calendar" },
    { label: "Articles", href: "/resources/blog" },
    { label: "Contact", href: "/contact" },
  ],
  servicePages.map((page) => ({ label: page.name, href: `/services/${page.slug}` })),
  [
    { label: "Privacy policy", href: "/legal/privacy-policy" },
    { label: "Terms of use", href: "/legal/terms-of-use" },
    { label: "Disclaimer", href: "/legal/disclaimer" },
  ],
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap flex flex-wrap justify-between gap-x-16 gap-y-8 pb-40 pt-14 md:pb-24">
        <address className="min-w-0 flex-[1_1_320px] not-italic">
          <p className="mb-3 text-[26px] font-bold">RKSS Consultants</p>
          <p>{ADDRESS.join(" ")}</p>
          <p>
            <a href={PHONE_HREF} className="inline-block py-1 hover:underline">
              {PHONE}
            </a>
          </p>
          <p>
            <a href={`mailto:${EMAIL}`} className="inline-block py-1 [overflow-wrap:anywhere] hover:underline">
              {EMAIL}
            </a>
          </p>
        </address>
        {columns.map((links) => (
          <ul key={links[0].href}>
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="flex min-h-11 items-center hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        ))}
        <p className="w-full text-base text-[#c3d4e8]">
          © {new Date().getFullYear()} RKSS Consultants. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
