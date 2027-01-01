import Link from "next/link";
import { PHONE, PHONE_HREF, whatsappLink } from "@/src/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CTASection() {
  return (
    <section className="bg-sun">
      <div className="wrap band flex flex-wrap items-center justify-between gap-8">
        <div className="min-w-0 flex-[1_1_480px]">
          <h2 className="mb-3.5 text-[clamp(36px,4.6vw,64px)] font-bold leading-none tracking-[-0.015em] text-balance">
            Tell us what’s due. We’ll take it from there.
          </h2>
          <p className="text-xl">
            Call{" "}
            <a href={PHONE_HREF} className="font-semibold underline underline-offset-4">
              {PHONE}
            </a>
            , or send us a message on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-solid">
            Schedule a call
          </Link>
          <a
            href={whatsappLink("Hi RKSS Consultants. I need help with something that’s due.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line gap-2.5"
          >
            <WhatsAppIcon className="h-6 w-6" />
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
