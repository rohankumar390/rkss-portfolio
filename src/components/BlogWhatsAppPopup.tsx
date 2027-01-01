"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { whatsappLink } from "@/src/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

const STORAGE_KEY = "rkss-whatsapp-popup";
const QUIET_PERIOD = 7 * 24 * 60 * 60 * 1000; // 7 days
const READ_SHARE = 0.3;

function seenRecently() {
  try {
    return Date.now() - Number(localStorage.getItem(STORAGE_KEY)) < QUIET_PERIOD;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Storage is blocked: the popup may show again on the next article.
  }
}

/**
 * Shows once the reader is 30% through the article, or comes back after
 * switching tabs, and then stays away for 7 days.
 */
export default function BlogWhatsAppPopup({ title }: { title: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (seenRecently()) return;
    const controller = new AbortController();
    const { signal } = controller;

    const finish = (show: boolean) => {
      controller.abort();
      // Another tab may have shown it since this page loaded.
      if (seenRecently()) return;
      markSeen();
      if (show) setOpen(true);
    };

    const onScroll = () => {
      const article = document.querySelector("article");
      if (!article) return;
      const { top, height } = article.getBoundingClientRect();
      if (-top / Math.max(height - window.innerHeight, 1) >= READ_SHARE) finish(true);
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") finish(true);
    };
    // Someone who has just opened WhatsApp does not need the popup on return.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="https://wa.me/"]')) finish(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true, signal });
    document.addEventListener("visibilitychange", onVisibility, { signal });
    document.addEventListener("click", onClick, { signal });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="whatsapp-popup-title"
      className="fixed inset-x-4 bottom-4 z-[60] border-2 border-navy bg-white p-6 shadow-2xl sm:left-auto sm:w-[400px] print:hidden"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute right-1 top-1 flex h-12 w-12 items-center justify-center"
      >
        <X size={24} aria-hidden />
      </button>
      <h2 id="whatsapp-popup-title" className="mb-2 pr-10 text-[26px] font-bold leading-tight">
        Have a question about this?
      </h2>
      <p className="mb-5 text-[19px] leading-snug">Message our team on WhatsApp.</p>
      <a
        href={whatsappLink(`Hi RKSS Consultants. I was reading “${title}” and have a question.`)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setOpen(false)}
        className="btn btn-solid w-full gap-2.5"
      >
        <WhatsAppIcon className="h-6 w-6" />
        Chat on WhatsApp
      </a>
    </div>
  );
}
