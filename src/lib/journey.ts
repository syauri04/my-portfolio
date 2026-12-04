/**
 * "Journey" scrollytelling steps, sourced from the CV (experience + selected projects).
 * Each step drives the sticky stage on the left: a big figure, a short caption, and
 * either a project screenshot or a cloud of tools.
 */
export type JourneyStep = {
  chapter: "Education" | "Experience" | "Selected project";
  /** Small label at the top of the stage (place / organization). */
  place: string;
  period: string;
  /** Big figure on the stage, e.g. a year or a metric. */
  figure: string;
  unit: string;
  /** One-line caption under the figure. */
  caption: string;
  /** Accent line on the stage. */
  highlight: string;
  /** Card content */
  title: string;
  subtitle: string;
  body: string;
  points?: string[];
  tools: string[];
  image?: string;
  /** Title prefix of a project in projects.ts to open its case study. */
  project?: string;
};

const journey: JourneyStep[] = [
  {
    chapter: "Education",
    place: "SMK Wikrama Bogor",
    period: "2010 – 2013",
    figure: "2010",
    unit: "day one",
    caption: "Vocational high school, Software Engineering (RPL).",
    highlight: "Where the first line of code was written",
    title: "Where it all started",
    subtitle: "Software Engineering (RPL) — SMK Wikrama Bogor",
    body: "I studied software engineering at a vocational high school in Bogor. That's where building things for the web went from a school subject to the thing I wanted to do every day.",
    tools: ["Software Engineering", "RPL"],
  },
  {
    chapter: "Experience",
    place: "PT Trias Cipta Mandiri",
    period: "2014 – 2017",
    figure: "2014",
    unit: "first job",
    caption: "Full Stack Developer — often the only developer on the project.",
    highlight: "Meanwhile: a Computer Science degree at Universitas Pakuan, studied in parallel",
    title: "Full Stack Developer",
    subtitle: "PT Trias Cipta Mandiri · 2014 – 2017",
    body: "My first professional role. I built internal company portals and business-process applications from scratch — and learned to own a project from the first meeting to the final handover.",
    points: [
      "Gathered requirements, then designed, built and walked clients through the finished apps",
      "Handled database design, server-side logic (PHP/CodeIgniter) and the frontend as the sole developer on several projects",
    ],
    tools: ["PHP", "CodeIgniter", "Database design", "Business apps"],
  },
  {
    chapter: "Experience",
    place: "PT Jasa dan Kepariwisataan Jabar",
    period: "2018 – 2019",
    figure: "2018",
    unit: "web + mobile",
    caption: "Web Developer for West Java's tourism company.",
    highlight: "One API, shared by the web and mobile apps",
    title: "Web Developer",
    subtitle: "PT Jasa dan Kepariwisataan Jabar · 2018 – 2019",
    body: "I led the full-stack development of GURILAPS, a tourism marketplace connecting West Java destinations with travelers.",
    points: ["Built RESTful APIs consumed by both the web and mobile clients", "Worked with the mobile team to align API contracts and keep data consistent across platforms"],
    tools: ["REST API", "Web client", "Mobile client", "Marketplace"],
  },
  {
    chapter: "Experience",
    place: "Hijr Studio",
    period: "2019 – Present",
    figure: "20+",
    unit: "projects",
    caption: "Client projects delivered end-to-end as a Full Stack Developer.",
    highlight: "From database schema to production UI",
    title: "Full Stack Developer",
    subtitle: "Hijr Studio · 2019 – Present",
    body: "B2B marketplaces, company portals and content platforms — I own everything from database design and API architecture to responsive React/Next.js frontends.",
    points: [
      "REST APIs with Node.js/Express and Laravel, with JWT auth, shared by web and mobile clients",
      "Refactored legacy CMS schemas and indexes, measurably reducing load times on a high-traffic platform",
      "Pixel-accurate Figma-to-code UIs with Tailwind CSS, Framer Motion and GSAP",
      "Headless Strapi v5 with dynamic zones, locales and ISR/SSG in the Next.js App Router",
    ],
    tools: ["Next.js", "React", "Node.js", "Laravel", "Strapi v5", "Tailwind CSS", "Framer Motion", "GSAP", "Docker"],
  },
  {
    chapter: "Selected project",
    place: "LSPP 306 · Tourism certification",
    period: "Hijr Studio",
    figure: "6",
    unit: "stages",
    caption: "A fully paperless certification workflow, from application to certificate.",
    highlight: "Draw-to-sign signatures from assessee, assessor and institution",
    title: "LSP Certification Platform",
    subtitle: "Competency certification & paperless assessment system",
    body: "A public company-profile site combined with a complete paperless assessment system for a professional certification body.",
    points: [
      "Six-stage workflow: application, document verification, fee payment via Xendit, assessment, decision and certificate issuance",
      "Draw-to-sign signatures embedded in the assessment forms, signed by assessee, assessor and institution at each stage",
      "Role-based access for super admin, admin and assessors, with audit-logged assessment stages",
      "Candidate dashboard for certification history and digital certificates",
    ],
    tools: ["Next.js", "Laravel", "PostgreSQL", "Xendit"],
    image: "/images/lspp306.png",
    project: "LSPP 306",
  },
  {
    chapter: "Selected project",
    place: "Ministry of Agriculture RI",
    period: "Hijr Studio",
    figure: "3",
    unit: "role levels",
    caption: "Drafting, review and approval before any legal document goes public.",
    highlight: "Penetration-tested before launch",
    title: "JDIH Pertanian",
    subtitle: "Legal document information system",
    body: "A legal document repository built to make complex, highly-related regulations fast and easy to search and filter.",
    points: ["Multi-level role system in Laravel: drafting, review and approval before publication", "Contributor dashboard for uploading the latest legal documents", "Next.js App Router frontend optimised for speed and security", "Penetration-tested prior to launch and containerised with Docker"],
    tools: ["Next.js", "Laravel", "PostgreSQL", "Docker"],
    image: "/images/jdih.png",
    project: "JDIH",
  },
  {
    chapter: "Selected project",
    place: "Bogor Regency Government",
    period: "Hijr Studio",
    figure: "GIS",
    unit: "web map",
    caption: "Investment potential mapped across districts and villages.",
    highlight: "Full stack containerised on a self-managed Linux server",
    title: "PINTER",
    subtitle: "Peta Investasi Kabupaten Bogor — Web GIS",
    body: "A Web GIS platform for the Bogor Regency Government using GeoJSON-based interactive maps to show where the opportunities are.",
    points: ["Next.js App Router frontend with interactive GeoJSON layers", "Strapi + PostgreSQL backend", "Frontend, backend and database containerised with Docker"],
    tools: ["Next.js", "Strapi", "PostgreSQL", "GeoJSON", "Docker"],
    image: "/images/pinter.png",
    project: "PINTER",
  },
  {
    chapter: "Selected project",
    place: "Aalto University · Finland",
    period: "Hijr Studio",
    figure: "25",
    unit: "countries",
    caption: "A global network of Design Factories, one revamped website.",
    highlight: "Scroll-driven animation with GSAP & Framer Motion",
    title: "DFGN.org",
    subtitle: "Design Factory Global Network — website revamp",
    body: "A complete design revamp focused on pixel-precise Figma-to-code work and rich interaction design.",
    points: ["Pixel-precise Figma-to-code implementation", "Next.js consuming WordPress as a headless CMS/API with MySQL", "Interactive member map and directory to show the network geographically"],
    tools: ["Next.js", "WordPress (headless)", "MySQL", "GSAP", "Framer Motion"],
    image: "/images/dfgn.png",
    project: "DFGN",
  },
  {
    chapter: "Selected project",
    place: "Multi-vendor marketplace",
    period: "Hijr Studio",
    figure: "~40%",
    unit: "faster",
    caption: "Checkout latency cut by refactoring a query-heavy schema.",
    highlight: "Backend API, database and frontend — all owned end to end",
    title: "Multi-Vendor Marketplace",
    subtitle: "Product listings, orders and seller dashboards",
    body: "A marketplace with product listings, order management and individual dashboards for each seller.",
    points: ["Owned the backend API design, database schema and full frontend implementation", "Refactored the query-heavy schema to reduce checkout latency by ~40%"],
    tools: ["Next.js", "Laravel", "MySQL"],
  },
];

export default journey;
