"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarMonth, monthLabel } from "@/src/content/tax-calendar";
import { whatsappLink } from "@/src/lib/site";
import Tile from "./Tile";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface Props {
  month: CalendarMonth;
  /** Day of the month if this is the current month, otherwise null. */
  today: number | null;
}

function firstSelection({ month, today }: Props) {
  const days = month.filings.map((f) => f.day);
  if (today !== null) return days.find((d) => d >= today) ?? days[days.length - 1];
  const count = (day: number) => days.filter((d) => d === day).length;
  return days.reduce((best, d) => (count(d) > count(best) ? d : best), days[0]);
}

export default function DueCalendar({ month, today }: Props) {
  const [selected, setSelected] = useState(() => firstSelection({ month, today }));

  const [year, monthNumber] = month.id.split("-").map(Number);
  const dayCount = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const offset = (new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay() + 6) % 7;
  const label = monthLabel(month.id);
  const monthName = label.split(" ")[0];
  const namesOn = (day: number) =>
    month.filings.filter((f) => f.day === day).map((f) => f.name).join(", ");

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[26px] font-bold leading-tight">{today === null ? `${label} due dates` : `Due in ${label}`}</h2>
        <span className="text-[17px]">Pick a white date</span>
      </div>

      <div className="grid grid-cols-7">
        {WEEKDAYS.map((day) => (
          <span key={day} aria-hidden="true" className="pb-1.5 text-center text-[15px] font-medium">
            {day}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: dayCount }, (_, i) => {
          const day = i + 1;
          const due = namesOn(day);
          const isSelected = day === selected;
          return (
            <div key={day} className="group relative aspect-square">
              <Tile
                className={
                  !due
                    ? "text-cobalt"
                    : isSelected
                      ? "text-navy"
                      : "text-white transition-colors group-hover:text-mist"
                }
              />
              {due ? (
                <button
                  type="button"
                  onClick={() => setSelected(day)}
                  aria-pressed={isSelected}
                  aria-label={`${day} ${monthName}: ${due}`}
                  className={`absolute inset-0 text-[clamp(19px,2.3vw,31px)] font-bold ${
                    isSelected ? "text-sun" : "text-navy"
                  }`}
                >
                  {day}
                </button>
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-[clamp(17px,1.8vw,24px)] font-medium text-white">
                  {day}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex min-h-[92px] flex-wrap items-baseline content-start gap-x-6 gap-y-1.5">
        <p aria-live="polite" className="flex flex-[1_1_300px] flex-wrap items-baseline gap-x-5">
          <strong className="text-[22px]">
            {selected} {monthName}
          </strong>
          <span className="flex-[1_1_220px] text-[19px] leading-snug">{namesOn(selected)}</span>
        </p>
        <a
          href={whatsappLink(
            `Hi RKSS Consultants. I need help with a filing due on ${selected} ${label}: ${namesOn(selected)}.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link !text-navy"
        >
          Get help with this
        </a>
        <Link href="/resources/tax-calendar" className="text-link !text-navy">
          Full tax calendar
        </Link>
      </div>
    </div>
  );
}
