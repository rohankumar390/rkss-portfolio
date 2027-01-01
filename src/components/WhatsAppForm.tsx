"use client";

import { useState } from "react";
import { services } from "@/src/content/services";
import { whatsappLink } from "@/src/lib/site";

const field =
  "min-h-[54px] w-full border-2 border-navy bg-white px-3.5 text-[19px] text-navy";

export default function WhatsAppForm() {
  const [name, setName] = useState("");
  const [need, setNeed] = useState("GST and indirect tax");

  // "Payroll and HR" -> "payroll and HR", but leave "GST" alone.
  const topic = need.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
  const intro = name.trim() ? `, this is ${name.trim()}` : "";
  const message = `Hi RKSS Consultants${intro}. I’d like to schedule a call about ${topic}.`;

  return (
    <div className="flex min-w-0 flex-col gap-6 bg-white p-[clamp(24px,3.4vw,48px)]">
      <h2 className="text-[34px] font-bold leading-[1.1]">Schedule a call on WhatsApp</h2>
      <div>
        <label htmlFor="name" className="mb-2 block font-semibold">
          Your name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="need" className="mb-2 block font-semibold">
          What do you need help with?
        </label>
        <select id="need" value={need} onChange={(e) => setNeed(e.target.value)} className={field}>
          {services.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-2 font-semibold">Your message</p>
        <p className="bg-mist p-[18px] text-[19px] [overflow-wrap:anywhere]">{message}</p>
      </div>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-solid"
      >
        Open in WhatsApp
      </a>
    </div>
  );
}
