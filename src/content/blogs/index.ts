import { blog as csrBlog } from "./companies-csr-policy-amendment-rules-2026";
import { blog as gstBlog } from "./gst-blocked-credits-under-section-17-5";

export interface Blog {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage: string;
  sections: { heading: string; content: string; image?: string }[];
}

/**
 * Every article, newest first. Add new articles here: the sitemap follows.
 * coverSize is the cover image's size, or null to leave it off the article.
 */
export const blogs: { article: Blog; category: string; cardImage: string; coverSize: [number, number] | null }[] = [
  {
    article: gstBlog,
    category: "GST compliance",
    cardImage: "/blogs/gst-blocked-credits.png",
    // The infographic shows the old list, so the article runs without it.
    coverSize: null,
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
