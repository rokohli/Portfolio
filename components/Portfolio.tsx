import { useId, type ReactNode } from "react";
import Link from "next/link";
import { caseOrder, projectDetails, site, type Metric, type Project } from "@/lib/content";
import { FpgaChart } from "./Charts";

export function Icon({ name }: { name: "moon" | "sun" | "menu" | "close" | "chevron" | "download" }) {
  const paths = {
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
    sun: "M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
    menu: "M4 7h16M4 12h16M4 17h16",
    close: "m6 6 12 12M18 6 6 18",
    chevron: "m6 9 6 6 6-6",
    download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  };
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export const resumes = [
  { id: "software", title: "Software résumé", href: site.softwareResume, summary: "Backend, AI infrastructure, full-stack", detail: "Cohesity, Striim, Cruzi, Sift and Growth-Agent." },
  { id: "hardware", title: "Hardware résumé", href: site.hardwareResume, summary: "GPU, accelerators, digital design, embedded", detail: "DecodeCore, DecisionCore, FPGA CNN and EV Concept." },
] as const;

export function Section({ id, label, title, summary, children }: { id?: string; label: string; title: string; summary?: string; children: ReactNode }) {
  return <section id={id} className="section">
    <header className="section-head"><span className="mono">{label}</span><h2>{title}</h2>{summary && <p>{summary}</p>}</header>
    <div className="section-body">{children}</div>
  </section>;
}

export function Chips({ items, label = "Technology stack" }: { items: string[]; label?: string }) {
  return <ul className="chips" aria-label={label}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function MetricTiles({ metrics }: { metrics: Metric[] }) {
  return <ul className="metric-grid">{metrics.map(({ value, label, evidence }) => <li key={label} className="metric">
    <strong>{value}</strong><span>{label}</span><span className="mono">{evidence}</span>
  </li>)}</ul>;
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { slug, title, stack, metrics } = project;
  const { context, summary } = projectDetails[slug];
  const titleId = useId();
  const full = caseOrder.includes(slug);
  const cardMetrics = metrics?.slice(0, slug === "sift" || slug === "cpp-trading-engine" ? 2 : 1);
  const category = project.group === "software" ? "Software & AI Infrastructure" : project.group === "gpu"
    ? "GPU Computing & Hardware Accelerators" : "Engineering Leadership & Additional Work";
  const shortCategory = project.group === "software" ? "Software" : project.group === "gpu" ? "GPU Computing" : "Leadership";
  return <Link href={`/projects/${slug}/`} id={slug} className="project-card" aria-labelledby={titleId}>
    <div className="card-labels">
      <span className="mono">{featured ? [shortCategory, context].filter(Boolean).join(" · ") : category}</span>
      {full && !featured && <span className="badge case-badge">Case study</span>}
    </div>
    <h3 id={titleId}>{title}{context && !featured && <span className="card-context"> · {context}</span>}</h3>
    <p>{summary}</p>
    {slug === "fpga-cnn" ? <FpgaChart compact /> : cardMetrics?.map(({ value, label }) => <p key={label} className="card-metric">{value} · {label}</p>)}
    {stack.length > 0 && <p className="stack-line">{stack.slice(0, 6).join(" · ")}</p>}
    <span className="card-cta">{full ? "Read case study" : "View details"} <span aria-hidden="true">→</span></span>
  </Link>;
}
