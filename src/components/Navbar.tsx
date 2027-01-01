"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Tax calendar", href: "/resources/tax-calendar" },
  { label: "Articles", href: "/resources/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-3.5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-h-12 items-center gap-3 text-2xl font-bold leading-none"
        >
          <Image src="/logo.png" alt="" width={42} height={42} priority />
          RKSS Consultants
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
        >
          {open ? <X size={28} aria-hidden /> : <Menu size={28} aria-hidden />}
        </button>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} w-full flex-col pt-2 lg:flex lg:w-auto lg:flex-row lg:gap-[34px] lg:pt-0`}
        >
          {NAV_LINKS.map(({ label, href }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 items-center border-t border-line text-xl decoration-2 underline-offset-[6px] hover:underline lg:border-0 lg:text-lg ${
                  active ? "font-bold text-cobalt underline" : "font-medium"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
