import { useState } from 'react'
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectItem,
} from './data/portfolio'
import {
  BroadcastIcon,
  DocIcon,
  DownloadIcon,
  MailCheckIcon,
  MicroTile,
  PinIcon,
  RadarIcon,
  SendIcon,
} from './components/MicroIcons'
import { VisitorCounter } from './components/VisitorCounter'
import { ReadmeDrawer } from './components/ReadmeDrawer'

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <div className="min-h-screen bg-black text-neutral-200">
      {/* Top Edge Telemetry Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-900 bg-black/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="group inline-flex items-center gap-2.5">
            <MicroTile>
              <RadarIcon />
            </MicroTile>
            <div className="leading-tight">
              <span className="font-tech block text-xs font-semibold tracking-[0.28em] text-white">
                {PROFILE.codename}
              </span>
              <span className="font-tech block text-[10px] tracking-widest text-neutral-500">
                EDGE DOSSIER
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 font-tech text-xs tracking-wider text-neutral-400 md:flex">
            <a href="#projects" className="transition hover:text-white">
              PROJECTS
            </a>
            <a href="#experience" className="transition hover:text-white">
              EXPERIENCE
            </a>
            <a href="#skills" className="transition hover:text-white">
              STACK
            </a>
            <a href="#credentials" className="transition hover:text-white">
              CREDENTIALS
            </a>
          </nav>

          <VisitorCounter />
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        {/* Hero Section */}
        <section className="border-b border-neutral-900 pb-14">
          <div className="group mb-5 inline-flex items-center gap-2 font-tech text-xs tracking-widest text-neutral-400">
            <PinIcon />
            <span className="uppercase">{PROFILE.location}</span>
          </div>

          <h1 className="font-editorial text-5xl font-normal tracking-tight text-white sm:text-7xl">
            {PROFILE.name}
          </h1>

          <p className="font-editorial mt-4 max-w-3xl text-xl text-neutral-300 sm:text-2xl">
            {PROFILE.headline}
          </p>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            {PROFILE.summary}
          </p>

          {/* Action Bar with Dark Micro-Interaction Tiles */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePdfPath}
              download="Vedant_Divekar_Resume.pdf"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-neutral-800 bg-[#0b0b0b] py-1.5 pl-1.5 pr-4 font-tech text-xs tracking-wider text-white transition hover:border-neutral-500 hover:bg-[#121212]"
            >
              <MicroTile>
                <DownloadIcon />
              </MicroTile>
              <span>DOWNLOAD PDF</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-neutral-800 bg-[#0b0b0b] py-1.5 pl-1.5 pr-4 font-tech text-xs tracking-wider text-neutral-200 transition hover:border-neutral-500 hover:bg-[#121212] hover:text-white"
            >
              <MicroTile active={copiedEmail}>
                <MailCheckIcon copied={copiedEmail} />
              </MicroTile>
              <span>{copiedEmail ? 'EMAIL COPIED' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-neutral-800 bg-[#0b0b0b] py-1.5 pl-1.5 pr-4 font-tech text-xs tracking-wider text-neutral-200 transition hover:border-neutral-500 hover:bg-[#121212] hover:text-white"
            >
              <MicroTile>
                <SendIcon />
              </MicroTile>
              <span>GITHUB</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-neutral-800 bg-[#0b0b0b] py-1.5 pl-1.5 pr-4 font-tech text-xs tracking-wider text-neutral-200 transition hover:border-neutral-500 hover:bg-[#121212] hover:text-white"
            >
              <MicroTile>
                <SendIcon />
              </MicroTile>
              <span>LINKEDIN</span>
            </a>
          </div>
        </section>

        {/* Featured Projects (Ordered 01 - 06) */}
        <section id="projects" className="border-b border-neutral-900 py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-tech text-[11px] uppercase tracking-[0.25em] text-neutral-500">
                01 / SHIPPED SYSTEMS
              </span>
              <h2 className="font-editorial mt-1 text-3xl text-white sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <p className="font-tech text-xs text-neutral-500">
              CLICK &ldquo;READ README&rdquo; FOR LIVE GITHUB DOCS
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-800/90 bg-[#080808] p-6 transition-colors duration-200 hover:border-neutral-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-tech text-[11px] uppercase tracking-widest text-neutral-500">
                    <span>{project.index} // {project.context}</span>
                    {project.liveUrl && (
                      <span className="rounded border border-neutral-700 px-1.5 py-0.5 text-[10px] text-white">
                        LIVE
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial mt-3 text-2xl text-white sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-400">{project.tagline}</p>

                  <div className="mt-4 rounded-lg border border-neutral-900 bg-black px-3 py-2 font-tech text-[11px] text-neutral-300">
                    {project.metrics}
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-400">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="font-tech mt-0.5 text-xs text-neutral-600">→</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-neutral-900 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-neutral-800 bg-[#0d0d0d] px-2 py-0.5 font-tech text-[11px] text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-700 bg-[#111111] py-1 pl-1 pr-3 font-tech text-[11px] tracking-wider text-white transition hover:border-white hover:bg-[#191919]"
                    >
                      <MicroTile>
                        <DocIcon />
                      </MicroTile>
                      <span>READ README</span>
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-black py-1 pl-1 pr-3 font-tech text-[11px] tracking-wider text-neutral-300 transition hover:border-neutral-500 hover:text-white"
                    >
                      <MicroTile>
                        <SendIcon />
                      </MicroTile>
                      <span>GITHUB</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 rounded-lg border border-white/80 bg-white px-3 py-2 font-tech text-[11px] font-semibold tracking-wider text-black transition hover:bg-neutral-200"
                      >
                        <span>LIVE DEMO</span>
                        <SendIcon />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section
          id="experience"
          className="grid gap-10 border-b border-neutral-900 py-14 md:grid-cols-5"
        >
          <div className="md:col-span-3">
            <span className="font-tech text-[11px] uppercase tracking-[0.25em] text-neutral-500">
              02 / EXPERIENCE
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-white">Work</h2>

            <div className="mt-6 rounded-2xl border border-neutral-800 bg-[#080808] p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-editorial text-2xl text-white">
                  {EXPERIENCE.role}
                </h3>
                <span className="font-tech text-xs uppercase tracking-widest text-neutral-400">
                  {EXPERIENCE.company}
                </span>
              </div>
              <p className="font-tech mt-1 text-xs text-neutral-500">
                DELIVERABLE // {EXPERIENCE.deliverable.toUpperCase()}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-400">
                {EXPERIENCE.bullets.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-tech mt-0.5 text-xs text-neutral-600">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-2">
            <span className="font-tech text-[11px] uppercase tracking-[0.25em] text-neutral-500">
              03 / EDUCATION
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-white">Academic</h2>

            <div className="mt-6 rounded-2xl border border-neutral-800 bg-[#080808] p-6">
              <h3 className="font-editorial text-2xl text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-2 text-sm text-neutral-300">{EDUCATION.institution}</p>
              <p className="font-tech mt-3 text-xs uppercase tracking-widest text-neutral-500">
                {EDUCATION.location}
              </p>
            </div>
          </div>
        </section>

        {/* Technical Stack */}
        <section id="skills" className="border-b border-neutral-900 py-14">
          <span className="font-tech text-[11px] uppercase tracking-[0.25em] text-neutral-500">
            04 / CAPABILITIES
          </span>
          <h2 className="font-editorial mt-1 text-3xl text-white sm:text-4xl">
            Technical Stack
          </h2>

          <div className="mt-8 divide-y divide-neutral-900 rounded-2xl border border-neutral-800 bg-[#080808]">
            {SKILLS.map((group) => (
              <div
                key={group.label}
                className="grid gap-3 px-6 py-4 sm:grid-cols-4 sm:items-center"
              >
                <span className="font-tech text-xs uppercase tracking-widest text-neutral-400">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-2 sm:col-span-3">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-neutral-800 bg-black px-2.5 py-1 font-tech text-xs text-neutral-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hackathons & Certifications */}
        <section id="credentials" className="py-14">
          <span className="font-tech text-[11px] uppercase tracking-[0.25em] text-neutral-500">
            05 / RECORD
          </span>
          <h2 className="font-editorial mt-1 text-3xl text-white sm:text-4xl">
            Hackathons &amp; Certifications
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="rounded-xl border border-neutral-800 bg-[#080808] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-editorial text-xl text-white">{cred.title}</h3>
                  <span className="font-tech shrink-0 text-[11px] text-neutral-500">
                    {cred.date}
                  </span>
                </div>
                <p className="mt-1 text-sm text-neutral-400">{cred.issuer}</p>
                {cred.credentialId && (
                  <p className="font-tech mt-3 text-[11px] tracking-wider text-neutral-500">
                    ID: {cred.credentialId}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer / Serverless Colophon */}
      <footer className="border-t border-neutral-900 bg-[#040404]">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 py-7 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-2.5 font-tech text-xs text-neutral-400">
            <BroadcastIcon />
            <span>CLOUDFLARE WORKERS · D1 SQLITE · TERRAFORM · GITHUB ACTIONS</span>
          </div>
          <span className="font-tech text-xs text-neutral-600">
            {PROFILE.codename} // {PROFILE.name.toUpperCase()}
          </span>
        </div>
      </footer>

      {/* Live GitHub README Slide-Over Drawer */}
      <ReadmeDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  )
}