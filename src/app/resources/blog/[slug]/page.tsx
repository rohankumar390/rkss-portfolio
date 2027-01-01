import Image from "next/image";
import { notFound } from "next/navigation";
import BlogWhatsAppPopup from "@/src/components/BlogWhatsAppPopup";
import CTASection from "@/src/components/CTASection";
import { blogs, formatDate } from "@/src/content/blogs";

interface Props {
  params: Promise<{ slug: string }>;
}

const findBlog = (slug: string) => blogs.find((b) => b.article.slug === slug);

export async function generateMetadata({ params }: Props) {
  const blog = findBlog((await params).slug);
  if (!blog) return {};
  return {
    title: blog.article.title,
    description: blog.article.description,
  };
}

export async function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.article.slug }));
}

/** "4. Name — detail" lines show the name in bold. */
function Paragraph({ text }: { text: string }) {
  const item = text.match(/^(\d+\. .+?) — (.+)$/);
  if (!item) return <p>{text}</p>;
  return (
    <p className="border-t border-line pt-3">
      <strong>{item[1]}</strong> — {item[2]}
    </p>
  );
}

export default async function BlogPost({ params }: Props) {
  const blog = findBlog((await params).slug);
  if (!blog) return notFound();
  const { article, category, coverSize } = blog;
  const [coverWidth, coverHeight] = coverSize;
  // Wide covers run above the text, tall ones sit beside it.
  const wide = coverWidth > coverHeight;

  return (
    <>
      <article>
        <header className="bg-sun">
          <div className="wrap band">
            <p className="mb-5 font-medium">
              {category}, {formatDate(article.publishedAt)}
            </p>
            <h1 className="max-w-[20em] text-[clamp(36px,4.8vw,66px)] font-bold leading-none tracking-[-0.015em] text-balance">
              {article.title}
            </h1>
          </div>
        </header>
        <div
          className={`wrap band grid items-start gap-x-16 gap-y-10 ${
            wide ? "" : "lg:grid-cols-[1.7fr_1fr]"
          }`}
        >
          <div className="prose">
            <p className="lead font-medium">{article.description}</p>
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.content
                  .split("\n")
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((line) => (
                    <Paragraph key={line} text={line} />
                  ))}
                {section.image && (
                  <Image
                    src={section.image}
                    alt={section.heading}
                    width={1200}
                    height={1500}
                    sizes="(min-width: 800px) 760px, 100vw"
                    className="mt-8 h-auto w-full"
                  />
                )}
              </section>
            ))}
          </div>
          <Image
            src={article.coverImage}
            alt={article.title}
            width={coverWidth}
            height={coverHeight}
            sizes={`(min-width: 1024px) ${wide ? 1152 : 400}px, 100vw`}
            priority
            className={`h-auto w-full ${wide ? "order-first" : "max-lg:order-first"}`}
          />
        </div>
      </article>
      <CTASection />
      <BlogWhatsAppPopup title={article.title} />
    </>
  );
}
