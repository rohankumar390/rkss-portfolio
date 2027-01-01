import Image from "next/image";
import Link from "next/link";
import CTASection from "@/src/components/CTASection";
import PageHeader from "@/src/components/PageHeader";
import { blogs, formatDate } from "@/src/content/blogs";

export const metadata = {
  title: "Blog | RKSS Consultants",
  description:
    "Latest updates on taxation, compliance, corporate law, GST, income tax, and regulatory changes.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Rule changes, explained">
        <p>
          The latest developments in taxation, corporate compliance, GST, income tax and
          regulation.
        </p>
      </PageHeader>
      <div className="wrap band flex flex-col gap-16">
        {blogs.map(({ article, category, cardImage }, i) => (
          <article key={article.slug}>
            <Link
              href={`/resources/blog/${article.slug}`}
              className="group grid items-center gap-x-14 gap-y-6 lg:grid-cols-[1.2fr_1fr]"
            >
              <Image
                src={cardImage}
                alt=""
                width={1672}
                height={941}
                sizes="(min-width: 1024px) 620px, 100vw"
                priority={i === 0}
                className="aspect-video w-full object-cover"
              />
              <div className="flex flex-col gap-4">
                <p className="text-[17px] font-medium">
                  {category}, {formatDate(article.publishedAt)}
                </p>
                <h2 className="text-[clamp(28px,2.8vw,40px)] font-bold leading-[1.08]">
                  {article.title}
                </h2>
                <p className="text-[19px]">{article.description}</p>
                <span className="text-link group-hover:decoration-2">Read the article</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <CTASection />
    </>
  );
}
