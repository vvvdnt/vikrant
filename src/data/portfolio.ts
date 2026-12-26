export interface ProjectItem {
  id: string
  index: string
  name: string
  tagline: string
  context: string
  repoOwner: string
  repoName: string
  repoUrl: string
  liveUrl?: string
  metrics: string
  bullets: string[]
  stack: string[]
  fallbackReadme: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface CredentialItem {
  title: string
  issuer: string
  date: string
  credentialId?: string
}

export const PROFILE = {
  codename: 'VIKRANT',
  name: 'Vedant Divekar',
  headline: 'B.Tech CSBS Undergrad — Officially a student, mostly just building cool stuff.',
  location: 'Mumbai, Maharashtra',
  email: 'vedantkd2007@gmail.com',
  github: 'https://github.com/vvvdnt',
  linkedin: 'https://www.linkedin.com/in/vvvdnt/',
  resumePdfPath: '/resume.pdf',
  summary:
    'Computer Science and Business Systems undergraduate with a builder-first track record across full-stack AI agent platforms, production React frontends, client-side computer vision, and real-time embedded DSP on ESP32-S3. Focused on architecting and shipping end-to-end systems under tight hackathon and engineering deadlines.',
}

export const EXPERIENCE = {
  role: 'Frontend Engineering Virtual Intern',
  company: 'SkillMe',
  deliverable: 'Vulcan Armory',
  bullets: [
    'Engineered a production-ready React 18 & Vite e-commerce storefront with dynamic multi-page routing (/product/:id, /checkout), centralized Context API cart state, and automatic localStorage persistence.',
    'Integrated live JSON API inventory fetching with resilient loading/error handling, real-time catalog search and category filtering, and regex-validated checkout pipelines (10-digit phone & 6-digit pincode).',
  ],
}

export const EDUCATION = {
  degree: 'B.Tech in Computer Science & Business Systems (CSBS)',
  institution: 'Ramrao Adik Institute of Technology (RAIT), D.Y. Patil University',
  location: 'Navi Mumbai',
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vegank',
    index: '01',
    name: 'VEGANK',
    tagline: 'Zero-Hardware Highway Speed-Trap Auditor & Perceptual Calming Generator',
    context: 'Safer Speeds Hackathon',
    repoOwner: 'vvvdnt',
    repoName: 'vegank',
    repoUrl: 'https://github.com/vvvdnt/vegank',
    metrics: '>96% cheaper than ₹10L radar gantries · ~₹21k–36k/site',
    bullets: [
      'Built a zero-API-key geospatial physics pipeline ingesting OpenStreetMap (OSRM/Overpass) and Copernicus DEM elevation data, applying 15m resampling, Gaussian smoothing, IRC:73 safe-speed bands, and Lamm’s ΔV85 kinematic model across NH-66, NH-16, and NH-48.',
      'Engineered a ReportLab PDF generator auto-producing to-scale IRC:35-2015 logarithmic optical speed-bar layouts and PWD BOQs, paired with a live React/Leaflet/Recharts corridor scanner.',
    ],
    stack: ['Python', 'FastAPI', 'NumPy', 'SciPy', 'Shapely', 'ReportLab', 'React', 'Leaflet', 'Recharts'],
    fallbackReadme:
      '# VEGANK\n\nZero-hardware highway design-consistency auditor detecting geometry speed-traps across Indian National Highways using free OpenStreetMap and Copernicus DEM data, generating to-scale IRC:35-2015 PWD engineering PDFs.',
  },
  {
    id: 'vektar',
    index: '02',
    name: 'VEKTAR',
    tagline: 'Volumetric Surgical Navigator · Client-Side Computer Vision',
    context: 'Touchless Medical Imaging HUD',
    repoOwner: 'vvvdnt',
    repoName: 'vektar-surgical-navigator',
    repoUrl: 'https://github.com/vvvdnt/vektar-surgical-navigator',
    liveUrl: 'https://vvvdnt.github.io/vektar-surgical-navigator/',
    metrics: '21 3D hand landmarks · 4.0x pinch zoom · 100% local WASM',
    bullets: [
      'Built a zero-hardware browser interface using Google MediaPipe Hands (WebAssembly) to turn any standard webcam into a spatial medical scan controller.',
      'Tracks 21 3D hand landmarks locally in browser memory for 4.0x pinch-to-magnify, spatial panning, and closed-fist inverted high-contrast toggles on axial brain MRIs with zero server uploads.',
    ],
    stack: ['HTML5', 'CSS3', 'ES6 JavaScript', 'MediaPipe Hands (WASM)', 'Canvas HUD'],
    fallbackReadme:
      '# VEKTAR :: Volumetric Surgical Navigator\n\nZero-hardware, browser-native touchless cranial imaging interface powered by real-time MediaPipe Hands WebAssembly tracking.',
  },
  {
    id: 'vonix',
    index: '03',
    name: 'VONIX',
    tagline: 'Real-Time Embedded Acoustic TDOA Radar on ESP32-S3',
    context: 'ESP32-S3 & C++17 DSP',
    repoOwner: 'vvvdnt',
    repoName: 'Vonix',
    repoUrl: 'https://github.com/vvvdnt/Vonix',
    metrics: '180° TDOA radar · 48 kHz dual-I2S · 30% confidence fail-safe',
    bullets: [
      'Modernized dual-INMP441 MEMS microphone capture to ESP-IDF 5.x/6.x driver/i2s_std.h for 180° normalized cross-correlation localization with a 30% low-confidence noise fail-safe.',
      'Built a non-blocking 400 kHz I2C SSD1306 OLED compass dial, directional LEDs, distinct piezo alerts, and an interactive Wokwi hardware-in-the-loop simulator bench.',
    ],
    stack: ['C++17', 'ESP32-S3', 'ESP-IDF 5.x/6.x', 'I2S/I2C', 'PlatformIO', 'Wokwi HIL'],
    fallbackReadme:
      '# VONIX\n\nReal-time embedded acoustic Time Difference of Arrival (TDOA) radar on ESP32-S3 driving a 180° SSD1306 OLED compass dial, directional LEDs, and piezo alerts.',
  },
  {
    id: 'monetra',
    index: '04',
    name: 'MONETRA',
    tagline: 'Financial Intelligence & Living Money Model',
    context: "Agentic AI Hackathon '26 · Product Space",
    repoOwner: 'vvvdnt',
    repoName: 'Monetra',
    repoUrl: 'https://github.com/vvvdnt/Monetra',
    metrics: '11 modules · CSV/PDF/UPI SMS ingestion · Offline-resilient coach',
    bullets: [
      'Engineered zero-credential CSV, PDF, and Indian banking/UPI SMS parsers paired with a persistent correction-and-learning loop that harmonizes historical and future records automatically.',
      'Built a real-time Living Money Model cash-flow engine, interactive What-If scenario stress-tester, subscription price-hike/underutilization auditor, and context-aware AI Finance Coach.',
    ],
    stack: ['React 19', 'TypeScript', 'FastAPI', 'SQLite', 'Pandas', 'PyPDF', 'Recharts'],
    fallbackReadme:
      '# MONETRA\n\nIntelligent personal finance platform powered by a Living Money Model, automated correction rules, multi-format statement/SMS ingestion, and What-If simulation.',
  },
  {
    id: 'forgex',
    index: '05',
    name: 'ForgeX',
    tagline: 'Autonomous AI Developer Workflow Platform',
    context: 'Agentware 72-Hour Hackathon',
    repoOwner: 'vvvdnt',
    repoName: 'ForgeX',
    repoUrl: 'https://github.com/vvvdnt/ForgeX',
    metrics: '5 autonomous agents · Sandboxed pytest · Per-user JWT isolation',
    bullets: [
      'Built an autonomous engineering platform automating code review, read-only GitHub PR diff triage, failed-build log diagnosis, sandboxed pytest/unittest/jest generation, and on-call incident triage.',
      'Implemented JWT/bcrypt authentication, strict per-user SQLite/SQLAlchemy isolation, backend-secured GitHub PAT integration, and live 7-day execution analytics via Recharts.',
    ],
    stack: ['React 18', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Groq API', 'GitHub REST API'],
    fallbackReadme:
      '# ForgeX\n\nAutonomous AI developer workflow platform automating code review, PR analysis, build log diagnosis, sandboxed test generation, and incident triage.',
  },
  {
    id: 'vulcan-armory',
    index: '06',
    name: 'Vulcan Armory',
    tagline: 'Production E-Commerce Storefront for Tactical Gear',
    context: 'SkillMe Frontend Virtual Internship',
    repoOwner: 'vvvdnt',
    repoName: 'Vulcan-Armory',
    repoUrl: 'https://github.com/vvvdnt/Vulcan-Armory',
    metrics: 'Context API state · localStorage sync · Regex checkout pipeline',
    bullets: [
      'Architected a routed React 18 & Vite storefront with dynamic asset detail pages (/product/:id), centralized CartContext state, and automatic cross-session localStorage persistence.',
      'Implemented dynamic JSON inventory fetching, live search/category catalog filtering, and controlled regex-validated checkout with randomized order clearance IDs.',
    ],
    stack: ['React 18', 'Vite', 'React Router v6', 'Context API', 'CSS Grid / Flexbox'],
    fallbackReadme:
      '# Vulcan Armory\n\nHigh-contrast dark monochrome e-commerce storefront built with React 18, Vite, React Router v6, and Context API with localStorage cart persistence.',
  },
]

export const SKILLS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript (ES6+)', 'C++17', 'C', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frontend & Web',
    items: ['React 18/19', 'Vite', 'React Router v6', 'Context API', 'Tailwind CSS', 'Leaflet', 'Recharts', 'Framer Motion'],
  },
  {
    label: 'Backend & AI',
    items: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'SQLite', 'NumPy', 'SciPy', 'Shapely', 'Pandas', 'ReportLab', 'MediaPipe (WASM)', 'GitHub REST API'],
  },
  {
    label: 'Embedded & Tools',
    items: ['ESP32-S3', 'ESP-IDF 5.x/6.x (I2S/I2C)', 'PlatformIO', 'Wokwi HIL', 'Git', 'GitHub', 'Pytest', 'Linux'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['Cloudflare Workers', 'Cloudflare D1', 'Terraform (IaC)', 'GitHub Actions (CI/CD)'],
  },
]

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'AI for Product Managers',
    issuer: 'Product Space',
    date: 'Dec 16, 2026',
    credentialId: 'PSCERT-C-0Z3150',
  },
  {
    title: 'Agentware 2026 (72-Hour Hackathon)',
    issuer: 'Hackathon Raptors',
    date: 'Nov 27–30, 2026',
    credentialId: 'AW-2026-526-16C3',
  },
  {
    title: "Agentic AI Hackathon '26",
    issuer: 'Product Space',
    date: 'Nov 24, 2026',
    credentialId: 'PSCERT-E1001886170428',
  },
  {
    title: 'GITVERSE: Hands-On Git & GitHub Workshop',
    issuer: 'Microsoft Student Ambassadors',
    date: 'Oct 10, 2026',
  },
]