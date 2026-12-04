import type { Project } from "./types";

const projects: Project[] = [
  {
    title: "LSPP 306 - Tourism Professional Certification & Paperless Assessment System",
    description: `LSPP Tiga Puluh Juni (LSPP 306) is a professional certification body (Lembaga Sertifikasi Profesi) for the tourism industry. Beyond a public website, I built a complete paperless assessment system that digitizes the entire certification process between candidates (asesi) and assessors (asesor) — no more printed forms.

📝 Key Features:

Paperless Assessment – Candidates and assessors complete the whole competency assessment flow online, from application and self-assessment to evaluation and results.
Certification Registration – Applicants sign up, choose a certification scheme and register for upcoming assessment schedules.
Online Payments – Certification fees paid securely through the DOKU payment gateway.
Admin Dashboard – A central dashboard for admins to manage applicants, assessors, schemes, schedules, payments and website content.
Public Website – Certification info, event calendar, news, gallery and FAQ, available in Indonesian and English.

🔧 My Role:
As the Fullstack Developer, I designed and built the whole platform end to end:

Frontend: Built with Next.js for a fast, responsive experience for applicants, assessors and admins.
Backend: Developed with Laravel, handling the assessment workflow, user roles, schedules and business logic.
Payment Integration: Integrated DOKU for secure online certification payments.
Deployment: Containerized with Docker for consistent, reliable deployment.

The system turns a paper-heavy certification process into a smooth digital journey for candidates, assessors and the LSPP 306 team.`,
    image: "/images/lspp306.png",
    tagline: "A paperless assessment system connecting tourism candidates and assessors — from sign-up to certificate.",
    role: "Fullstack Developer",
    stack: ["Next.js", "Laravel", "DOKU", "Docker"],
    category: "Web Application",
    size: "large",
    link: "https://www.lspp306.com/id",
  },
  {
    title: "JDIH - Ministry of Agriculture Republic of Indonesia",
    description: `JDIH (Jaringan Dokumentasi dan Informasi Hukum) is the legal documentation and information network of the Indonesian Ministry of Agriculture, managed by its Legal Bureau. The portal gives the public open access to the ministry's regulations and legal documents.

⚖️ Key Features:

Regulation Search – A prominent search bar with advanced filters by regulation type, theme and year.
Legal Document Catalog – Regulations, court rulings (Putusan), monographs and legal articles.
Law-Making Documents – Legislative programs, drafts, academic papers, legal studies, deliberation records and analysis & evaluation.
Statistics & Public Service – Document statistics charts, visitor counters and a public satisfaction survey (IKM).
Contributor Dashboard – A dedicated dashboard where contributors upload and publish the latest legal documents.
Role-Based Access Control – Multiple user roles (such as admin and contributors), each with its own permissions for managing documents and content.

🔧 My Role:
As the Fullstack Developer, I was responsible for building and deploying the portal:

Frontend: Built with Next.js for a clean, modern and fast interface.
Backend: Developed with Laravel to manage legal documents, categories, metadata and search, plus a multi-role access system for the admin and contributor dashboards.
Deployment: Containerized with Docker and deployed on a VPS server.

The redesigned portal makes thousands of legal documents easier to find, with a clean, modern interface that fits the ministry's identity.`,
    image: "/images/jdih.png",
    tagline: "Making a ministry's legal documents easy to search — with a multi-role dashboard for contributors to publish them.",
    role: "Fullstack Developer",
    stack: ["Next.js", "Laravel", "Docker", "VPS"],
    category: "Web Development",
    size: "large",
    link: "https://jdih.pertanian.go.id/",
  },
  {
    title: "KOLEKSI - Indonesian Electric Car Community",
    description: `KOLEKSI (Komunitas Mobil Elektrik Indonesia) is a community of electric vehicle enthusiasts and a member of IMI (Ikatan Motor Indonesia), with 400+ members across 26 cities. The platform serves as the community's digital hub for membership, education, events and the EV ecosystem.

⚡ Key Features:

Paid Membership Registration – New members sign up and pay their registration fee online through the YODU payment gateway.
Admin Dashboard – A central dashboard to manage members, events, news, content and the shop.
Financial Reports – Built-in reporting so the committee can track registration payments and community finances.
Community & Forum – Practical guides and a discussion forum for EV owners.
Events & Media – Activities, photo galleries, videos and news.
EV Ecosystem – An EV garage and a directory of public charging stations (SPKLU).
Online Shop – Products and accessories for electric vehicles.

🔧 My Role:
As the Fullstack Developer, I built the platform end to end:

Frontend: Built with Next.js for a fast, modern community experience.
Backend: Developed with Laravel as a REST API powering members, content, transactions and reporting.
Payment Integration: Integrated YODU for membership registration payments.

The platform gives KOLEKSI a single place to grow its community, run events and keep its finances transparent.`,
    image: "/images/koleksi.png",
    tagline: "A digital garage for Indonesia's EV community — paid membership, events, charging maps and financial reports.",
    role: "Fullstack Developer",
    stack: ["Next.js", "Laravel", "YODU", "REST API"],
    category: "Web Application",
    size: "large",
    link: "https://koleksi.club/",
  },
  {
    title: "PINTER - Integrated Investment Potential Map of Bogor Regency",
    description: `PINTER (Peta Potensi Investasi Terpadu) is the official investment-mapping platform of DPMPTSP Kabupaten Bogor, the regency's one-stop investment and licensing office. The platform presents geospatial datasets and visual insights so local and international investors can discover regional potential quickly and easily.

The platform has since been revamped with a fresh, modern interface centered on an interactive map.

🗺️ Key Features:

Interactive Investment Map – Geospatial layers for spatial planning (Pola Ruang), strategic regional areas (Kawasan Daerah Strategis), disaster-prone areas (Kawasan Rawan Bencana) and available land (Tanah Kosong).
Public Facility Overlays – Toggle markets, education, health, transportation, energy and other infrastructure directly on the map.
Content Hub – About, gallery and news sections to keep investors informed.
Multilingual – Language switcher for local and international audiences.

🔧 My Role:
As the Fullstack Developer, I handled both the frontend and backend of the revamp:

Backend: Powered by Strapi as a headless CMS, so the team can manage map data, news and gallery content with ease.
Frontend: Built with Next.js for a fast, responsive interface, with an interactive map powered by Leaflet.js.
GIS Integration: Geospatial layers and facility overlays rendered on the map for easy exploration.

This application helps the government present investment data in a more accessible and engaging format, supporting investors in identifying opportunities and promoting regional economic growth.`,
    image: "/images/pinter.png",
    tagline: "Mapping Bogor Regency's investment potential so opportunities are easy to spot.",
    role: "Fullstack Developer",
    stack: ["Next.js", "Strapi", "Leaflet.js", "GIS"],
    category: "Web Development",
    size: "large",
    link: "https://pinter.bogorkab.go.id/",
  },
  {
    title: "Roemi - Roemah Inspirit",
    description: `Roemah Inspirit (Roemi) works to strengthen Indonesia's civil society movements, acting as an ecosystem builder that connects people and organizations through meaningful communication and large-scale collaboration — captured in its motto "Connect, Collaborate, Change".

I built the organization's main website as a brand and storytelling platform.

✨ Key Sections:

Cerita Kami – The organization's story, mission and values.
Kolaboraya – A dedicated space for Roemi's flagship initiative for social change creators.
Galeri & Kreasi – Visual documentation and creative works from the community.
Cerita Perjalanan – Journey stories that bring the organization's impact to life.
Storytelling Fellowship – A gateway to Roemi's fellowship program.
Social Integration – Embedded Instagram feed to keep the content fresh.

🔧 My Role:
As the Fullstack Developer, I built the website end to end:

Frontend: Built with Next.js and Tailwind CSS for a vibrant, fast and responsive experience.
Backend: Powered by Strapi as a headless CMS, letting the Roemi team publish stories, galleries and programs on their own.

The result is a story-driven website that reflects Roemi's collaborative spirit and makes its programs easy to discover.`,
    image: "/images/roemahinspirit.png",
    tagline: "Connect, collaborate, change — a story-driven home for a civil society ecosystem builder.",
    role: "Fullstack Developer",
    stack: ["Next.js", "Strapi", "Tailwind CSS"],
    category: "Web Development",
    size: "large",
    link: "https://www.roemahinspirit.id/",
  },
  {
    title: "Kolaboraya - Roemah Inspirit",
    description: `I developed a modern and interactive landing page for Kolaboraya.id, an NGO focused on fostering collaboration through community-driven events and initiatives. The website was designed to deliver information about upcoming agendas, programs, and events in a visually engaging and dynamic way. Emphasizing clean UI, responsive design, and smooth interactions, the platform enhances user experience while effectively communicating the organization’s mission to participants and stakeholders.

🔧 My Role:
As the Fullstack Developer, I was responsible for building and deploying the entire web application.

Frontend: Built using the Next.js framework (React) for fast and optimized page rendering.
UI Design: Implemented with Tailwind CSS for a clean, responsive, and maintainable design system.
Deployment: Hosted and deployed using AWS to ensure performance, scalability, and reliability.

The website was designed to highlight key events, allow for real-time updates, and provide a user-friendly experience across devices. This project helped improve outreach and engagement for Kolaboraya's programs.`,
    image: "/images/kolaboraya.png",
    tagline: "Bringing community events to life, one scroll at a time.",
    role: "Fullstack Developer",
    stack: ["Next.js", "Tailwind CSS"],
    category: "Web Development",
    size: "large",
    link: "https://kolaboraya.id/",
  },
  {
    title: "Bank Jago - Revamped",
    description: `I contributed as a Frontend Developer in the website revamp project for Bank Jago, one of Indonesia’s leading digital banking platforms. The goal of this project was to redesign and modernize the website with a more dynamic and user-friendly interface, aligning with the bank’s digital-first branding.

🔧 My Role:

Developed and revamped multiple pages using Bootstrap for responsive and consistent design.
Collaborated with backend and design teams to implement dynamic layouts and UI components based on new design guidelines.
Integrated the frontend with Laravel Blade templates, ensuring clean and maintainable code structure.
This revamp helped enhance the overall user experience, improve content accessibility, and align the website’s design with Bank Jago’s innovative and forward-thinking image.`,
    image: "/images/jago.png",
    tagline: "Giving a digital-first bank a website that feels just as fresh.",
    role: "Frontend Developer",
    stack: ["Bootstrap", "Laravel Blade", "JavaScript"],
    category: "Web Development",
    size: "standard",
    link: "https://www.jago.com/",
  },
  {
    title: "Aksara App – Cultural Education & Indigenous Script Translator API",
    description: `I worked as a Backend Developer on Aksara App, a mobile and web-based application focused on Indonesian cultural education and indigenous script translation. Indonesia is home to hundreds of ethnic groups, each with its own language and script—Aksara App aims to preserve and promote this rich linguistic heritage.

🔧 Project Scope:
I was responsible for building the API Web Services that power the application's core features, including:

Translating between Latin characters and various traditional scripts (aksara) used across Indonesia.
Structuring multilingual content for cultural education modules based on regional data.
Managing user interactions, history, and saved translations through API endpoints.
🔧 My Role:
As the Backend Developer, I designed and implemented:

RESTful APIs using Node.js, built for scalability and fast response times.
Database schema and logic to support multiple scripts and language pairs.
Secure and clean API endpoints to be consumed by mobile and web clients.
This project supports cultural preservation through technology, enabling users—especially younger generations—to explore and engage with Indonesia’s diverse linguistic roots.`,
    image: "/images/aksaraapp.png",
    tagline: "The API that teaches Latin letters to speak Indonesia's ancient scripts.",
    role: "Backend Developer",
    stack: ["Node.js", "REST API", "Database Design"],
    category: "Web Service API",
    size: "standard",
    link: "#",
  },

  {
    title: "DFGN - Design Factory Global",
    description: `DFGN Website Revamp – Design Factory Global NetworkI was the Fullstack Developer for the complete revamp of the official website of DFGN (Design Factory Global Network) — a global innovation community initiated by Aalto University in Finland. The platform connects and informs a growing network of Design Factories from 25 countries around the world.
‍

The redesigned website features:

Global Network Overview – Showcasing partner institutions and their activities.
Events & Training – A central hub for upcoming events, workshops, and training opportunities.
Insights – A space for knowledge-sharing, where members can learn from each other through shared content and best practices.
Member Contributions – A feature allowing members to upload and display their own creative work and innovations.
🔧 My Role:
As a Fullstack Developer, I was responsible for both frontend and backend development:

Frontend: Built using Bootstrap, JavaScript, and GSAP to deliver smooth, modern animations and a responsive layout.
Backend: Powered by WordPress CMS for flexible content management, enabling the DFGN team to easily manage updates, events, and member content.
This project focused on delivering a modern, dynamic, and user-friendly platform that reflects the collaborative and innovative spirit of the global DFGN community.`,
    image: "/images/dfgn.png",
    tagline: "A home on the web for Design Factories across 25 countries.",
    role: "Fullstack Developer",
    stack: ["WordPress", "GSAP", "Bootstrap", "JavaScript"],
    featured: true,
    category: "Web Development",
    size: "large",
    link: "https://dfgn.org/",
  },
  {
    title: "Tokokangcuci - E commerce Website",
    description: `I developed a custom e-commerce platform for Tokokangcuci.com, a pioneer in the vehicle wash technology industry in Indonesia. The platform was designed to support the company's unique sales and customer structure, targeting a growing market in car and motorcycle washing businesses.

🔧 Key Features:

User Access Levels:
Guest Users – Can browse products and explore features without registration.
Members & Distributors – Access is granted via a custom registration and login system, tailored to the company’s operational structure, including vehicle wash location details.
Feasibility Calculator:
An interactive Business Feasibility Simulation Tool that allows users to compare projected profits using Tokokangcuci’s products versus competitors’ solutions.
E-commerce Capabilities:
Full online purchasing workflow, from product browsing to checkout and payment, integrated with Midtrans for secure and reliable transactions.
🔧 My Role:
As the Fullstack Developer, I was responsible for the full system architecture and development:

Backend: Built using CodeIgniter (PHP framework), with a custom database schema tailored to support multi-role user access and location-based registration logic.
Frontend: Developed with Bootstrap for a responsive, user-friendly UI.
Payment Integration: Implemented Midtrans for real-time payment processing.
This project provided Tokokangcuci with a scalable digital sales system that supports customer onboarding, distributor management, and operational insights—all within a tailored, performance-oriented platform.`,
    image: "/images/tokokangcuci.png",
    tagline: "A custom storefront built for the business of keeping vehicles shiny.",
    role: "Fullstack Developer",
    stack: ["CodeIgniter", "Bootstrap", "Midtrans"],
    category: "Web Development",
    size: "large",
    link: "https://www.tokokangcuci.com/",
  },
  {
    title: "Hijrstudio - Digital Creative Agency",
    description: `I developed the company profile website for Hijr Studio, a digital creative agency that provides innovative solutions in branding, design, and digital campaigns. The website was built with a strong focus on page speed optimization and SEO-friendly architecture, ensuring both performance and discoverability.

🔧 My Role:
As a Fullstack Developer, I handled both frontend and backend aspects of the project:

Frontend: Developed using Tailwind CSS for a clean and responsive layout, combined with GSAP to deliver smooth animations and engaging transitions.
Performance Optimization: Focused on image optimization, efficient asset loading, and minimal layout shifts to ensure fast page speed and better user experience.
SEO Optimization: Implemented proper meta tags, semantic HTML, and structured data to boost search visibility.
CMS: Integrated with WordPress as a content management system, using Yoast SEO to empower the client with easy-to-manage SEO tools.
The result is a visually compelling, highly performant, and search-optimized website that reflects the creative identity of Hijr Studio while ensuring long-term scalability and content flexibility.`,
    image: "/images/hijr.png",
    tagline: "A creative agency site tuned for speed, search and a little bit of flair.",
    role: "Fullstack Developer",
    stack: ["WordPress", "Tailwind CSS", "GSAP", "Yoast SEO"],
    category: "Web Development",
    size: "standard",
    link: "https://hijrstudio.com/",
  },
  {
    title: "HII - Landing Page Donation",
    description: `I developed a donation-focused landing page for an NGO committed to social impact through various community-driven programs. The website is designed to highlight each program’s mission and allow visitors to easily contribute through a streamlined donation process.

🎯 Objective:
To create a clear, user-friendly platform where donors can explore ongoing programs and make secure contributions.

🔧 My Role:
As the Fullstack Developer, I was responsible for building the complete system:

Backend: Developed using Laravel, handling program data, donation logic, and transaction records.
Frontend: Built with Bootstrap to ensure responsiveness and clean visual presentation.
Payment Integration: Implemented secure online donations using Midtrans, supporting real-time payments with various local methods.
This project helped the NGO increase transparency and accessibility for donors, ultimately improving engagement and fundraising effectiveness.`,
    image: "/images/cdh.png",
    tagline: "Turning good intentions into donations in just a few clicks.",
    role: "Fullstack Developer",
    stack: ["Laravel", "Bootstrap", "Midtrans"],
    category: "Web Development",
    size: "standard",
    link: "#",
  },
];

export default projects;
