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
    'Computer Science and Business Systems undergraduate with a builder-first track record across real-time 6-DOF flight simulation, full-stack AI agent platforms, production React frontends, client-side computer vision, and embedded DSP on ESP32-S3. Focused on architecting and shipping end-to-end systems under tight hackathon and engineering deadlines.',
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
    id: 'vrodh',
    index: '01',
    name: 'VRODH',
    tagline: '6-DOF STOBAR Carrier Recovery Simulator & Predictive ACLS',
    context: 'Aerospace & Real-Time Simulation',
    repoOwner: 'vvvdnt',
    repoName: 'VRODH',
    repoUrl: 'https://github.com/vvvdnt/VRODH',
    metrics: '60 Hz JSBSim core · 100% SS5 Wire #2/#3 capture · 76.6% lower dispersion',
    bullets: [
      'Engineered a 60 Hz FastAPI + WebSocket simulation core integrating JSBSim 6-DOF fighter dynamics, PI+D Fly-By-Wire control, Sea State 3–5 deck kinematics, 4-wire arrestment physics, and a perspective-projected HTML5 Canvas Fighter HUD / IFLOLS meatball with an automated 5-phase LSO grader.',
      'Built an intercept-time predictive Deck-Motion Compensation (ACLS) controller validated across 300 paired 6-DOF approaches, raising Sea State 5 Wire #2/#3 capture from 56.0% to 100.0%, cutting touchdown dispersion (σs) by 76.6% (12.05 m → 2.82 m), and nearly tripling worst-case ramp clearance (+0.78 m → +2.20 m).',
    ],
    stack: ['Python', 'JSBSim', 'FastAPI', 'WebSockets', 'React', 'TypeScript', 'HTML5 Canvas', 'NumPy', 'SciPy'],
    fallbackReadme:
      '# VRODH\n\nReal-time 6-DOF STOBAR carrier recovery simulator modeling naval fighter approaches onto an INS Vikrant-class pitching flight deck across Sea States 3–5, pairing a 60 Hz FastAPI + JSBSim backend with an HTML5 Canvas Fighter HUD, automated 5-phase LSO grader, and predictive ACLS benchmark.',
  },
  {
    id: 'vegank',
    index: '02',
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
    index: '03',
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
    index: '04',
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
    index: '05',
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
    index: '06',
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
]

export const SKILLS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript (ES6+)', 'C++17', 'C', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frontend & Web',
    items: ['React 18/19', 'Vite', 'React Router v6', 'Context API', 'Tailwind CSS', 'HTML5 Canvas', 'Leaflet', 'Recharts', 'Framer Motion'],
  },
  {
    label: 'Backend & AI',
    items: ['FastAPI', 'WebSockets', 'JSBSim', 'SQLAlchemy', 'Pydantic', 'SQLite', 'NumPy', 'SciPy', 'Shapely', 'Pandas', 'ReportLab', 'MediaPipe (WASM)', 'GitHub REST API'],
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
    title: 'Frontend Engineer Internship (Certificate of Achievement)',
    issuer: 'SkillMe',
    date: 'Nov 23 – Dec 23, 2026',
    credentialId: 'SM-ADEE-94D8-3A34',
  },
  {
    title: 'Machine Learning Essentials for Business & Technical Decision Makers',
    issuer: 'AWS Training & Certification',
    date: 'Dec 17, 2026',
  },
  {
    title: 'AI for Product Managers',
    issuer: 'Product Space',
    date: 'Dec 16, 2026',
    credentialId: 'PSCERT-C-0Z3150',
  },
  {
    title: 'Agentware 2026 (72-Hour Agent Hackathon)',
    issuer: 'Hackathon Raptors',
    date: 'Nov 27–30, 2026',
    credentialId: 'AW-2026-526-16C3',
  },
  {
    title: "Agentic AI Hackathon '26",
    issuer: 'Product Space',
    date: 'Nov 24, 2026',
    credentialId: 'PSCERT-E100188G170428',
  },
  {
    title: 'GITVERSE: Hands-On Git & GitHub Workshop',
    issuer: 'Microsoft Student Ambassadors',
    date: 'Oct 10, 2026',
  },
]