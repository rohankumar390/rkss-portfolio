import { MetadataRoute } from "next";
import { blogs } from "@/src/content/blogs";
import { servicePages } from "@/src/content/service-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.rkssconsultants.com";

  const routes = [
    "",
    "/about",
    "/about/leadership-team",
    "/about/our-firm",
    "/about/WhyChooseUs",
    "/contact",
    "/legal/disclaimer",
    "/legal/privacy-policy",
    "/legal/terms-of-use",
    "/resources/blog",
    "/resources/tax-calendar",
    "/services",
    ...servicePages.map((page) => `/services/${page.slug}`),
  ];

  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const articles: MetadataRoute.Sitemap = blogs.map(({ article }) => ({
    url: `${baseUrl}/resources/blog/${article.slug}`,
    lastModified: article.updatedAt ?? article.publishedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...articles];
}
