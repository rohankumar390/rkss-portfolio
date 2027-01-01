import CTASection from "@/src/components/CTASection";
import PageHeader from "@/src/components/PageHeader";
import { blogs, formatDate, readingMinutes } from "@/src/content/blogs";
import ArticleList from "./ArticleList";

export const metadata = {
  title: "GST, Income Tax and Company Law Articles | RKSS Consultants",
  description:
    "Plain explanations of changes in GST, income tax and company law, with due dates and what to do next.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Rule changes, explained">
        <p>What changed in GST, income tax, payroll and company law, and what you need to do about it.</p>
      </PageHeader>
      <ArticleList
        articles={blogs.map(({ article, category }) => ({
          slug: article.slug,
          title: article.title,
          description: article.description,
          category,
          date: article.updatedAt
            ? `Updated ${formatDate(article.updatedAt)}`
            : formatDate(article.publishedAt),
          minutes: readingMinutes(article),
        }))}
      />
      <CTASection />
    </>
  );
}
