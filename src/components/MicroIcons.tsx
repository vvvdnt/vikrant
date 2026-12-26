import type { ReactNode } from 'react'

interface MicroTileProps {
  children: ReactNode
  active?: boolean
}

export function MicroTile({ children, active = false }: MicroTileProps) {
  return (
    <span
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
        active
          ? 'border-white/50 bg-neutral-900 text-white'
          : 'border-neutral-800 bg-[#0d0d0d] text-neutral-200 group-hover:border-neutral-500 group-hover:bg-[#161616] group-hover:text-white'
      }`}
    >
      {children}
    </span>
  )
}

export function PulseDot({ live = true }: { live?: boolean }) {
  return (
    <span className="relative flex h-2.5 w-2.5 items-center justify-center">
      {live && (
        <span className="anim-pulse-ring absolute inline-flex h-full w-full rounded-full bg-white/70" />
      )}
      <span
        className={`relative inline-flex h-2 w-2 rounded-full ${
          live ? 'bg-white' : 'bg-neutral-600'
        }`}
      />
    </span>
  )
}

export function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <g className="anim-download">
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
      </g>
      <path d="M5 19h14" />
    </svg>
  )
}

export function MailCheckIcon({ copied }: { copied: boolean }) {
  if (copied) {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path className="anim-check" d="M5 13l4 4L19 7" />
      </svg>
    )
  }

  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path className="transition-transform duration-200 group-hover:translate-y-[1px]" d="m3 7 9 6 9-6" />
    </svg>
  )
}

export function SendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <g className="anim-send">
        <path d="M22 2 11 13" />
        <path d="M22 2 15 22l-4-9-9-4Z" />
      </g>
    </svg>
  )
}

export function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <g className="anim-pin">
        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </g>
    </svg>
  )
}

export function RadarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" opacity="0.35" />
      <circle cx="12" cy="12" r="5" opacity="0.55" />
      <line x1="12" y1="12" x2="12" y2="3" className="anim-radar" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </svg>
  )
}

export function BroadcastIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <path className="anim-wave-1" d="M8.5 8.5a5 5 0 0 0 0 7" />
      <path className="anim-wave-1" d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path className="anim-wave-2" d="M5.5 5.5a9.2 9.2 0 0 0 0 13" />
      <path className="anim-wave-2" d="M18.5 5.5a9.2 9.2 0 0 1 0 13" />
    </svg>
  )
}

export function SweepLoader() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" opacity="0.2" />
      <path d="M12 3a9 9 0 0 1 9 9" className="anim-radar" />
    </svg>
  )
}

export function DocIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <path className="transition-all duration-200 group-hover:translate-x-0.5" d="M8 13h8" />
      <path className="transition-all duration-200 group-hover:translate-x-0.5" d="M8 17h5" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}