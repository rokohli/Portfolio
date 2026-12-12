import { useRouter } from "next/router";
import Layout from "@/components/Layout";
import { ProjectCard } from "@/components/Portfolio";
import { archivedProjects, listedProjects } from "@/lib/content";

const tabs = [
  { id: "all", label: "All" },
  { id: "sw", label: "Software & AI Infra" },
  { id: "hw", label: "GPU & Hardware" },
  { id: "lead", label: "Leadership & Other" },
  { id: "archive", label: "Archive" },
] as const;

const groups = {
  all: listedProjects,
  sw: listedProjects.filter(({ group }) => group === "software"),
  hw: listedProjects.filter(({ group }) => group === "gpu"),
  lead: listedProjects.filter(({ group }) => group === "leadership" || group === "additional"),
  archive: [],
};
type Category = keyof typeof groups;

export default function ProjectsPage() {
  const router = useRouter();
  const selection = tabs.find((tab) => tab.id === router.query.category)?.id ?? "all";

  function select(category: Category) {
    if (category === selection) return;
    const query = { ...router.query };
    if (category === "all") delete query.category;
    else query.category = category;
    void router.replace({ pathname: "/projects/", query }, undefined, { shallow: true, scroll: false });
  }

  const items = groups[selection];
  const showArchive = selection === "all" || selection === "archive";
  return <Layout title="Projects — Rohan Kohli" description="Backend software, AI infrastructure, GPU computing, digital design and engineering leadership projects by Rohan Kohli." path="/projects/">
    <section className="page-intro">
      <p className="mono">Index</p>
      <h1>Projects</h1>
      <p className="lede">Systems work across backend software, AI infrastructure, GPU computing and hardware accelerators. Projects with a full case study are marked.</p>
    </section>
    <div className="filter-tabs" role="group" aria-label="Filter projects">
      {tabs.map(({ id, label }) => <button className="filter-tab" type="button" key={id} aria-pressed={selection === id} onClick={() => void select(id)}>
        {label} <span>{id === "archive" ? archivedProjects.length : groups[id].length}</span>
      </button>)}
    </div>
    <p className="mono result-count" aria-live="polite">
      {selection === "archive" ? `${archivedProjects.length} archived projects`
        : `${items.length} ${items.length === 1 ? "project" : "projects"}${showArchive ? ` · ${archivedProjects.length} archived` : ""}`}
    </p>
    {items.length > 0 && <section aria-labelledby="matching-projects">
      <h2 id="matching-projects" className="visually-hidden">Matching projects</h2>
      <div className="project-grid project-list">{items.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>}
    {showArchive && <section className="archive-list" aria-labelledby="archive">
      <header><h2 id="archive">Archive</h2><p>Earlier coursework and introductory builds.</p></header>
      <ul>{archivedProjects.map((item) => <li key={item.slug} id={item.slug}>
        <h3>{item.title}</h3><p>{item.problem}</p><span className="stack-line">{item.stack.join(" · ")}</span>
      </li>)}</ul>
    </section>}
  </Layout>;
}
