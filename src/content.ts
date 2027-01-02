/**
 * Everything the site says, in English. After changing a sentence, change it in `src/translations/` too:
 * those files look it up by its English text.
 */

export const site = {
  name: "Kabeer Chaturvedi",
  url: "https://kabeerchaturvedi.com",
  /** Shown in search results and browser tabs. */
  title: "Kabeer Chaturvedi | Senior Frontend Engineer | React & TypeScript",
  description: "Kabeer Chaturvedi is a senior frontend engineer in India, building web apps since 2018 with React, TypeScript, Angular and SPFx. See projects and contact.",
  jobTitle: "Senior Frontend Engineer",
  email: "kbrchaturvedi@gmail.com",
  /** Paste a public CV link here and the "Download CV" button appears. */
  cv: "https://drive.google.com/file/d/1v_l6j1lR7Wp2g4OS870djuYJU9SN6Y57/view?usp=sharing",
  /** Background music. It only starts when a visitor presses play. Empty hides the button. */
  music: "/audio/evening-ride.m4a",
  /** Site token from Cloudflare Web Analytics, which counts visits. It is public. Empty loads no analytics. */
  analyticsToken: "79c0bbad627144fbbc29d2e95f976cf2",
  github: "https://github.com/kabeerchaturvedi",
  linkedin: "https://www.linkedin.com/in/kabeerchaturvedi",
  spotify: "https://open.spotify.com/user/3156oofjmkryialfn7slqcueu3yq",
  tagline: "Senior frontend engineer working with React, TypeScript and SharePoint Framework, currently at Infosys.",
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Say hi" },
];

/** Tile colours used across the page. "plain" follows the light or dark theme. */
export type Tone = "plain" | "mint" | "plum" | "gold" | "ember";

export const about = {
  company: "Infosys",
  role: "Senior frontend engineer, India",
  headline: "Interfaces that are clear, quick and",
  headlineEnd: "easy to use.",
  text: "I have been building for the web professionally since 2018, first with Angular at Capgemini and now with React, TypeScript and SharePoint at Infosys. I have also worked on Shopify projects. Outside work I am exploring Python, FastAPI and AI tools.",
  profile: [
    ["role", "Senior Associate Consultant"],
    ["company", "Infosys"],
    ["builds_with", "React, TypeScript, SPFx"],
    ["exploring", "Python, FastAPI, RAG"],
  ],
  openTo: { roles: ["Frontend engineering"], tools: ["React", "TypeScript", "SharePoint / SPFx", "Node.js"] },
};

export const stats: { value: string; label: string; tone: Tone }[] = [
  { value: "2018", label: "building professionally since", tone: "mint" },
  { value: "27%", label: "lift in customer satisfaction at Capgemini", tone: "plum" },
  { value: "25%", label: "development time saved with shared components", tone: "gold" },
  { value: "30%", label: "more efficient app from my first internship", tone: "plain" },
];

export const experience: {
  company: string;
  role: string;
  dates: string;
  now?: boolean;
  summary: string;
  points: string[];
  results: { value: string; label: string; tone: Tone }[];
  stack: string[];
}[] = [
  {
    company: "Infosys",
    role: "Senior Associate Consultant",
    dates: "May 2022 to now",
    now: true,
    summary: "Building and looking after a React application on SharePoint.",
    points: [
      "Built the user interface from scratch, with a focus on making it clear and pleasant to use.",
      "Add enhancements and validations, and resolve bugs, so the application keeps running smoothly.",
      "Connect the interface to SharePoint through SPFx, PnP and REST APIs, in TypeScript.",
    ],
    results: [{ value: "0 to 1", label: "interface built from scratch", tone: "ember" }],
    stack: ["React", "TypeScript", "SharePoint", "SPFx", "PnP", "REST API"],
  },
  {
    company: "Capgemini",
    role: "Senior Analyst",
    dates: "September 2018 to May 2022",
    summary: "Frontend work on UAC features and the components the team shared.",
    points: [
      "Developed new UAC features that met every compliance requirement and raised customer satisfaction.",
      "Rewrote the common frontend components, which cut development time by a quarter.",
      "Handled validations, enhancements and bug fixes in Angular 5, JavaScript and HTML5.",
    ],
    results: [
      { value: "100%", label: "compliance", tone: "mint" },
      { value: "+27%", label: "customer satisfaction", tone: "plum" },
      { value: "25%", label: "development time saved", tone: "gold" },
    ],
    stack: ["Angular 5", "JavaScript", "HTML5"],
  },
  {
    company: "Ernst & Young",
    role: "Intern",
    dates: "May to July 2017",
    summary: "A project of my own, from an empty folder to a working tool.",
    points: [
      "Created a generator that turns JSON into a single-page app, mapped to MySQL to fetch and store data.",
      "Added custom events and validations, which made the application 30% more efficient.",
    ],
    results: [{ value: "+30%", label: "application efficiency", tone: "plum" }],
    stack: ["JavaScript", "Node.js", "MySQL", "HTML5"],
  },
];

/** The dark section with words floating in space. */
export const philosophy = {
  words: ["Clarity", "Details", "Interface", "Motion", "Speed", "Craft", "People"],
  smallWords: ["See", "Click", "Feel"],
  beliefs: [
    { title: "Clear", text: "A good interface explains itself. If a screen needs a manual, it is not finished yet." },
    { title: "Quick", text: "Speed is part of the design. Shared components, light pages, and no waiting around." },
    { title: "Easy", text: "The best frontend work goes unnoticed. People simply get on with what they came to do." },
  ],
};

export const education = [
  { title: "Bachelor's, Information Technology Engineering", school: "SKIT", dates: "2014 to 2018" },
  { title: "12th", school: "St. Anselm's School", dates: "2014" },
  { title: "10th, CBSE, CGPA 8.0", school: "St. Anselm's School", dates: "2012" },
];

export const projects: {
  title: string;
  text: string;
  stack: string[];
  link: string;
  tone: Tone;
  image?: { src: string; alt: string; width: number; height: number };
  /** Shown as a small terminal when there is no picture. */
  lines?: string[];
}[] = [
  {
    title: "Feedback Intelligence",
    text: "Turns scattered customer messages into one list of issues, ranked by business impact. Every AI statement links to the messages behind it.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Ollama"],
    link: "https://github.com/kabeerchaturvedi/customer-feedback-intelligence",
    tone: "mint",
    image: {
      src: "/images/feedback-intelligence.webp",
      alt: "Feedback Intelligence: a table of issues ranked by priority, with customers and revenue",
      width: 1280,
      height: 800,
    },
  },
  {
    title: "The Sneaker Archive",
    text: "A personal sneaker gallery. Ten pairs sit in clear display boxes on a wall. Hover to meet a pair, click to open it and read its details.",
    stack: ["React", "TypeScript", "Framer Motion", "Sass"],
    link: "https://kabeerchaturvedi.com/sneaker-archive/",
    tone: "gold",
    image: {
      src: "/images/sneaker-archive.webp",
      alt: "The Sneaker Archive: ten sneakers in clear display boxes",
      width: 1280,
      height: 800,
    },
  },
  {
    title: "Contract API",
    text: "Upload a contract as PDF or text and get back a summary, its key clauses and the risks to look at, analysed with Gemini.",
    stack: ["Python", "FastAPI", "MongoDB", "Gemini"],
    link: "https://github.com/kabeerchaturvedi/Contract-API",
    tone: "plum",
    lines: ["POST /contracts/upload", "POST /analysis/analyze/{id}", "> summary", "> key_clauses", "> risk_flags", "> recommendations"],
  },
  {
    title: "AI code reviewer",
    text: "Paste code into the editor and a language model running on your own machine suggests improvements, with the reworked code.",
    stack: ["React", "Express", "LangChain", "Ollama"],
    link: "https://github.com/kabeerchaturvedi/ai-agent",
    tone: "mint",
    lines: ["model: codellama:7b, local", "POST /api/v1/reviews", "> review", "> suggestion"],
  },
  {
    title: "Expense tracker",
    text: "A small expense app where the server's types reach all the way into the React client, so the two cannot drift apart.",
    stack: ["Bun", "Hono RPC", "TanStack", "Zod", "Tailwind"],
    link: "https://github.com/kabeerchaturvedi/expense-tracker",
    tone: "ember",
    lines: ["GET  /api/expenses", "POST /api/expenses", "GET  /api/expenses/total-spent"],
  },
];

export const skills: { title: string; items: string[]; tone: Tone }[] = [
  { title: "Languages & frameworks", items: ["React", "Next.js", "TypeScript", "JavaScript", "Angular", "HTML5 / CSS3"], tone: "mint" },
  { title: "UI & motion", items: ["Framer Motion", "Tailwind CSS", "Bootstrap", "Materialize", "Sass"], tone: "plain" },
  { title: "Platforms", items: ["SharePoint", "SharePoint Framework (SPFx)", "PnP / REST APIs", "Shopify"], tone: "plum" },
  { title: "Backend & data", items: ["Node.js / Express", "Python / FastAPI", "PostgreSQL", "MongoDB", "MySQL", "OracleDB"], tone: "plain" },
  { title: "AI projects", items: ["Gemini API", "LangChain", "Ollama", "Qdrant"], tone: "gold" },
  { title: "Build & tooling", items: ["Vite", "Webpack", "Gulp / Grunt / Bower", "Docker", "Git / GitHub"], tone: "plain" },
];

export const contact = {
  text: "I am open to new opportunities. Leave me a note, or pick whichever way suits you.",
  links: [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: "@kabeerchaturvedi", href: site.linkedin },
    { label: "GitHub", value: "@kabeerchaturvedi", href: site.github },
    { label: "Medium", value: "@kbrchaturvedi", href: "https://medium.com/@kbrchaturvedi" },
    { label: "X / Twitter", value: "@ckabeer07", href: "https://twitter.com/ckabeer07" },
  ],
};
