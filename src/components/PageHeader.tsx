import { ReactNode } from "react";

export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="bg-sun">
      <div className="wrap band grid items-end gap-x-16 gap-y-7 lg:grid-cols-[2fr_1fr]">
        <h1 className="title-1">{title}</h1>
        {children && <div className="lead">{children}</div>}
      </div>
    </section>
  );
}
