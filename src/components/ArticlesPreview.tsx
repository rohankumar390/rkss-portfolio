import Link from "next/link";
import { blogs, formatDate } from "@/src/content/blogs";

export default function ArticlesPreview() {
  return (
    <section className="wrap band">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <h2 className="title-2">Rule changes, explained</h2>
        <Link href="/resources/blog" className="text-link">
          All articles
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {blogs.slice(0, 2).map(({ article, category }, i) => (
          <Link
            key={article.slug}
            href={`/resources/blog/${article.slug}`}
            className={`group flex flex-col gap-[18px] p-[clamp(24px,3vw,40px)] ${
              i === 0 ? "bg-sun" : "bg-mist"
            }`}
          >
            <span className="text-[17px] font-medium">
              {category}, {formatDate(article.publishedAt)}
            </span>
            <h3
              className={`font-bold leading-[1.08] ${
                i === 0 ? "text-[clamp(28px,3vw,42px)]" : "text-[clamp(26px,2.4vw,34px)]"
              }`}
            >
              {article.title}
            </h3>
            <span className="max-w-[34em] text-[19px]">{article.description}</span>
            <span className="mt-auto text-[19px] font-semibold underline underline-offset-4 group-hover:decoration-2">
              Read the article
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
