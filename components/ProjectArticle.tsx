import { projectDetails, type Project } from "@/lib/content";
import { CudaChart, Flow, FpgaChart, RooflineChart, fpgaRows } from "./Charts";
import { Chips, MetricTiles, Section } from "./Portfolio";

const kind = {
  software: "Software product",
  gpu: "Hardware engineering",
  leadership: "Technical leadership",
  additional: "Project detail",
  archive: "Archive",
};

const decisionHeadings: Record<string, string[]> = {
  sift: ["Coordinate workers", "Recover expired claims", "Limit model context"],
  continuum: ["Handle connector expiry", "Recover interrupted runs", "Keep retrieval local"],
  cruzi: ["Offer seats and request rides", "Protect driver documents", "Keep ride updates reliable"],
  decodecore: ["Compare equal amounts of data", "Estimate fixed overhead", "Give both setups the same optimization"],
  "fpga-cnn": ["Keep fixed-point arithmetic consistent", "Compare on the same FPGA", "Localize activation storage"],
  "cuda-cnn": ["Overlap copies and compute", "Measure library performance", "Separate layer and wall-clock time"],
  decisioncore: ["Change the rule structure", "Finish pending checks before reconfiguring", "Measure the cost of flexibility"],
  "growth-agent": ["Make recommendations traceable", "Keep external actions reviewable", "Label synthetic results"],
};

function BenchmarkTable() {
  return <div className="benchmark-table" tabIndex={0} role="region" aria-label="Scrollable FPGA inference benchmarks">
    <table>
      <caption>Inference latency at 100 MHz</caption>
      <thead><tr><th scope="col">Implementation</th><th scope="col">Latency</th><th scope="col">Comparison</th></tr></thead>
      <tbody>{fpgaRows.map((row, index) => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.ms} ms</td><td>{index ? "53× speedup" : "Baseline"}</td></tr>)}</tbody>
    </table>
  </div>;
}

export default function ProjectArticle({ project, full }: { project: Project; full: boolean }) {
  const { slug, title, role, problem, architecture, contributions, challenges, chart, diagram, links, stack, metrics, outcome } = project;
  const { summary, lede, context, timeline, team } = projectDetails[slug];
  const keyMetrics = slug === "fpga-cnn" ? [
    metrics![0],
    { value: `${fpgaRows[0].ms} ms`, label: "Optimized MicroBlaze inference", evidence: "Hardware résumé · 100 MHz" },
    { value: `${fpgaRows[1].ms} ms`, label: "RTL accelerator inference", evidence: "Hardware résumé · 100 MHz" },
  ] : metrics;
  const type = slug === "decodecore" ? "GPU research" : slug === "cuda-cnn" ? "GPU computing" : kind[project.group];
  const metadata = [
    { label: "Role", value: role },
    { label: "Team", value: team },
    { label: "Timeline", value: timeline },
    { label: "Context", value: context },
  ].filter((item) => item.value);

  return <article className="case-study">
    <header className="case-hero">
      <p className="mono hero-label">{full ? "Case study · " : ""}{type}</p>
      <h1>{title}</h1>
      <p className="lede">{lede ?? summary}</p>
      <dl className="meta-grid">{metadata.map(({ label, value }) => <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>)}</dl>
      {links?.length ? <div className="actions">{links.map(({ href, label }) => <a className="button" key={href} href={href}>{label} <span aria-hidden="true">↗</span></a>)}</div> : null}
    </header>

    {keyMetrics?.length ? <section className="case-results" aria-label="Key results"><MetricTiles metrics={keyMetrics} /></section> : null}
    {slug === "sift" && <figure className="project-image">
      <img src="/projects/sift/job-fit.webp" alt="Sift Jobs view showing an example job, a fit score, eligibility and skill gaps." width="1440" height="1080" loading="lazy" />
      <figcaption>Job fit, evidence and gaps in a Sift validation account with synthetic data.</figcaption>
    </figure>}
    {slug === "growth-agent" && <Flow id="growthGraph" />}
    {chart === "fpga" && <FpgaChart />}
    {chart === "roofline" && <RooflineChart />}
    {chart === "cuda" && <CudaChart />}

    <div className="case-sections">
      <Section label="01 / Overview" title="The problem"><p className="lede">{problem}</p></Section>
      {contributions?.length ? <Section label="02 / My role" title="What I did"><ul className="contribution-list">{contributions.map((item) => <li key={item}>{item}</li>)}</ul></Section> : null}
      {architecture && <Section label="03 / Architecture" title="How it fits together"><p>{architecture}</p>{diagram && <Flow id={diagram} />}</Section>}
      {challenges?.length ? <Section label="04 / Engineering" title="Decisions & challenges">
        <div className={`tile-grid${full ? " decisions" : ""}`}>{challenges.map((item, index) => <article className="info-card" key={item}>
          <p className="mono">{["Decision", "Challenge", "Trade-off"][index]}</p>
          {decisionHeadings[slug]?.[index] && <h3>{decisionHeadings[slug][index]}</h3>}
          <p>{item}</p>
        </article>)}</div>
      </Section> : null}
      {stack.length > 0 && <Section label="05 / Stack" title="Technology"><Chips items={stack} /></Section>}
      {full && slug === "fpga-cnn" && <Section label="06 / Results" title="Benchmarks & outcomes">
        <BenchmarkTable /><p>The INT8 model achieved 88.43% classification accuracy and 99.54% prediction agreement with the floating-point reference. The hardware résumé reports bit-exact output validation across 216 test images.</p>
      </Section>}
      {full && slug === "decodecore" && <Section label="06 / Results" title="What the results mean">
        <p>For the workloads I studied, improving how the GPU reads the cache was the stronger starting point. The benchmarks showed that the A40 captured most of the savings from reading less data, and the cost model put DDR offload behind an equally optimized GPU.</p>
        <ul className="contribution-list">
          <li><strong>Long prompts put more pressure on memory.</strong> The 8B model showed that larger batches reuse weights and get more work out of each byte read. Longer prompts pull in more cache data, making bandwidth more important.</li>
          <li><strong>Scattered reads still delivered most of the expected savings.</strong> FlashInfer achieved 86–99% of the ideal latency savings from reading fewer cache bytes, down to 128-byte chunks. In the reported comparison, scattered reads added at most 8% latency versus adjacent reads.</li>
          <li><strong>The extra hardware needed a stronger cost advantage.</strong> In the separate 70B serving model, adding a DDR attention appliance cost about 2.5× as much per token as GPU-only serving once both used the same cache optimization. That result depends on the model’s bandwidth, pricing, and latency assumptions.</li>
        </ul>
      </Section>}
      {full && slug !== "fpga-cnn" && slug !== "decodecore" && metrics?.length ? <Section label="06 / Results" title={slug === "decisioncore" ? "Why two cycles matter" : outcome ? "Product outcome" : "Benchmarks & outcomes"}>
        {outcome && <p>{outcome}</p>}
        <ul className="contribution-list">{metrics.map(({ value, label, evidence }) => <li key={label}><strong>{value}</strong> · {label}. <span className="evidence">{evidence}</span></li>)}</ul>
      </Section> : null}
      {slug === "continuum" && <Section label="06 / Results" title="Verified workflows">
        <ul className="contribution-list">
          <li>Connected sources can be searched with citations tied to their original records, file sections, or PDF pages.</li>
          <li>Supported writes use an exact-change review, followed by read-back verification and a receipt in Activity.</li>
        </ul>
      </Section>}
      {team && <Section label="07 / Team" title="Who built it">
        {slug === "fpga-cnn"
          ? <p>Two-person team for ECE 385. I worked on the RTL inference path, memory organization and baseline comparison.</p>
          : <ul className="contribution-list"><li>Rohan Kohli · Project manager and contributing engineer</li><li>Five engineers · Shared ownership of agent, tool and product features</li></ul>}
      </Section>}
    </div>
  </article>;
}
