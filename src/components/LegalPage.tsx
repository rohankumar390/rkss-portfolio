import { ReactNode } from "react";
import PageHeader from "./PageHeader";

interface Props {
  title: string;
  updated: string;
  children: ReactNode;
}

export default function LegalPage({ title, updated, children }: Props) {
  return (
    <>
      <PageHeader title={title}>
        <p>Last Updated: {updated}</p>
      </PageHeader>
      <section className="wrap band">
        <div className="prose">{children}</div>
      </section>
    </>
  );
}
