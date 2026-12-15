export const asciiBanner = `█      ███   ███   ███  █   █
█     █   █ █     █   █ ██  █
█     █   █ █ ██  █████ █ █ █
█     █   █ █   █ █   █ █  ██
█████  ███   ███  █   █ █   █

 ███  █   █  ███  █████
█     █   █ █   █   █
█     █████ █   █   █
█     █   █ █   █   █
 ███  █   █  ███  █████`

export const computerIcon = ` ___________
|  _______  |
| | >_    | |
| |_______| |
|___________|
    |   |
  ==+===+==  `

export const profile = {
  name: "Logan Choi",
  role: "Software engineer — new grad, May 2027",
  tagline:
    "I build systems that run without me: autonomous sales agents, decentralized backends, and the radios that keep drones talking to each other.",
  location: "Dallas, TX",
  school: "SMU · CS + Data Science",
  status: "Open to new-grad roles",
  email: "lschoi@smu.edu",
  github: "https://github.com/logcho",
  linkedin: "https://www.linkedin.com/in/logcho04/",
  resumeHref: "/resume.pdf",
  // Exhibition homepage copy
  statement: ["I make things", "to find out", "what happens."],
  portraitNote: "Engineer. Takes things apart to see how they work, then builds new ones to see what happens.",
  portraitTitle: "Self-portrait, 2024 — ongoing",
  portraitMedium: "Commits on screen. One square per day; the lighter it is, the more I built.",
  githubUser: "logcho",
  // Leave null to draw the self-portrait from GitHub commit history.
  // To use a photo instead, put it in public/ and set its path, e.g. "/portrait.jpg".
  portrait: null as string | null,
  // Two-column profile homepage copy
  title: "Software Engineer",
  intro: "I like making things: full-stack products, embedded systems and the backends behind them.",
  about: [
    "I'm studying Computer Science and Data Science at **Southern Methodist University** in Dallas, graduating in May 2027. Most of what I build starts as a question about how something works.",
    "Recently I've built a rent platform used by real landlords and tenants, a focus timer that turns hours worked into an idle RPG, a radio bridge that keeps a drone and a ground rover in sync, and a multi-agent system that runs sales workflows on its own at **OAISIS**.",
  ],
  availability: "Open to new-grad roles · May 2027",
}

export const experience = [
  {
    org: "AT&T x Southern Methodist University",
    role: "Project Manager",
    dates: "Aug 2026 – Present",
    location: "Dallas, TX",
    summary:
      "Leading a capstone with AT&T stakeholders, turning AI governance requirements into workflows; building a React and TypeScript prototype for AI use case intake, risk classification and review routing.",
    bullets: [
      "Coordinate capstone scope, priorities, and deliverables with AT&T stakeholders, translating governance requirements into application workflows and technical specifications.",
      "Develop a React and TypeScript prototype for AI use case intake, risk classification, and review routing, with an interactive architecture editor and inventory-grounded AI assistant.",
    ],
  },
  {
    org: "OAISIS",
    role: "AI Solutions Engineer",
    dates: "Jun 2026 – Aug 2026",
    location: "Dallas, TX",
    summary:
      "Built a cron-scheduled multi-agent system that runs outbound sales and inbound communications, with lead discovery from company context graphs and B2B data APIs.",
    bullets: [
      "Engineered a multi-agent governance system, scheduled via cron, to run fully autonomous go-to-market workflows across outbound sales and inbound communications.",
      "Automated real-time lead discovery and account matching by traversing company context graphs and integrating B2B intelligence APIs.",
    ],
  },
  {
    org: "Southern Methodist University",
    role: "Undergraduate Research Fellow",
    dates: "Jun 2026 – Aug 2026",
    location: "Dallas, TX",
    summary: "Evaluated V-JEPA2 for latent representation learning; built training pipelines across CUDA and MPS.",
    bullets: [
      "Explored Joint-Embedding Predictive Architectures (V-JEPA2) to evaluate methods for continuous latent representation learning.",
      "Designed experimental pipelines for non-generative vision models, dispatching compute across CUDA and MPS to accelerate training.",
    ],
  },
  {
    org: "World Tycoon",
    role: "Founder & Lead Engineer",
    dates: "Jun 2024 – Jun 2025",
    location: "Dallas, TX",
    summary: "City-building game on Cartesi Layer 2. $10,000 grant; 1M+ token transactions at sub-second latency.",
    bullets: [
      "Built a Web3 city-building simulator on Cartesi Layer 2, funded by a competitive $10,000 grant, with a GraphQL interface for event-driven gameplay.",
      "Ran a decentralized backend processing 1M+ live token transactions via Alchemy RPC at sub-1s latency.",
    ],
  },
]

export const projects = [
  {
    slug: "khaya-rewards",
    image: "/works/khaya-rewards.jpg",
    name: "Khaya Rewards",
    description:
      "Full-stack property management platform with automated onboarding and rent-splitting logic for landlords and tenants.",
    metric: "3 landlords · 23 tenants · R124k+ processed",
    stack: ["TypeScript", "Next.js", "Expo", "Supabase", "PostgreSQL", "AWS Lambda", "Paystack"],
    href: "https://rentkhaya.com/",
    linkLabel: "rentkhaya.com",
    title: "Khaya Rewards",
    medium: "TypeScript, Next.js, Expo, Supabase",
    caption:
      "A property management platform with automated tenant onboarding and rent splitting between landlords and tenants. Used by 3 landlords and 23 tenants, with R124k+ processed.",
  },
  {
    slug: "drone-radio-bridge",
    name: "UAV & UGV Radio Bridge",
    description:
      "Custom C++ radio bridge built for the Raytheon drone competition, consolidating asynchronous UART comms to stream sensor data and synchronize multi-agent coordinates.",
    metric: "<20ms telemetry latency",
    stack: ["C++", "CMake", "Serial I/O", "ROS2"],
    href: "https://github.com/logcho/drone-radio-bridge",
    linkLabel: "github/drone-radio-bridge",
    title: "Radio Bridge",
    medium: "C++, CMake, ROS2",
    caption:
      "A C++ radio bridge that consolidates asynchronous UART links so a drone and a ground rover can stream sensor data and share coordinates in under 20 ms. Built for the Raytheon autonomy competition.",
  },
  {
    slug: "recursive-language-model",
    name: "Recursive Language Model",
    description:
      "Stateful LangGraph pipeline for Recursive Language Models with a pluggable sandbox runtime across Docker, Modal, and E2B, plus a real-time visualizer tracing execution over SSE.",
    metric: "Multi-depth execution tracing",
    stack: ["Python", "LangGraph", "Next.js", "FastAPI", "Docker", "E2B", "Modal"],
    href: "https://github.com/logcho/recursive-language-model",
    linkLabel: "github/recursive-language-model",
    title: "Recursive Language Model",
    medium: "Python, LangGraph, Next.js",
    caption:
      "A stateful LangGraph pipeline for recursive language models, with pluggable sandboxes (Docker, Modal, E2B) and a real-time visualizer that traces each layer of execution.",
  },
  {
    slug: "world-tycoon",
    image: "/works/world-tycoon.jpg",
    name: "World Tycoon",
    description:
      "Web3 city-building simulator on Cartesi Layer 2 with a GraphQL interface for event-driven gameplay.",
    metric: "1M+ transactions · $10k grant",
    stack: ["Cartesi", "GraphQL", "Alchemy RPC", "TypeScript"],
    href: "https://github.com/logcho/worldtycoon",
    linkLabel: "github/worldtycoon",
    title: "World Tycoon, 2024–25",
    medium: "Cartesi L2, GraphQL",
    caption:
      "A city-building game on Cartesi Layer 2 with a GraphQL interface for event-driven gameplay. Processed 1M+ transactions at sub-second latency; funded by a $10,000 grant.",
  },
  {
    slug: "gamify",
    image: "/works/gamify.jpg",
    name: "Hoursworn",
    description:
      "Focus timer wrapped in an idle RPG: your hero fights only while the timer runs, and friends compete on leaderboards and day-long duels that count hours worked and nothing else. Plain JavaScript with no build step, with accounts, groups and cloud saves behind Supabase row-level security.",
    metric: "No build step · plays fully offline",
    stack: ["JavaScript", "Supabase", "PostgreSQL", "Pyodide", "Vercel"],
    href: "https://www.hoursworn.com",
    linkLabel: "hoursworn.com",
    title: "Hoursworn",
    medium: "JavaScript, Supabase, Pyodide",
    caption:
      "A focus timer wrapped in an idle RPG: the hero fights only while the timer runs. Friends compete on leaderboards and day-long duels that count hours worked and nothing else, with cloud saves behind Supabase row-level security.",
  },
]

export const skills = [
  {
    key: "languages",
    values: ["C/C++", "Java", "TypeScript/JavaScript", "Python", "R", "SQL", "HTML/CSS"],
  },
  {
    key: "frameworks",
    values: ["React Native", "Next.js", "Expo", "Node.js", "Spring Boot", "FastAPI", "LangGraph"],
  },
  {
    key: "tools",
    values: ["Git", "Vercel", "Supabase", "PostgreSQL", "AWS", "Docker", "IntelliJ"],
  },
  {
    key: "libraries",
    values: ["Pandas", "NumPy", "Seaborn", "Matplotlib", "scikit-learn", "TensorFlow/Keras"],
  },
]

// Curriculum vitae, as shown on the exhibition homepage
export const cv = {
  positions: [
    { years: "2026", org: "OAISIS", detail: ", Dallas. AI Solutions Engineer." },
    { years: "2026", org: "Southern Methodist University", detail: ", Dallas. Undergraduate Research Fellow, computer vision." },
    { years: "2024–25", org: "World Tycoon", detail: ", Dallas. Founder; designed and built the game." },
  ],
  grants: [{ years: "2024–25", text: "Cartesi grant, $10,000, for World Tycoon." }],
  education: [{ years: "2027", text: "B.S. Computer Science and Data Science, Southern Methodist University (expected)." }],
}
