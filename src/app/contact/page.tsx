import WhatsAppForm from "@/src/components/WhatsAppForm";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF } from "@/src/lib/site";

export const metadata = {
  title: "Contact | RKSS Consultants",
  description:
    "Call, email or WhatsApp RKSS Consultants in New Delhi about tax, compliance or setting up your business.",
};

const value =
  "text-[clamp(22px,2.1vw,28px)] font-semibold leading-tight [overflow-wrap:anywhere]";

export default function ContactPage() {
  return (
    <section className="bg-sun">
      <div className="wrap band grid gap-x-20 gap-y-14 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-8">
          <h1 className="title-1">Talk to us</h1>
          <p className="lead max-w-[28em]">
            Have a question about tax, compliance or setting up your business? Our team will
            guide you with clarity.
          </p>
          <dl className="flex flex-col gap-8">
            <div>
              <dt className="mb-1">Phone</dt>
              <dd className={value}>
                <a href={PHONE_HREF} className="hover:underline">
                  {PHONE}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mb-1">Email</dt>
              <dd className={value}>
                <a href={`mailto:${EMAIL}`} className="hover:underline">
                  {EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mb-1">Office</dt>
              <dd className={value}>
                {ADDRESS[0]}
                <br />
                {ADDRESS[1]}
              </dd>
            </div>
          </dl>
        </div>
        <WhatsAppForm />
      </div>
    </section>
  );
}
