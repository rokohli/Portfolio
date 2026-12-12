const cudaBars = [
  { name: "Unrolled baseline", ms: 166.57 },
  { name: "Fused baseline", ms: 85.83 },
  { name: "Tensor cores", ms: 33.37 },
  { name: "Final submission", ms: 13.67 },
];

export function CudaChart() {
  const max = 180;
  return (
    <figure className="chart">
      <figcaption>
        Convolution layer-time sum at batch 10,000 on an NVIDIA A40. ECE 408 Milestone 3. Lower is faster.
      </figcaption>
      <div className="bars" role="img" aria-label="Layer time falls from 166.57 milliseconds unrolled to 13.67 milliseconds in the final submission.">
        {cudaBars.map((bar) => (
          <div key={bar.name} className="bar-row">
            <span className="bar-name">{bar.name}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${(bar.ms / max) * 100}%` }} />
            </span>
            <span className="bar-value">{bar.ms.toFixed(2)} ms</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

export const fpgaRows = [
  { name: "MicroBlaze baseline", ms: 10.93 },
  { name: "RTL accelerator", ms: 0.206 },
];

export function FpgaChart({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={`chart fpga-chart${compact ? " compact-chart" : ""}`}>
      <div className="bars" role="img" aria-label="53 times faster: 10.93 milliseconds on MicroBlaze and 0.206 milliseconds on the RTL accelerator.">
        {fpgaRows.map((bar) => (
          <div key={bar.name} className="bar-row">
            <span className="bar-name">{bar.name}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${(bar.ms / fpgaRows[0].ms) * 100}%` }} />
            </span>
            <span className="bar-value">{bar.ms} ms</span>
          </div>
        ))}
      </div>
      <figcaption>{compact ? "53× faster inference" : "53× faster inference at 100 MHz on the Spartan-7. Source: hardware résumé."}</figcaption>
    </figure>
  );
}

export function RooflineChart() {
  const start = 3.9;
  const end = 14.13;
  const mark = 8;
  const span = 16;
  return (
    <figure className="chart">
      <figcaption>
        Analytical arithmetic intensity for GQA ~8B, INT4, KV8, batches 1–4 and contexts 2K–8K. A ratio near 8 TOPS per TB/s sits inside the range. It is a compromise, not an optimum.
      </figcaption>
      <div
        className="range"
        role="img"
        aria-label="Balance range from 3.90 to 14.13 operations per byte, with 8 inside the range."
      >
        <span className="range-band" style={{ left: `${(start / span) * 100}%`, width: `${((end - start) / span) * 100}%` }} />
        <span className="range-mark" style={{ left: `${(mark / span) * 100}%` }} />
      </div>
      <div className="range-labels">
        <span>0</span>
        <span>3.90</span>
        <span>8</span>
        <span>14.13 ops/byte</span>
      </div>
    </figure>
  );
}

const flows: Record<string, { title: string; steps: string[] }> = {
  sift: {
    title: "Sift path",
    steps: ["Public postings", "Hard eligibility", "Optional rerank", "Cited tailoring", "Human approval", "Render"],
  },
  decode: {
    title: "DecodeCore research workflow",
    steps: ["Roofline model", "A40 FlashInfer runs", "Nsight counters", "Compare memory paths"],
  },
  growthGraph: {
    title: "Growth-Agent · LangGraph execution",
    steps: ["Context", "Plan", "Approval gate", "Execute", "Observe", "Evaluate", "Finish"],
  },
  growth: {
    title: "Growth-Agent · Service path",
    steps: ["Next.js and Clerk", "FastAPI", "Redis and Celery", "LangGraph", "PostgreSQL state"],
  },
  continuum: {
    title: "Continuum · Local memory and action review",
    steps: ["Scoped sources", "Local index", "Cited response", "Exact-change review", "Verified action"],
  },
  cruzi: {
    title: "Cruzi · Durable ride events",
    steps: ["Verified student", "Ride or booking API", "Oracle transaction", "Leased job", "Notification"],
  },
  cuda: {
    title: "CUDA CNN · Fused convolution path",
    steps: ["Image batch", "Tiled input", "WMMA multiply–accumulate", "Permuted output"],
  },
  decision: {
    title: "DecisionCore · Configurable risk-check pipeline",
    steps: ["E0 · Accept order inputs", "E1 · Register configured checks", "E2 · Output risk decision"],
  },
  fpga: {
    title: "Rock-paper-scissors pipeline",
    steps: ["Camera frames", "OpenCV hand segmentation", "Spartan-7 INT8 inference", "Gesture classification", "Markov next-hand prediction"],
  },
};

export function Flow({ id }: { id: string }) {
  const flow = flows[id];
  if (!flow) return null;
  return (
    <figure className="flow">
      <figcaption className="mono">{flow.title}</figcaption>
      <ol>
        {flow.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </figure>
  );
}
