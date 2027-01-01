"use client";

import Link from "next/link";
import { useState } from "react";

export interface ArticleCard {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  minutes: number;
}

const colors: Record<string, string> = {
  GST: "bg-mist",
  "Income tax": "bg-sun",
  "Company law": "bg-cobalt text-white",
  Payroll: "bg-navy text-white",
};

export default function ArticleList({ articles }: { articles: ArticleCard[] }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...new Set(articles.map((a) => a.category))];
  const shown = articles.filter((a) => filter === "All" || a.category === filter);

  return (
    <section className="wrap band" aria-label="Articles">
      <div role="group" aria-label="Topic" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={f === filter}
            className="min-h-12 bg-mist px-5 font-semibold aria-pressed:bg-navy aria-pressed:text-white"
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((a, i) => {
          // The newest article leads the full list.
          const lead = i === 0 && filter === "All";
          return (
            <li key={a.slug} className={lead ? "md:col-span-2" : ""}>
              <Link
                href={`/resources/blog/${a.slug}`}
                className={`group flex h-full flex-col gap-4 p-[clamp(24px,2.6vw,36px)] ${colors[a.category] ?? "bg-mist"}`}
              >
                <span className="text-[17px] font-medium">{a.category}</span>
                <h2
                  className={`font-bold leading-[1.1] text-balance group-hover:underline ${
                    lead ? "text-[clamp(30px,3.6vw,50px)]" : "text-[clamp(25px,2.1vw,29px)]"
                  }`}
                >
                  {a.title}
                </h2>
                <p className={`leading-snug ${lead ? "max-w-[32em] text-[21px]" : "text-[18px]"}`}>
                  {a.description}
                </p>
                <span className="mt-auto pt-3 text-[17px]">
                  {a.date}, {a.minutes} min read
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
