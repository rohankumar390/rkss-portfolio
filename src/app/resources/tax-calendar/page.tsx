import CTASection from "@/src/components/CTASection";
import PageHeader from "@/src/components/PageHeader";
import { getCalendarStart, itrDueDates, itrPeriod } from "@/src/content/tax-calendar";
import TaxCalendar from "./TaxCalendar";

export const metadata = {
  title: "Tax Calendar | RKSS Consultants",
  description:
    "Track important tax compliance dates for TDS, GST, Income Tax, and corporate filings.",
};

// The calendar opens on the current month, so rebuild the page hourly.
export const revalidate = 3600;

export default function TaxCalendarPage() {
  return (
    <>
      <PageHeader title="Tax calendar">
        <p>Key due dates for GST, TDS/TCS, income tax, labour law and company law, month by month.</p>
      </PageHeader>
      <TaxCalendar initialMonth={getCalendarStart().month.id} />
      <section className="bg-mist">
        <div className="wrap band">
          <h2 className="title-2">Income tax return deadlines</h2>
          <p className="mb-8 mt-3 text-[19px]">{itrPeriod}</p>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col" className="w-[36%] md:w-[30%]">Due date</th>
                <th scope="col">Who it applies to</th>
              </tr>
            </thead>
            <tbody>
              {itrDueDates.map((row) => (
                <tr key={row.date}>
                  <th scope="row">{row.date}</th>
                  <td>{row.particulars}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <CTASection />
    </>
  );
}
