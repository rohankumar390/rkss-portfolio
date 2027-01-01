export interface Blog {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  /** Used inside the article and when the article is shared. */
  coverImage?: string;
  sections: { heading: string; content: string; image?: string }[];
}
