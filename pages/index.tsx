import Link from "next/link";
import Layout from "@/components/Layout";
import { Chips, Icon, MetricTiles, ProjectCard, resumes, Section } from "@/components/Portfolio";
import { coursework, experience, featuredOrder, glance, listedProjects, projects, site, skillGroups } from "@/lib/content";

const internshipMetrics = [
  { value: "50,000+", label: "Resolved Jira tickets indexed" },
  { value: "~97%", label: "Reported reduction in resolution time" },
];
const leadership = [
  { org: "NOBE", slug: "growth-agent", summary: "Led five engineers building Growth-Agent, a workspace for clients to prioritize website improvements and track experiments. Also built a C++ trading engine with portfolio optimization.", pill: "5 engineers led" },
  { org: "Cruzi", slug: "cruzi", summary: "Founded a campus carpool app where verified college students could find rides, offer open seats, and manage bookings in one place." },
  { org: "EV Concept", slug: "ev-concept", summary: "Integrated STM32 sensors and displays, designed power-distribution subsystems, and built three KiCad PCBs." },
];
const featured = featuredOrder.map((slug) => projects.find((project) => project.slug === slug)!);

export default function Home() {
  return <Layout title="Rohan Kohli — Computer Engineering" description={site.positioning} path="/">
    <section className="hero">
      <div className="hero-copy">
        <p className="mono hero-label">Computer Engineering · UIUC ’28</p>
        <h1>I build across the stack <span aria-hidden="true">—</span> <span className="accent">from logic gates to LLMs.</span></h1>
        <p className="lede">Backend software, AI infrastructure, GPU computing and hardware–software co-design. Previously a software engineering intern at Cohesity and Striim.</p>
        <div className="actions">
          <Link className="button solid" href="/projects/">See projects</Link>
          <a className="button" href="#resume"><Icon name="download" /> Résumés</a>
          <a className="button" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
      <aside className="headshot-card" aria-label="Rohan Kohli at a glance">
        <img src="/headshot.webp" alt="Portrait of Rohan Kohli" width="720" height="720" fetchPriority="high" />
        <dl>
          <div><dt className="mono">Now</dt><dd>PM, NOBE</dd></div>
          <div><dt className="mono">Previously</dt><dd>Cohesity · Striim</dd></div>
          <div><dt className="mono">Based</dt><dd>{site.location}</dd></div>
        </dl>
      </aside>
    </section>
    <section aria-labelledby="results-title" className="home-results">
      <h2 id="results-title" className="mono">Key results</h2>
      <MetricTiles metrics={glance} />
    </section>

    <Section id="projects" label="01 / Selected work" title="Featured projects" summary="Software, AI infrastructure, GPU computing and hardware accelerators.">
      <div id="work" className="project-grid featured-grid">{featured.map((project) => <ProjectCard key={project.slug} project={project} featured />)}</div>
      <div className="all-projects"><p>{listedProjects.length} projects plus an archive of earlier coursework.</p><Link className="button small" href="/projects/">All projects <span aria-hidden="true">→</span></Link></div>
    </Section>

    <Section id="experience" label="02 / Experience" title="Where I've shipped">
      <h3 className="mono group-label">Internships</h3>
      {["Cohesity", "Striim"].map((org) => {
        const job = experience.find((item) => item.org === org)!;
        return <article className="job" key={org}>
          <div className="job-date"><p className="mono">{job.dates}</p><p>{job.where}</p></div>
          <div className="job-body">
            <h3>{job.title} · <span className="accent">{job.org}</span></h3>
            <p>{org === "Cohesity" ? "Built a retrieval-augmented diagnostic pipeline over Jira, Confluence and fix commits. Integrated hybrid Qdrant retrieval into a workflow used by a 40-person core infrastructure team." : job.bullets.join(" ")}</p>
            {org === "Cohesity" && <div className="job-metrics">{internshipMetrics.map((item) => <div key={item.value}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>}
            <Chips items={job.stack} />
          </div>
        </article>;
      })}
      <h3 className="mono group-label">Leadership &amp; ventures</h3>
      <div className="tile-grid">
        {leadership.map(({ org, slug, summary, pill }) => {
          const job = experience.find((item) => item.org === org)!;
          return <article className="info-card" key={org}>
            <p className="mono">{job.dates}</p><h3><Link href={`/projects/${slug}/`}>{job.title} · {org}</Link></h3><p>{summary}</p>
            {pill && <span className="badge">{pill}</span>}
          </article>;
        })}
      </div>
    </Section>

    <Section id="about" label="03 / About" title="Software meets silicon">
      <p className="lede">I’m a Computer Engineering student at UIUC working on backend services, AI infrastructure, GPU kernels and accelerators. I’ve interned at Cohesity and Striim, founded Cruzi, and lead five engineers at NOBE. {site.seeking}</p>
      <div className="tile-grid wide-tiles">
        <article className="info-card" id="education"><p className="mono">Education · Expected May 2028</p><h3>B.S. Computer Engineering</h3><p>University of Illinois Urbana-Champaign</p></article>
        <div className="info-card outlined"><h3 className="mono">Relevant coursework</h3><Chips items={coursework} label="Relevant coursework" /></div>
      </div>
    </Section>

    <Section id="skills" label="04 / Toolkit" title="Skills">
      <div className="tile-grid skills">{skillGroups.map((group) => <section key={group.title}><h3 className="mono">{group.title}</h3><Chips items={group.items} label={group.title} /></section>)}</div>
    </Section>

    <Section id="resume" label="05 / Résumé" title="Two résumés, one for each track">
      <div className="tile-grid wide-tiles">
        {resumes.map((item) => <article key={item.id} id={`resume-${item.id}`} className={`resume-card ${item.id === "software" ? "inverted" : ""}`}>
          <p className="mono">{item.id} track</p><h3>{item.title}</h3><p>{item.summary}. {item.detail}</p>
          <a href={item.href} className={`button ${item.id === "software" ? "accent-button" : "solid"}`} target="_blank" rel="noopener" download aria-label={`Download ${item.title} PDF`}><Icon name="download" /> Download PDF</a>
        </article>)}
      </div>
    </Section>

    <section id="contact" className="contact">
      <p className="mono">06 / Contact</p>
      <h2>Hiring for Summer 2027? <span className="accent">Let’s talk.</span></h2>
      <div className="actions"><a className="button accent-button" href={`mailto:${site.email}`}>Email {site.email}</a><a className="button" href={site.linkedin}>LinkedIn</a><a className="button" href={site.github}>GitHub</a></div>
      <p>{site.location}</p>
    </section>
  </Layout>;
}
