export const site = {
  name: "Rohan Kohli",
  role: "Computer Engineering, University of Illinois Urbana-Champaign",
  positioning:
    "UIUC Computer Engineering student building backend software, AI infrastructure, GPU computing systems, and hardware accelerators.",
  seeking: "Seeking Summer 2027 software and hardware engineering internships.",
  email: "kohli10@illinois.edu",
  phone: "(650) 484-9316",
  location: "San Francisco Bay Area · UIUC in Champaign, IL",
  github: "https://github.com/rokohli",
  linkedin: "https://www.linkedin.com/in/rohan-kohli-7b627a327",
  softwareResume: "/resume/software.pdf",
  hardwareResume: "/resume/hardware.pdf",
  url: "https://rohan-portfolio-nextjs.vercel.app",
};

export type Metric = {
  value: string;
  label: string;
  evidence: string;
};

export type Project = {
  slug: string;
  title: string;
  group: "software" | "gpu" | "leadership" | "additional" | "archive";
  role: string;
  problem: string;
  architecture?: string;
  contributions?: string[];
  challenges?: string[];
  metrics?: Metric[];
  outcome?: string;
  stack: string[];
  links?: { href: string; label: string }[];
  chart?: "cuda" | "fpga" | "roofline";
  diagram?: "sift" | "growth" | "decision" | "fpga" | "decode" | "continuum" | "cruzi" | "cuda";
};

export const glance: Metric[] = [
  { value: "50,000+", label: "Resolved Jira tickets indexed for RAG", evidence: "Cohesity · résumé" },
  { value: "~97%", label: "Reduction in support time-to-resolution", evidence: "Cohesity · résumé" },
  { value: "53×", label: "FPGA CNN inference speedup, 10.93 → 0.206 ms", evidence: "ECE 385 · MicroBlaze baseline" },
  { value: "1,000+", label: "Simulated concurrent users on ride and booking flows", evidence: "Cruzi · Artillery load test" },
  { value: "540", label: "GPU benchmarking runs on an NVIDIA A40", evidence: "DecodeCore · résumé" },
  { value: "5", label: "Engineers led as project manager", evidence: "Growth-Agent · NOBE" },
];

export const projects: Project[] = [
  {
    slug: "sift",
    title: "Sift",
    group: "software",
    role: "Solo builder · AI-powered job application platform",
    problem:
      "A job search can mean reviewing hundreds of listings, checking eligibility, and tailoring a résumé for each promising role. I built Sift to automate that repetitive work while grounding every suggested edit in evidence the applicant has reviewed.",
    architecture:
      "Next.js and a Python FastAPI service sit on PostgreSQL. A worker imports a public GitHub internship list and enriches Greenhouse, Lever, Ashby, and Workday postings. Deterministic eligibility runs before an optional local BGE cross-encoder. Gemini tailors each résumé using the job posting and applicant-reviewed facts. Unknown citations are rejected on the server. A proposal is immutable and has to be approved before a one-page PDF or DOCX is rendered. The browser extension can fill an approved Greenhouse or Lever form and cannot submit it.",
    contributions: [
      "Built a single place to find openings and decide where to apply. Applicants can see why a role matches their experience, which requirements they meet, and where they have gaps.",
      "Built a résumé tailoring agent that automatically drafts a tailored résumé when it finds a strong match and the applicant has enabled automatic tailoring. Applicants can trace proposed edits to facts they’ve reviewed and approve the version they want to send.",
      "Connected approved application materials to a browser extension that fills supported application forms. Applicants can review the completed form before submitting it themselves.",
    ],
    challenges: [
      "A session advisory lock disappears if the connection drops, so sweeps recheck before irreversible work and long jobs use row claims rather than the sweep lock alone.",
      "Failed or expired tailoring claims can be retried. That does not guarantee exactly one model request across a crash.",
      "Automatic tailoring is off unless it is explicitly enabled, and the provider never receives unreviewed facts, source URLs, or the original file.",
    ],
    metrics: [
      {
        value: "100+",
        label: "Job postings processed per day",
        evidence: "Project-reported throughput",
      },
      {
        value: "150+",
        label: "Applications submitted through Sift",
        evidence: "Project-reported usage · applicant submissions",
      },
    ],
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Docker", "GitHub Actions", "Gemini", "BGE"],
    links: [{ href: "https://sift-jobs.com/", label: "Live site" }],
    diagram: "sift",
  },
  {
    slug: "continuum",
    title: "Continuum",
    group: "software",
    role: "Individual — local-first AI memory and agent orchestration",
    problem:
      "Assistants that answer from personal email, files, and repositories need durable memory and a record of what they were allowed to do.",
    architecture:
      "A Go API, Next.js app, and PostgreSQL with pgvector run locally under Docker Compose. Retrieval uses PostgreSQL full-text search, with optional local Ollama embeddings for semantic search. Answers quote cited excerpts. Gmail, Calendar, GitHub, and an operator-selected folder are connected with explicit scopes. Writes, including drafts and issues, wait for approval. A separate coding runner can start Codex or Claude Code against cloned repositories and returns a diff for review.",
    contributions: [
      "Built a local workspace that brings email, calendars, GitHub, and selected files into one searchable place. Answers cite the original message or document so users can verify them in context.",
      "Made it possible to turn a request into a plan across tools. For example, a user can ask Continuum to gather context, prepare a Gmail draft, and propose a Calendar event, then review the exact changes before approving them.",
      "Built an Activity history that shows which steps succeeded, what was verified, and what still needs attention. Users can return to an interrupted workflow and see where it left off.",
      "Added a coding workflow that runs against a selected repository and returns a diff for review, so users can inspect the proposed changes before applying them.",
    ],
    challenges: [
      "Google testing-mode refresh tokens expire, so connectors have to be renewed.",
      "After an interrupted coding run, reconcile the operation and its lock after confirming the old process stopped.",
      "Local retrieval and inference keep personal context on the machine. Hosted inference requires review of the exact data and destination.",
    ],
    stack: ["Go", "Next.js", "PostgreSQL", "pgvector", "Docker", "Ollama"],
    diagram: "continuum",
  },
  {
    slug: "cruzi",
    title: "Cruzi",
    group: "software",
    role: "Founder & Software Engineer",
    problem:
      "Organizing a campus carpool in group chats takes a lot of back-and-forth. A student looking for a ride needs to know who is driving, whether there is a seat, and where to meet. Drivers with room in their cars need a way to offer seats and confirm who is coming.",
    architecture:
      "The iOS app gives riders and drivers a shared place to coordinate a trip. Behind it, a Node.js API uses Supabase Auth for sign-in and Oracle Database to track rides and bookings. A background worker retries ride updates and notifications when delivery is interrupted. Driver documents are stored privately and made available to authorized reviewers through short-lived links.",
    contributions: [
      "Built the backend for verified college students to request rides, post open seats, and manage bookings.",
      "Implemented ride updates and notifications so riders and drivers could keep track of changes after booking.",
      "Built the private upload and review flow for driver licenses and insurance documents.",
      "Deployed the backend and tested the ride and booking flows under simulated demand.",
    ],
    challenges: [
      "Students can offer a seat or request a ride. Both paths lead to a confirmed booking with a record of who is going.",
      "Reviewers need access to driver documents to check eligibility. Restricted storage and expiring links keep those documents out of the rider-facing experience.",
      "A temporary service failure can interrupt a ride update or notification. Background retries give the app a way to deliver it after recovery.",
    ],
    outcome: "The app brought seat offers, ride requests, and booking updates into one flow. The deployed backend handled simulated demand on ride and booking paths during an Artillery load test.",
    metrics: [
      {
        value: "1,000+",
        label: "Simulated concurrent users on ride and booking flows",
        evidence: "Artillery load test",
      },
    ],
    stack: ["Node.js", "Express", "Oracle Database", "Supabase Auth", "Docker", "OCI"],
    diagram: "cruzi",
  },
  {
    slug: "decodecore",
    title: "DecodeCore",
    group: "gpu",
    role: "Individual — LLM inference memory research",
    problem:
      "As a language model generates each token, it reads from the key-value (KV) cache, which stores attention data from earlier tokens. Longer prompts increase that memory traffic. I wanted to know whether reading less of the cache on a GPU could capture most of the savings, and whether separate memory hardware would still be worth building once the GPU used the same optimization.",
    architecture:
      "The Python roofline model estimates compute work and memory traffic per decode step for 7B–8B models, then checks which resource would limit throughput. On an NVIDIA A40, I timed FlashInfer attention with CUDA events and used Nsight Compute to examine hardware counters. A separate cost model compares GPU-only serving with a GPU plus a DDR attention appliance. The Spartan-7 work covered DDR3 bring-up and AXI4 benchmark logic.",
    contributions: [
      "Built a model that shows where faster math would help and where memory bandwidth would matter more. I varied context length and batch size to see how that balance changes as users send longer prompts or share a GPU.",
      "Ran 540 NVIDIA A40 benchmarks. I compared reading the full cache with reading only selected blocks, then compared adjacent blocks with scattered blocks while holding the number of selected tokens constant.",
      "Modeled the cost per output token for GPU-only serving versus a separate DDR attention appliance. I gave both configurations the same cache-traffic reduction so the comparison isolated the value of the extra hardware.",
      "Brought up DDR3 on a Spartan-7 board and built AXI4 streaming benchmark logic as a first step toward measuring a separate memory path.",
    ],
    challenges: [
      "To isolate scattered-access cost, I matched the amount of cache data read in the adjacent and scattered cases. The reported penalty applies to one tested configuration.",
      "Small kernels still have fixed overhead. I used a one-token timing as an estimate of that floor, which makes the ideal savings comparison approximate.",
      "The serving cost model depends on hardware prices, usable bandwidth, and latency targets. Both configurations received the same cache optimization before I compared them.",
    ],
    metrics: [
      { value: "540", label: "Sparse KV-cache benchmark runs on NVIDIA A40", evidence: "Software and hardware résumés" },
      {
        value: "3.90–14.13",
        label: "Ops/byte for GQA ~8B, INT4 weights, KV8, batches 1–4, contexts 2K–8K",
        evidence: "Analytical roofline, not a device measurement",
      },
      {
        value: "86–99%",
        label: "Of ideal latency savings from reading less cache on an A40, down to 128-byte chunks",
        evidence: "FlashInfer study; scattered penalty ≤8% in one seed-dependent configuration",
      },
      {
        value: "93.7%",
        label: "Of peak DRAM throughput for dense decode attention at batch 4 / 8K context",
        evidence: "A40 measurement notes",
      },
      {
        value: "~2.5×",
        label: "Modeled cost per token for DDR offload versus GPU-only serving",
        evidence: "70B serving model · same cache optimization for both setups",
      },
    ],
    stack: ["Python", "PyTorch", "FlashInfer", "CUDA", "Nsight Compute", "SystemVerilog", "Vivado"],
    chart: "roofline",
    diagram: "decode",
  },
  {
    slug: "cuda-cnn",
    title: "CUDA CNN Accelerator",
    group: "gpu",
    role: "ECE 408 — individual milestone",
    problem:
      "A class CNN forward pass, expressed as unrolled convolutions, was spending its time in memory traffic and in GEMM-shaped kernels on an NVIDIA A40.",
    architecture:
      "Two convolution layers are lowered to matrix multiplies. The milestone compares an unrolled baseline, a fused baseline, CUDA streams with pinned copies, WMMA tensor-core kernels, tile-shape sweeps, cuBLAS, constant shapes, padding, tile layout, and per-layer kernels. Accuracy stays at 0.86, 0.886, and 0.8714 for batches of 100, 1,000, and 10,000 images.",
    contributions: [
      "Overlapped host-device copies with unroll, matmul, and permute using four streams and pinned buffers, then checked the schedule in Nsight Systems.",
      "Moved the fused kernels onto tensor cores and iterated tile layout until the submitted layer pair was the fastest correct build.",
      "Kept every build at the baseline accuracy so the speedup is not from a different network.",
    ],
    challenges: [
      "Streams hid the copies: about 267 ms of copy and kernel work finished in about 155 ms, near the 151 ms kernel floor. Allocating and freeing pinned memory on every layer call cost about 1.86 s and made that version slower end to end (about 2,498 ms versus 475.5 ms for the unfused baseline).",
      "cuBLAS on the unrolled path was slower than the hand-written baseline in this shape, so a library call was not treated as an automatic win.",
      "The write-up uses two different totals. The chart below is the sum of the two layer times. A separate baseline table lists 373.31 ms total execution at batch 10,000 for the fused starting point.",
    ],
    metrics: [
      {
        value: "13.67 ms",
        label: "Final layer-time sum at batch 10,000 (8.75 ms + 4.92 ms)",
        evidence: "ECE 408 Milestone 3 write-up, NVIDIA A40",
      },
      {
        value: "6.28×",
        label: "Versus the fused baseline layer sum of 85.83 ms",
        evidence: "Same write-up and batch. Kernel/layer time, not the end-to-end stream experiment.",
      },
      {
        value: "2.57×",
        label: "Tensor-core kernels versus the fused baseline (33.37 ms)",
        evidence: "Same write-up, before the final tile layout",
      },
    ],
    stack: ["CUDA C", "WMMA", "Nsight Systems", "Nsight Compute", "NVIDIA A40"],
    chart: "cuda",
    diagram: "cuda",
  },
  {
    slug: "fpga-cnn",
    title: "FPGA CNN Accelerator",
    group: "gpu",
    role: "ECE 385 — with a teammate",
    problem:
      "A gesture-recognition CNN needed to classify rock, paper, and scissors on a Spartan-7 while meeting the latency needs of a live game.",
    architecture:
      "OpenCV uses skin masking and background subtraction to isolate the player’s hand in camera frames. A custom SystemVerilog datapath on a RealDigital Urbana Spartan-7 (XC7S50) classifies the gesture using four parallel INT8 MAC lanes and on-chip BRAM for intermediate activations. It recognizes rock, paper, scissors, and no hand. A Markov model uses the player’s previous moves to predict their next hand. Python handles training and quantization, and a cycle counter measures FPGA inference latency.",
    contributions: [
      "Specified the RTL inference path, memory organization, and comparison against a software baseline on the same FPGA.",
      "Used INT8 quantization with a check that hardware predictions agree with the floating-point reference.",
    ],
    challenges: [
      "Signed INT8 accumulation needs an explicit requantization rule or the RTL and the Python reference diverge.",
      "The comparison uses optimized MicroBlaze software and the custom accelerator on the same FPGA at 100 MHz.",
      "On-chip BRAM keeps intermediate activations close to the four parallel MAC lanes. INT8 keeps the model within the board’s memory and compute budget.",
    ],
    metrics: [
      {
        value: "53×",
        label: "Inference versus an optimized MicroBlaze baseline",
        evidence: "Hardware resume: 10.93 ms to 0.206 ms at 100 MHz",
      },
      {
        value: "88.43%",
        label: "INT8 classification accuracy",
        evidence: "Hardware resume",
      },
      {
        value: "99.54%",
        label: "Prediction agreement with the floating-point reference",
        evidence: "Hardware resume, 216 test images, bit-exact outputs",
      },
    ],
    stack: ["SystemVerilog", "Spartan-7 FPGA", "Python", "OpenCV", "Vivado"],
    chart: "fpga",
    diagram: "fpga",
  },
  {
    slug: "decisioncore",
    title: "DecisionCore",
    group: "gpu",
    role: "Independent research · Configurable RTL accelerator",
    problem:
      "A trading gateway may need to reject an order outside an allowed price range before forwarding it. As risk policies change, hard-wired checks can require an RTL rebuild. I wanted to see whether one configurable hardware block could evaluate different rules while giving each accepted input the same predictable latency.",
    architecture:
      "I started with a fixed SystemVerilog pipeline that turns momentum, spread, and liquidity checks into a BUY or HOLD signal. In a separate configurable prototype, two stages of processing elements support programmable operations and input routing. One configuration rejects prices outside a lower and upper bound. Another rejects orders that exceed quantity or credit limits.",
    contributions: [
      "Built a fixed decision pipeline as a starting point, then implemented a configurable RTL fabric and a matched fixed baseline for the trading risk experiment.",
      "Designed the configuration format and verified that the same compiled RTL could switch from a price-range check to a quantity-and-credit check in simulation.",
      "Built Python reference and cycle models and used them to check both the decision and when it appeared. The original core was tested on more than 1,000 accepted random inputs, and the follow-up experiment checked both risk rules against independent reference expressions.",
      "Explored related policy checks for LLM serving, such as deciding which inference requests to admit or route. Trading risk was the first workload I implemented in configurable RTL.",
    ],
    challenges: [
      "The same datapath can change both its operations and where inputs come from. The two trading rules exercise that flexibility by changing the checks and how they use the incoming data.",
      "To keep decisions consistent during a policy change, the fabric finishes processing accepted inputs before it loads the new configuration.",
      "I compared the configurable fabric against a fixed implementation of the same price-range rule. Both kept the same simulated cycle count. The area and clock-frequency cost of configurability still needs FPGA implementation and measurement.",
    ],
    outcome: "The configurable fabric changed which rule it evaluated while preserving the fixed baseline’s two-cycle latency in RTL simulation. Once the pipeline fills, it can accept a new input every clock while ready and produce one result per clock. That gives a downstream gateway a predictable time to act on each result. Routed FPGA timing and end-to-end gateway latency remain unmeasured.",
    metrics: [
      {
        value: "2 cycles",
        label: "From accepting an input to producing its decision",
        evidence: "Configurable fabric and fixed baseline · RTL simulation",
      },
      {
        value: ">1,000",
        label: "Accepted random inputs in the original fixed core test",
        evidence: "Self-checking simulation, plus 1,200 random triples per opcode",
      },
    ],
    stack: ["SystemVerilog", "Python", "Verilator", "cocotb", "GitHub Actions"],
    diagram: "decision",
  },
  {
    slug: "growth-agent",
    title: "Growth-Agent",
    group: "leadership",
    role: "NOBE — project manager and contributing engineer",
    problem:
      "Small businesses can see that their site needs work and still struggle to decide what to fix first. Website data, competitor research, and content ideas often live in separate tools. Growth-Agent brings that work into one place so a client can see what to change, why it matters, and what to measure afterward.",
    architecture:
      "Next.js and Clerk handle the session. FastAPI checks organization membership and coordinates PostgreSQL-backed state with the workers. One LangGraph state graph runs context, plan, execute-or-interrupt, observe, evaluate, and finish. Celery and Redis deliver jobs. PostgreSQL is the source of truth, including approval records bound to an action hash. The local developer setup defaults to a mock model. The dashboard shows the evidence behind recommendations, records approval decisions, and labels results produced from synthetic fixtures.",
    contributions: [
      "As PM, I led five engineers at NOBE. I scoped the product around client goals, website and SEO findings, and reviewable recommendations, then coordinated the work across the agent, backend, and dashboard.",
      "As an engineer, I set up the shared development environment and automated build checks so teammates could run the app together and verify that their changes integrated.",
      "I co-built the data model that lets projects describe different types of businesses and keeps each recommendation’s supporting evidence attached to the right client project.",
      "I added tests around reviews and background jobs so the team could verify review behavior independently of when a worker picked up the job.",
    ],
    challenges: [
      "A client needs to know why a finding matters. SEO recommendations point back to the website observation that supports them and include a proposed fix.",
      "Drafts can help a client move quickly, but external actions need a review step. The system stores what was proposed and what an authorized reviewer approved.",
      "Demo data is useful for testing the workflow. The dashboard labels synthetic fixtures so clients can distinguish them from observations about their business.",
    ],
    outcome: "The team built a dashboard where a client can set a growth goal, review prioritized website and SEO opportunities, and track experiments. It also supports editable content drafts, such as page titles and content briefs. These are product capabilities demonstrated in the project, with synthetic fixtures used in validation.",
    metrics: [
      {
        value: "5 engineers",
        label: "Team I project-managed",
        evidence: "Software résumé · NOBE",
      },
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Next.js", "PostgreSQL", "Redis", "Celery", "Docker"],
    diagram: "growth",
  },
  {
    slug: "cpp-trading-engine",
    title: "C++ Trading Engine & Portfolio Optimization",
    group: "additional",
    role: "Software Engineer · NOBE",
    problem: "Build a low-latency trading engine and evaluate portfolio buy and sell decisions efficiently for an investment-management client.",
    architecture: "The C++ engine converts live equities market data into executable market orders. Its portfolio optimizer uses heuristic search and pruning to evaluate buy and sell decisions.",
    contributions: [
      "Built the C++ tick-to-order processing path.",
      "Implemented the portfolio search and benchmarked it against brute-force enumeration.",
    ],
    metrics: [
      { value: "<1 ms", label: "Median tick-to-order latency", evidence: "Software résumé" },
      { value: "~60%", label: "Lower optimization runtime versus brute-force search", evidence: "Software résumé" },
    ],
    stack: ["C++", "Heuristic search", "Pruning"],
  },
  {
    slug: "ev-concept",
    title: "EV Concept Embedded Systems",
    group: "additional",
    role: "Electrical / Embedded Team Member",
    problem: "Integrate sensing, display and power subsystems for the team’s autonomous Shell Eco-marathon vehicle.",
    architecture: "STM32 firmware communicates with vehicle subsystems over SPI, CAN and UART.",
    contributions: [
      "Programmed sensor, camera and display firmware and validated hardware signals during integration.",
      "Designed battery and power-distribution subsystems and three KiCad PCBs.",
    ],
    stack: ["Embedded C/C++", "STM32", "SPI", "CAN", "UART", "KiCad"],
  },
  {
    slug: "studybetter",
    title: "StudyBetter",
    group: "additional",
    role: "Hackathon team member",
    problem:
      "Students can log a lot of study time and still miss that the pattern is burnout rather than progress.",
    architecture: "The prototype pairs a browser-based activity tracker with a dashboard for reviewing study sessions and breaks.",
    stack: [],
  },
  {
    slug: "fairway",
    title: "Fairway",
    group: "archive",
    role: "Individual — golf discovery and trip planning",
    problem:
      "Course discovery, personal rankings, and a trip plan need a shared backend with quotas so a model-written itinerary cannot run unbounded.",
    architecture:
      "FastAPI, PostgreSQL/PostGIS, and Redis. Catalog imports are idempotent. Rate limits use Redis: IP buckets for public reads, the Clerk subject for authenticated calls, and a daily quota on course submissions. A Gemini itinerary call uses structured JSON. Timeout, a bad payload, or an exhausted monthly ceiling returns the deterministic itinerary instead.",
    contributions: [
      "Implemented Redis rate limits that do not trust a client-supplied forwarded-for chain.",
      "Kept the model behind a kill switch, a cost ceiling, and a deterministic fallback.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "PostGIS", "Redis", "Gemini"],
    links: [{ href: "https://github.com/rokohli/golf_rank", label: "GitHub" }],
  },
  {
    slug: "assignmentsync",
    title: "AssignmentSync",
    group: "archive",
    role: "Individual — assignment aggregation",
    problem:
      "Coursework is split across classroom tools that do not share one deadline list.",
    architecture:
      "A Next.js app stores courses and assignments in PostgreSQL through Prisma. Google Classroom connects with OAuth. Canvas uses an ICS import. PrairieLearn uses a student HTML export.",
    contributions: [
      "Connected those three import paths to one database-backed dashboard.",
    ],
    stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL"],
    links: [{ href: "https://github.com/rokohli/homework-sync", label: "GitHub" }],
  },
  {
    slug: "sound-led",
    title: "Modern Clapper LED Switch",
    group: "archive",
    role: "Introductory hardware",
    problem: "Toggle an LED from a clap without treating room noise as a trigger.",
    stack: ["Analog circuits", "LM358", "Oscilloscope"],
  },
  {
    slug: "recipegram",
    title: "RecipeGram",
    group: "archive",
    role: "Introductory full-stack",
    problem: "A small recipe-sharing app used to learn schema design and API boundaries.",
    stack: ["React", "Node.js"],
  },
  {
    slug: "anagram",
    title: "Anagram Dictionary",
    group: "archive",
    role: "Introductory data structures",
    problem: "Group dictionary words that are anagrams of each other.",
    architecture: "A templated C++ binary search tree keyed by a sorted character signature, with file input and ordered output.",
    stack: ["C++"],
  },
  {
    slug: "vending",
    title: "Vending Machine Controller",
    group: "archive",
    role: "Introductory digital logic",
    problem: "Dispense from coin inputs using only NAND, NOR, and NOT.",
    stack: ["SystemVerilog"],
  },
  {
    slug: "sequence-game",
    title: "FPGA Sequence Game",
    group: "archive",
    role: "Introductory FPGA",
    problem: "A synchronous finite-state game on an FPGA.",
    stack: ["SystemVerilog", "Vivado"],
  },
  {
    slug: "serial-processor",
    title: "8-Bit Serial Processor",
    group: "archive",
    role: "Introductory digital lab",
    problem: "A discrete-logic processor with a datapath, registers, and a finite-state controller.",
    stack: ["TTL logic", "Oscilloscope"],
  },
  {
    slug: "ai-study-planner",
    title: "AI Study Planner",
    group: "archive",
    role: "Earlier prototype",
    problem: "Generate a study schedule from deadlines and workload, then revise it when the inputs change.",
    stack: ["TypeScript", "Next.js", "PostgreSQL"],
  },
  {
    slug: "gpu-computing",
    title: "GPU Computing",
    group: "archive",
    role: "ECE 408 coursework",
    problem: "CUDA programming and GPU performance analysis exercises from Applied Parallel Programming.",
    stack: ["CUDA"],
  },
];

export const experience = [
  {
    title: "Software Engineering Intern",
    org: "Cohesity",
    where: "Santa Clara, CA",
    dates: "Jun 2026 – Aug 2026",
    bullets: [
      "Built a RAG pipeline that ingests 50,000+ resolved Jira tickets, linked Confluence pages, and fix commits into an incident index.",
      "Embedded LLM root-cause summaries with bge-m3 in Qdrant and ranked results with hybrid retrieval and quality tiers.",
      "Connected that retrieval to live Jira diagnosis used by a 40-person core infrastructure team. Reported support time-to-resolution fell from about 3 hours to about 5 minutes (97%).",
    ],
    stack: ["Python", "RAG", "Qdrant", "bge-m3", "Jira", "Confluence"],
  },
  {
    title: "Founder & Software Engineer",
    org: "Cruzi",
    where: "Champaign, IL",
    dates: "Mar 2026 – Present",
    bullets: [
      "Architected ride posting, booking, and ride-state APIs for verified student carpools (Node.js, Oracle Database, Supabase Auth).",
      "Implemented retry-safe ride-event and notification jobs with Oracle leases and dead-letter states.",
      "Load-tested those flows to 1,000+ concurrent users with Artillery, then deployed with Docker on OCI. The 1,000+ figure is a load-test result.",
      "Stored license and insurance uploads in private storage with malware scanning and short-lived access URLs.",
    ],
    stack: ["Node.js", "Oracle Database", "Supabase Auth", "Docker", "OCI"],
  },
  {
    title: "Software Engineer / Project Manager",
    org: "NOBE",
    where: "Champaign, IL",
    dates: "Jan 2026 – Present",
    bullets: [
      "Led five engineers on Growth-Agent, a multi-agent LangGraph platform for ICP, SEO, content, and growth strategy. Architecture, my commits, and the team boundary are on the project page. The repository’s external tools are synthetic. This is not a launched product.",
      "Built a C++ trading engine with sub-millisecond median tick-to-order latency and a portfolio optimizer that cut runtime by about 60% versus brute-force search.",
    ],
    stack: ["C++", "Python", "LangGraph", "PostgreSQL", "Docker"],
  },
  {
    title: "Electrical / Embedded Team Member",
    org: "EV Concept",
    where: "Champaign, IL",
    dates: "Aug 2024 – May 2026",
    bullets: [
      "Wrote STM32 firmware in embedded C/C++ for sensors, a rear-view camera, display modules, and vehicle subsystems over SPI, CAN, and UART.",
      "Debugged those interfaces on an autonomous vehicle that competed at Shell Eco-marathon Americas.",
      "Designed battery and power-distribution subsystems and three KiCad PCBs for the platform.",
    ],
    stack: ["Embedded C/C++", "STM32", "SPI", "CAN", "UART", "KiCad"],
  },
  {
    title: "Software Engineering Intern",
    org: "Striim",
    where: "Palo Alto, CA",
    dates: "Jul 2023 – Aug 2023",
    bullets: [
      "Developed Java migration tooling that modernized legacy components and cut data-pipeline latency by 20%.",
      "Provisioned PostgreSQL and MySQL, plus AWS EC2 and S3 workloads, to validate production streaming pipelines.",
    ],
    stack: ["Java", "PostgreSQL", "MySQL", "AWS"],
  },
];

export const coursework = [
  "Applied Parallel Programming (CUDA)",
  "Digital Systems Laboratory (FPGA)",
  "Database Systems",
  "High Frequency Trading Technology",
  "Data Structures & Algorithms",
  "Computer Systems & Programming",
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "Go", "C", "C++", "CUDA", "Java", "SystemVerilog", "Assembly", "JavaScript", "TypeScript", "SQL", "Swift"],
  },
  {
    title: "Web, mobile and data",
    items: ["React", "Next.js", "SwiftUI", "Browser extensions", "Node.js", "Express", "FastAPI", "PostgreSQL", "Redis", "MySQL", "Oracle Database", "Qdrant", "pgvector", "PostGIS", "REST APIs", "OAuth 2.0"],
  },
  {
    title: "AI infrastructure",
    items: ["RAG", "LLM APIs", "PyTorch", "LangGraph", "Ollama", "OpenCV"],
  },
  {
    title: "GPU and performance",
    items: ["FlashInfer", "Nsight Systems", "Nsight Compute", "CUDA WMMA", "CUTLASS", "Roofline modeling"],
  },
  {
    title: "Hardware and embedded",
    items: ["FPGA", "AXI4", "DDR3 (Xilinx MIG)", "Vivado", "Vitis", "Verilator", "cocotb", "KiCad", "STM32", "SPI", "CAN", "UART"],
  },
  {
    title: "Cloud and tools",
    items: ["Linux", "Docker", "Docker Compose", "GitHub Actions", "Git", "AWS (EC2, S3)", "OCI", "Slurm"],
  },
];

export const caseOrder = ["sift", "growth-agent", "decodecore", "fpga-cnn", "cuda-cnn", "decisioncore", "continuum", "cruzi"];
export const featuredOrder = ["sift", "continuum", "decodecore", "cuda-cnn", "fpga-cnn", "growth-agent"];

export const projectDetails: Record<string, {
  summary: string;
  context?: string;
  lede?: string;
  timeline?: string;
  team?: string;
}> = {
  sift: {
    summary: "An AI-powered job application platform that ranks openings, tailors résumés from verified facts, and autofills approved applications.",
    lede: "I built Sift to handle the repetitive work of applying for jobs. It finds and ranks openings, tailors each résumé using facts the applicant has verified, and autofills supported forms. Applicants review the materials and submit the final application.",
  },
  continuum: { summary: "Local-first AI memory with cited retrieval and approval for external actions." },
  cruzi: {
    summary: "A campus carpool app where verified college students can find rides and offer open seats.",
    lede: "I founded Cruzi to make campus carpools easier to arrange. Students could offer open seats or find a ride, confirm a booking, and keep trip details in one place.",
    timeline: "Mar 2026 – present",
  },
  decodecore: {
    summary: "GPU benchmarks and cost modeling to test whether language models need separate hardware for attention.",
    lede: "Could a GPU generate tokens more efficiently just by reading less of its attention cache? I benchmarked that approach on an NVIDIA A40 and modeled whether adding a separate DDR memory appliance would still pay off.",
    context: "Independent research",
  },
  "fpga-cnn": { summary: "OpenCV hand segmentation, Spartan-7 gesture recognition, and Markov prediction for rock-paper-scissors.", lede: "A Spartan-7 CNN accelerator for ECE 385. At 100 MHz, the custom RTL cut inference latency from 10.93 ms on MicroBlaze to 0.206 ms.", context: "ECE 385", team: "Two-person course team" },
  "cuda-cnn": { summary: "Tensor-core kernels and tile tuning for CNN inference on an NVIDIA A40.", context: "ECE 408" },
  decisioncore: {
    summary: "A configurable RTL accelerator for low-latency trading risk checks, with verified two-cycle timing in simulation.",
    lede: "I built DecisionCore to test whether one hardware pipeline could switch between trading risk rules and still deliver a decision in two clock cycles. The same RTL handled a price-range check and a quantity-and-credit check in simulation without a rebuild.",
  },
  "growth-agent": {
    summary: "A growth workspace that helps clients prioritize website improvements, review content drafts, and track experiments.",
    lede: "Growth-Agent helps clients decide what to improve first. Starting from a website and a growth goal, it surfaces prioritized recommendations with supporting evidence and gives clients a place to review drafts and track experiments.",
    context: "NOBE",
    timeline: "Jan 2026 – present",
    team: "Project manager and five engineers",
  },
  "cpp-trading-engine": { summary: "A low-latency C++ equities trading engine with heuristic portfolio optimization.", context: "NOBE" },
  "ev-concept": { summary: "Embedded firmware and power electronics for a Shell Eco-marathon vehicle.", timeline: "Aug 2024 – May 2026" },
  studybetter: { summary: "A browser tracker and dashboard for study patterns and breaks.", context: "Hackathon" },
};

export const listedProjects = projects.filter((project) => project.group !== "archive");
export const archivedProjects = projects.filter((project) => project.group === "archive");
