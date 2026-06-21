import { Code2, Smartphone, Cpu, ShieldCheck, Palette, Layers, FileText, Database, Bot, Megaphone, TrendingUp } from 'lucide-react';

export const projectsData = {
  // --- WEB DEVELOPMENT ---
  "nexus-ecommerce": {
    id: "nexus-ecommerce",
    title: "Nexus E-Commerce Platform",
    category: "Web Development",
    icon: Code2,
    shortDescription: "A high-performance modular e-commerce storefront designed for scale. Featuring sub-100ms load times, headless catalogs, and serverless payment streams.",
    description: "In the modern digital landscape, millisecond latency translates directly to lost revenue. Nexus is our signature headless commerce engine designed to achieve near-instantaneous page paint speeds. By decoupling the presentation layer from backend systems, Nexus allows catalog updates and price syncs to occur asynchronously without throttling client load times.",
    technologies: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS", "Stripe API"],
    challenge: "Handling real-time inventory adjustments and high-concurrency cart checkouts during traffic spikes (such as flash sales) without database saturation.",
    solution: "Implemented an edge-cached static generation strategy with a memory-cached queue layer in Redis. Catalog listings are completely statically generated at the edge, while real-time transactions are piped through a microservice queue to ensure database writes are throttled safely.",
    features: [
      "Headless CMS integration with localized edge-rendering",
      "Sub-100ms global load speeds via distributed CDNs",
      "Serverless checkout logic utilizing secure Stripe API integrations",
      "Dynamic price conversions supporting multiple fiat and digital systems"
    ]
  },
  "zenith-agency-portfolio": {
    id: "zenith-agency-portfolio",
    title: "Zenith WebGL Portfolio Studio",
    category: "Web Development",
    icon: Palette,
    shortDescription: "A premium design portfolio showcasing immersive WebGL-powered 3D structures, micro-interactions, and custom shader transitions for creative agencies.",
    description: "Zenith is an immersive digital portfolio built to showcase creative work with cinematic fidelity. Leveraging GPU-accelerated canvas components, the website provides lag-free WebGL interactions and seamless transitions that respond fluidly to scroll gestures.",
    technologies: ["React", "Three.js", "WebGL", "Framer Motion", "Vite", "GSAP"],
    challenge: "Maintaining a smooth 60fps frame rate on mobile and lower-spec devices while rendering complex 3D shader meshes and tracking scroll vectors.",
    solution: "Built a customized render loop using requestAnimationFrame that automatically scales mesh complexity and texture resolution down dynamically when framerates drop below 55fps.",
    features: [
      "Custom vertex and fragment shader scroll warp effects",
      "Dynamic camera tracking mapping smooth scroll coordinates",
      "Responsive responsive typography with clean CSS variables",
      "Preloaded asset pipeline managing heavy texture loads asynchronously"
    ]
  },
  "horizon-saas-portal": {
    id: "horizon-saas-portal",
    title: "Horizon Analytics SaaS Portal",
    category: "Web Development",
    icon: Layers,
    shortDescription: "A sleek multi-tenant SaaS analytics panel processing real-time system metrics, financial indicators, and user funnel telemetry.",
    description: "Horizon is a comprehensive enterprise dashboard that translates telemetry data streams into actionable graphics. Using secure client partitions, Horizon allows multi-tenant organizations to monitor team workloads, active sessions, and payment conversions on a clean visual canvas.",
    technologies: ["Next.js", "React", "Chart.js", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    challenge: "Aggregating millions of incoming telemetry events per hour and updating complex chart vectors in the client UI without causing layout freezes.",
    solution: "Leveraged Web Workers to process data summaries off the main execution thread, delivering optimized JSON structures directly to React hooks for instant rendering.",
    features: [
      "Real-time chart rendering with responsive layout grids",
      "Multi-tenant auth partitions utilizing secure JSON Web Tokens",
      "Custom reports exporter support for PDF, Excel, and CSV logs",
      "Lightweight styling tokens matching clean modern guidelines"
    ]
  },

  // --- MOBILE ENGINEERING ---
  "vessel-logistics-app": {
    id: "vessel-logistics-app",
    title: "Vessel Logistics Suite",
    category: "Mobile Engineering",
    icon: Smartphone,
    shortDescription: "A cross-platform React Native app built to track, organize, and optimize international logistics workflows, supporting millions of active parcels.",
    description: "Vessel Logistics is a enterprise mobile system connecting warehouse managers, field couriers, and clients. The application is built to handle geographic tracking and barcode scanning workflows in real-time. It operates as the frontline tool for shipping dispatch teams worldwide.",
    technologies: ["React Native", "Firebase", "AWS", "Google Maps API", "TypeScript"],
    challenge: "Ensuring field couriers can scan packages and register delivery updates in remote, low-network coverage areas without losing critical offline manifests.",
    solution: "Developed a robust local SQLite write-ahead logging database. Scanned packets are queued locally with timestamp signatures and automatically synced to AWS DynamoDB via background threads when a cellular handshake is re-established.",
    features: [
      "Offline-first manifest caching with delta sync synchronization",
      "Real-time geographic courier routing using Google Maps API",
      "High-speed barcode scanner scanning with camera calibration",
      "Dynamic push notification sync alerts for dispatch adjustments"
    ]
  },
  "pulse-biometric-sync": {
    id: "pulse-biometric-sync",
    title: "Pulse Health & Biometrics App",
    category: "Mobile Engineering",
    icon: Smartphone,
    shortDescription: "A high-performance biometric tracker syncing data from smart wearables offline and projecting health score graphs.",
    description: "Pulse bridges consumer health trackers with unified data profiles. Designed to establish bluetooth handshakes with leading smartwatches, Pulse processes heart rate streams, sleeping cycles, and daily steps to formulate personalized health score reports.",
    technologies: ["React Native", "Bluetooth BLE API", "SQLite", "Tailwind CSS", "Node.js"],
    challenge: "Handling continuous raw Bluetooth data streams without draining mobile device battery levels or blocking background processing.",
    solution: "Developed native Swift and Kotlin bridge routines that process raw sensor inputs in low-power OS modules, only dispatching aggregated data to the React Native thread once every minute.",
    features: [
      "Low-energy Bluetooth sensor syncing supporting industry wearable protocols",
      "Local offline data vault with hardware-level AES-256 encryption",
      "Fluid animated progress rings mapping target biometrics",
      "Custom medical report builder formatted for physician export"
    ]
  },
  "orbit-community-app": {
    id: "orbit-community-app",
    title: "Orbit Localized Community App",
    category: "Mobile Engineering",
    icon: Smartphone,
    shortDescription: "A modern geo-fenced social application displaying real-time events, community boards, and local merchant offers.",
    description: "Orbit is built to revitalize neighborhood commerce. By geo-fencing client connections, Orbit highlights upcoming block initiatives, community announcements, and neighborhood flash discounts within a clean, map-centric interface.",
    technologies: ["Flutter", "Dart", "Firebase", "Google Maps API", "Node.js"],
    challenge: "Rendering thousands of highly active localized pins on the map view concurrently without slowing down viewport drag animations.",
    solution: "Created a spatial clustering algorithm that groups nearby pins dynamically as the user zooms out, preventing excessive web requests and keeping markers under 100 on the active canvas.",
    features: [
      "Geo-fenced push alerts using client location coordinates",
      "Real-time localized chat channels powered by WebSockets",
      "Integrated ticket booking systems supporting local events",
      "Premium dark mode styling matching tech system palettes"
    ]
  },

  // --- ENTERPRISE SOFTWARE ---
  "apex-erp-automation": {
    id: "apex-erp-automation",
    title: "Apex ERP System",
    category: "Enterprise Software",
    icon: Cpu,
    shortDescription: "An enterprise resource planning platform integrating sales pipelines, inventory, payroll, and intelligent automation routines to eliminate human errors.",
    description: "Apex ERP is designed to serve as the unified operational core of middle-market enterprises. It consolidates ledger accounting, supplier invoice chains, employee payroll, and production assets. By wrapping the core data structures with automated triggers, Apex acts autonomously to reconcile invoices and adjust inventory thresholds.",
    technologies: ["Python", "Express.js", "PostgreSQL", "Zapier APIs", "Docker", "REST APIs"],
    challenge: "Managing thousands of incoming supplier invoices arriving in different document structures, and automating their ingestion into the ledger.",
    solution: "Built a Python-based worker pipeline that intercepts incoming emails, extracts PDF invoices, runs Optical Character Recognition (OCR), and classifies transaction categories. Valid invoices are automatically entered into the database, leaving only discrepancies for human review.",
    features: [
      "Automated invoice scanning and ledger ingestion",
      "Real-time inventory reconciliation with dynamic restock flags",
      "Multi-ledger financial tracking with compliance check routines",
      "Zapier & webhook triggers for legacy platform integrations"
    ]
  },
  "corehr-compliance-hub": {
    id: "corehr-compliance-hub",
    title: "CoreHR Lifecycle Suite",
    category: "Enterprise Software",
    icon: FileText,
    shortDescription: "A secure HR manager tracking employee contracts, automated onboarding checklists, and strict security compliance logs.",
    description: "CoreHR is built to bring organization to enterprise HR pipelines. From recruiting checklists to annual policy signature reviews, CoreHR secures sensitive data and schedules automated alerts for document renewals.",
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "AWS S3"],
    challenge: "Securing highly sensitive personal files while allowing quick document searching and review workflows for administrative teams.",
    solution: "Applied file chunking with dynamic AWS S3 key rotation, combined with row-level security parameters in PostgreSQL to block unauthorized document views.",
    features: [
      "Role-based document access controls with active audit logs",
      "Automated policy signature checks sending recurring renewal alerts",
      "Custom onboarding checklists triggered instantly per new hire",
      "Modern clean portal designed to simplify administrative workloads"
    ]
  },
  "atlas-supply-chain": {
    id: "atlas-supply-chain",
    title: "Atlas Global Supply Chain Ledger",
    category: "Enterprise Software",
    icon: Database,
    shortDescription: "A secure asset ledger mapping trade route logistics, custom regulations, and real-time inventory levels across continents.",
    description: "Atlas is a comprehensive supply chain coordinator providing deep visibility into international freight lanes. It processes customs documents, port delays, and warehouse logs into a single visual command center.",
    technologies: ["Go", "React", "PostgreSQL", "Docker", "REST APIs", "Kubernetes"],
    challenge: "Handling conflicting shipment status logs received asynchronously from overseas maritime ports without ledger corruption.",
    solution: "Designed a linear event sourcing model that stamps all logs chronologically and logs status revisions as distinct audit entries rather than direct row overwrites.",
    features: [
      "Event-sourced ledger securing historical shipping changes",
      "Custom dashboards showing active ocean cargo vectors",
      "Automated shipping invoice validation matching cargo tallies",
      "Flexible webhook connections supporting global customs APIs"
    ]
  },

  // --- AI & AUTOMATION ---
  "nova-autonomic-dashboard": {
    id: "nova-autonomic-dashboard",
    title: "Nova Infrastructure Suite",
    category: "AI & Automation",
    icon: ShieldCheck,
    shortDescription: "An autonomic cloud infrastructure management dashboard that monitors load spikes and auto-heals server clusters dynamically.",
    description: "Nova acts as an intelligent layer above infrastructure clusters. By actively querying CPU metrics, memory logs, and inbound request gradients, Nova automatically detects scaling requirements and adjusts node thresholds pre-emptively.",
    technologies: ["AWS", "Docker", "Python", "GitHub Actions", "Redis"],
    challenge: "Scaling backend worker pools quickly enough to absorb rapid inbound connection floods before servers hit CPU saturation and drop connections.",
    solution: "Created a predictive monitoring script in Python that analyzes socket queue growth rates rather than simple average CPU utilization. If the gradient rises steeply, Nova spins up nodes in parallel, scaling clusters ahead of peak load spikes.",
    features: [
      "Predictive load scaling logic mapping socket gradients",
      "Infrastructure visual dashboard tracking CPU/Memory health",
      "Automated server teardowns during low idle periods to reduce cost",
      "Continuous deployment triggers hooked to GitHub Actions pipelines"
    ]
  },
  "sentient-llm-support": {
    id: "sentient-llm-support",
    title: "Sentient LLM Database Agent",
    category: "AI & Automation",
    icon: Bot,
    shortDescription: "An automated enterprise support agent translating customer messages into safe SQL database queries to retrieve orders.",
    description: "Sentient is an AI integration layer that connects support workflows with active system databases. Using secure LLM parsing, it translates human questions like 'where is my latest shipment' into clean, safe queries to fetch tracking logs.",
    technologies: ["Python", "FastAPI", "LangChain", "OpenAI API", "PostgreSQL"],
    challenge: "Preventing SQL injection attacks and database query leakage from natural language inputs processing directly on live records.",
    solution: "Created a strict database sandboxing layer with read-only database connections and an intermediate query schema compiler that validates SQL grammar before execution.",
    features: [
      "Read-only query parser executing inside isolated security shells",
      "Dynamic prompt routing forwarding complex cases to human support",
      "Automated translation supporting common international sales languages",
      "Sleek support agent dashboard tracking conversation histories"
    ]
  },
  "flowauto-file-parsing": {
    id: "flowauto-file-parsing",
    title: "FlowAuto Document Ingest Engine",
    category: "AI & Automation",
    icon: Cpu,
    shortDescription: "A serverless file processing pipeline running OCR models to parse, classify, and sort incoming business documents automatically.",
    description: "FlowAuto is a hands-free document router. It coordinates OCR engines and custom classifications to process mixed uploads (receipts, lease agreements, email templates) and dispatch clean JSON metrics to legacy platforms.",
    technologies: ["AWS Lambda", "Python", "Amazon S3", "Tesseract OCR", "REST APIs"],
    challenge: "Processing heavy image uploads in low-resource serverless contexts without hitting script execution timeouts.",
    solution: "Built an asynchronous micro-batch pipeline that breaks multi-page uploads into separate single-page jobs, executing them in parallel across concurrent Lambda functions.",
    features: [
      "Parallel serverless document parsing scaling up dynamically",
      "Automated JSON metadata extraction with confidence scores",
      "Custom classification rules sorting folders based on text keywords",
      "Lightweight webhook integrations broadcasting processed results"
    ]
  },
  
  // --- DIGITAL MARKETING ---
  "pulsar-seo-campaign": {
    id: "pulsar-seo-campaign",
    title: "Pulsar Global SEO Scaling",
    category: "Digital Marketing",
    icon: TrendingUp,
    shortDescription: "A multi-market organic search dominance strategy driving a 300% increase in inbound qualified leads for international enterprises.",
    description: "In competitive enterprise SaaS and technology markets, paid media acquisition costs scale unsustainably. The Pulsar project focused on establishing clean organic search dominance by optimizing site architectures, implementing granular structured schema models, and generating semantic content hubs designed to capture long-tail technical intent.",
    technologies: ["Google Analytics", "SEMrush", "Schema Markup", "Next.js", "Contentful CMS"],
    challenge: "Overcoming stagnant search rankings across localized international subdomains and migrating index equity safely without losing active organic traffic.",
    solution: "Executed a comprehensive technical audit, optimized crawl budgets, and structured a localized subfolder architecture with dynamic hreflang maps. Built interactive server-rendered pages and injected custom JSON-LD schema layers across all product and resource categories.",
    features: [
      "Dynamic JSON-LD structured schema engine optimizing crawl indexation",
      "Automated hreflang alignment maps managing multi-region content routing",
      "Custom performance dashboards displaying real-time search query positioning",
      "Semantic keyword hubs grouping related high-intent queries automatically"
    ]
  },
  "apex-ad-funnels": {
    id: "apex-ad-funnels",
    title: "Apex High-Conversion PPC Engine",
    category: "Digital Marketing",
    icon: Megaphone,
    shortDescription: "An omnichannel paid acquisition framework optimizing landing pages and ad targeting to lower acquisition costs by 45%.",
    description: "The Apex PPC engine was designed to maximize return on ad spend (ROAS) across competitive search and social channels. By combining automated ad delivery models with ultra-fast, tailored landing experiences, the campaign reduced budget leakage and accelerated the conversion pipeline from click to qualified lead.",
    technologies: ["Meta Ads Manager", "Google Ads", "Zapier", "Webflow", "Hotjar", "Google Tag Manager"],
    challenge: "High customer acquisition costs (CAC) and poor post-click conversion rates due to generic landing page layouts.",
    solution: "Developed highly targeted, single-purpose landing page variants mapped dynamically to search intent keywords. Implemented real-time conversion API links to feedback performance events to Meta and Google algorithm models for precision optimization.",
    features: [
      "Dynamic search keyword alignment matching copy to individual ads",
      "Conversion API pipelines syncing offline sales records with ad platforms",
      "Automated A/B split-testing tracking scroll-depth and heatmaps",
      "Sleek fast-loading visual storefronts capturing user interactions"
    ]
  }
};
