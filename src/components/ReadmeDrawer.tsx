import { useEffect, useState, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { ProjectItem } from '../data/portfolio'
import { CloseIcon, MicroTile, RadarIcon, SendIcon, SweepLoader } from './MicroIcons'

interface ReadmeDrawerProps {
  project: ProjectItem | null
  onClose: () => void
}

const readmeCache = new Map<string, string>()

async function fetchGitHubReadme(owner: string, repo: string): Promise<string> {
  const key = `${owner}/${repo}`
  const cached = readmeCache.get(key)
  if (cached) return cached

  const rawRes = await fetch(
    `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/README.md`
  )
  if (rawRes.ok) {
    const text = await rawRes.text()
    readmeCache.set(key, text)
    return text
  }

  const apiRes = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/readme`,
    { headers: { Accept: 'application/vnd.github.raw+json' } }
  )
  if (apiRes.ok) {
    const text = await apiRes.text()
    readmeCache.set(key, text)
    return text
  }

  throw new Error('Could not fetch live README from GitHub')
}

function isEmbeddableVideoLink(href: string, children: ReactNode): boolean {
  const isDirectVideo = /\.(mp4|webm|mov)(\?.*)?$/i.test(href)
  const isGitHubAttachment = /^https:\/\/github\.com\/user-attachments\/assets\/[a-zA-Z0-9-]+$/i.test(href)
  const isBareLink = typeof children === 'string' && children.trim() === href.trim()

  return isDirectVideo || (isGitHubAttachment && isBareLink)
}

function ReadmeLink({ href, children }: { href?: string; children?: ReactNode }) {
  const [videoFailed, setVideoFailed] = useState(false)

  if (!href) {
    return <span>{children}</span>
  }

  if (!videoFailed && isEmbeddableVideoLink(href, children)) {
    return (
      <span className="my-4 block overflow-hidden rounded-xl border border-neutral-800 bg-black">
        <video
          src={href}
          controls
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="max-h-[420px] w-full bg-black"
        />
        <span className="flex items-center justify-between border-t border-neutral-900 bg-[#080808] px-3 py-1.5 font-tech text-[10px] uppercase tracking-widest text-neutral-500">
          <span>EMBEDDED DEMO</span>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-300 no-underline hover:text-white"
          >
            OPEN DIRECT ↗
          </a>
        </span>
      </span>
    )
  }

  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export function ReadmeDrawer({ project, onClose }: ReadmeDrawerProps) {
  const [markdown, setMarkdown] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [sourceLabel, setSourceLabel] = useState<'LIVE GITHUB' | 'CACHED BRIEF'>('LIVE GITHUB')

  useEffect(() => {
    if (!project) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    let cancelled = false
    setLoading(true)

    fetchGitHubReadme(project.repoOwner, project.repoName)
      .then((text) => {
        if (cancelled) return
        setMarkdown(text)
        setSourceLabel('LIVE GITHUB')
      })
      .catch(() => {
        if (cancelled) return
        setMarkdown(project.fallbackReadme)
        setSourceLabel('CACHED BRIEF')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const resolveImageSrc = (src?: string) => {
    if (!src) return ''
    if (/^(https?:)?\/\//i.test(src) || src.startsWith('data:')) return src
    const cleaned = src.replace(/^\.?\//, '')
    return `https://raw.githubusercontent.com/${project.repoOwner}/${project.repoName}/HEAD/${cleaned}`
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} README`}
    >
      <aside
        className="flex h-full w-full max-w-2xl flex-col border-l border-neutral-800 bg-[#050505] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-neutral-800 px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-widest text-neutral-500">
              <RadarIcon />
              <span>{sourceLabel}</span>
              <span>·</span>
              <span className="truncate">{project.repoOwner}/{project.repoName}</span>
            </div>
            <h2 className="font-editorial mt-1 text-2xl text-white">
              {project.name} — README.md
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close README drawer"
            className="group inline-flex items-center"
          >
            <MicroTile>
              <CloseIcon />
            </MicroTile>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {loading ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 font-tech text-xs uppercase tracking-widest text-neutral-400">
              <SweepLoader />
              <span>Fetching live README.md from GitHub...</span>
            </div>
          ) : (
            <article className="readme-markdown">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({ href, children }) => (
                    <ReadmeLink href={href}>{children}</ReadmeLink>
                  ),
                  img: ({ src, alt }) => (
                    <img src={resolveImageSrc(src)} alt={alt ?? ''} loading="lazy" />
                  ),
                }}
              >
                {markdown}
              </ReactMarkdown>
            </article>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 bg-[#080808] px-6 py-3.5">
          <span className="font-tech text-[11px] uppercase tracking-wider text-neutral-500">
            ESC TO CLOSE
          </span>
          <div className="flex items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white px-3 py-1.5 font-tech text-xs font-medium text-black transition hover:bg-neutral-200"
              >
                <span>LIVE DEMO</span>
                <SendIcon />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-[#101010] px-3 py-1.5 font-tech text-xs text-neutral-200 transition hover:border-neutral-500 hover:text-white"
            >
              <span>OPEN ON GITHUB</span>
              <SendIcon />
            </a>
          </div>
        </div>
      </aside>
    </div>
  )
}