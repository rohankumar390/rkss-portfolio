import { blog as aoc4Blog } from "./aoc-4-mgt-7-due-date-31-january-2027";
import { blog as cgstActBlog } from "./cgst-amendment-act-2026-small-business";
import { blog as csrBlog } from "./companies-csr-policy-amendment-rules-2026";
import { blog as eInvoiceBlog } from "./e-invoice-reverse-charge-january-2027";
import { blog as fastDsBlog } from "./fast-ds-2026-foreign-assets-disclosure";
import { blog as gstBlog } from "./gst-blocked-credits-under-section-17-5";
import type { Blog } from "./types";

export type BlogCategory = "GST" | "Income tax" | "Company law";

export interface BlogEntry {
  article: Blog;
  category: BlogCategory;
  /** Size of article.coverImage. Leave out to run the article without it. */
  coverSize?: [number, number];
  /** Service page to point readers to at the end of the article. */
  related?: { label: string; href: string };
}

/** Every article, newest first. Add new articles here: the sitemap follows. */
export const blogs: BlogEntry[] = [
  { article: fastDsBlog, category: "Income tax" },
  {
    article: aoc4Blog,
    category: "Company law",
    related: { label: "ROC annual filing", href: "/services/roc-annual-filing" },
  },
  { article: cgstActBlog, category: "GST" },
  { article: eInvoiceBlog, category: "GST" },
  { article: gstBlog, category: "GST" },
  {
    article: csrBlog,
    category: "Company law",
    coverSize: [1200, 1500],
  },
];

export function readingMinutes({ sections }: Blog) {
  const words = sections.map((s) => s.content).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
