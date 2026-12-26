import { useEffect, useRef, useState } from 'react'
import { PulseDot } from './MicroIcons'

interface VisitResponse {
  count: number
  updatedAt: string | null
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null)
  const [status, setStatus] = useState<'loading' | 'live' | 'offline'>('loading')
  const hasRecorded = useRef(false)

  useEffect(() => {
    if (hasRecorded.current) return
    hasRecorded.current = true

    const recordVisit = async () => {
      try {
        const res = await fetch('/api/visits', { method: 'POST' })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = (await res.json()) as VisitResponse
        setCount(data.count)
        setStatus('live')
      } catch {
        setStatus('offline')
      }
    }

    void recordVisit()
  }, [])

  const formatted = count !== null ? String(count).padStart(4, '0') : '----'

  return (
    <div
      title="Live serverless visitor counter backed by Cloudflare Workers + D1"
      className="inline-flex items-center gap-2.5 rounded-lg border border-neutral-800 bg-[#0b0b0b] px-3 py-1.5 font-tech text-xs text-neutral-300"
    >
      <PulseDot live={status === 'live'} />
      <span className="uppercase tracking-widest text-neutral-500">VISITS</span>
      <span className="inline-flex tracking-wider text-white">
        {formatted.split('').map((char, idx) => (
          <span
            key={`${char}-${idx}-${status}`}
            className="anim-digit inline-block"
            style={{ animationDelay: `${idx * 45}ms` }}
          >
            {char}
          </span>
        ))}
      </span>
    </div>
  )
}