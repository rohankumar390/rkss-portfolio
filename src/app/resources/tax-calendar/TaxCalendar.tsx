"use client";

import { useState } from "react";
import {
  calendarMonths,
  Category,
  categoryLabels,
  monthLabel,
} from "@/src/content/tax-calendar";

const filters: (Category | "all")[] = ["all", "gst", "tds", "income", "labour", "company"];

export default function TaxCalendar({ initialMonth }: { initialMonth: string }) {
  const [monthId, setMonthId] = useState(initialMonth);
  const [filter, setFilter] = useState<Category | "all">("all");

  const month = calendarMonths.find((m) => m.id === monthId) ?? calendarMonths[0];
  const filings = month.filings.filter((f) => filter === "all" || f.category === filter);
  const shortMonth = monthLabel(month.id).split(" ")[0];

  return (
    <section className="wrap band" aria-label="Monthly due dates">
      <div className="mb-8 flex flex-wrap justify-between gap-x-10 gap-y-4">
        <div role="group" aria-label="Month" className="flex flex-wrap gap-2">
          {calendarMonths.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMonthId(m.id)}
              aria-pressed={m.id === month.id}
              className="min-h-12 border-2 border-navy px-[22px] text-[19px] font-semibold aria-pressed:bg-navy aria-pressed:text-white"
            >
              {monthLabel(m.id)}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Type of filing" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={f === filter}
              className="min-h-12 bg-mist px-4 font-semibold aria-pressed:bg-navy aria-pressed:text-white"
            >
              {f === "all" ? "All" : categoryLabels[f]}
            </button>
          ))}
        </div>
      </div>

      {filings.length > 0 ? (
        <>
          <table className="data-table max-md:hidden">
            <thead>
              <tr>
                <th scope="col" className="w-[14%]">Due date</th>
                <th scope="col" className="w-[27%]">Filing</th>
                <th scope="col" className="w-[15%]">Type</th>
                <th scope="col">What it covers</th>
              </tr>
            </thead>
            <tbody>
              {filings.map((f) => (
                <tr key={`${f.day}-${f.name}`}>
                  <th scope="row" className="whitespace-nowrap">{f.day} {shortMonth}</th>
                  <td className="text-xl font-semibold">{f.name}</td>
                  <td>{categoryLabels[f.category]}</td>
                  <td>{f.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="border-t-[3px] border-navy md:hidden">
            {filings.map((f) => (
              <li key={`${f.day}-${f.name}`} className="border-b border-line py-4">
                <p className="flex justify-between gap-4">
                  <strong className="text-[22px] text-cobalt">{f.day} {shortMonth}</strong>
                  <span>{categoryLabels[f.category]}</span>
                </p>
                <p className="text-xl font-semibold">{f.name}</p>
                <p>{f.details}</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-xl">No filings of this type fall due this month.</p>
      )}
    </section>
  );
}
