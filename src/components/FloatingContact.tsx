"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { PHONE_HREF, whatsappLink } from "@/src/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

function messageFor(pathname: string) {
  if (pathname.startsWith("/resources/tax-calendar"))
    return "Hi RKSS Consultants. I was looking at your tax calendar and need help with a filing.";
  if (pathname.startsWith("/resources/blog/"))
    return "Hi RKSS Consultants. I was reading an article on your website and have a question.";
  if (pathname.startsWith("/services"))
    return "Hi RKSS Consultants. I’d like to know more about your services.";
  return "Hi RKSS Consultants. I have a question.";
}

/** WhatsApp button on every page, with a call button above it on phones. */
export default function FloatingContact() {
  const pathname = usePathname();
  // The contact page already has the form and the phone number.
  if (pathname === "/contact") return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      <a
        href={PHONE_HREF}
        aria-label="Call us"
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-navy text-white shadow-lg md:hidden"
      >
        <Phone size={24} aria-hidden />
      </a>
      <a
        href={whatsappLink(messageFor(pathname))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 min-w-14 items-center justify-center gap-2.5 rounded-full border-2 border-white bg-[#25d366] text-navy shadow-lg hover:bg-[#1fc15c] md:px-5"
      >
        <WhatsAppIcon />
        <span className="text-lg font-semibold max-md:hidden">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
