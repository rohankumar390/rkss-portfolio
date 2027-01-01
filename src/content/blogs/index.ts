import { blog as csrBlog } from "./companies-csr-policy-amendment-rules-2026";
import { blog as gstBlog } from "./gst-blocked-credits-under-section-17-5";

export interface Blog {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  coverImage: string;
  sections: { heading: string; content: string; image?: string }[];
}

/** Every article, newest first. Add new articles here. */
export const blogs: { article: Blog; category: string; cardImage: string; coverSize: [number, number] }[] = [
  {
    article: gstBlog,
    category: "GST compliance",
    cardImage: "/blogs/gst-blocked-credits.png",
    coverSize: [1645, 956],
  },
  {
    article: csrBlog,
    category: "Corporate compliance",
    cardImage: "/blogs/csr-rule.png",
    coverSize: [1200, 1500],
  },
];

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
