import type { D1Database, Fetcher } from '@cloudflare/workers-types'

export interface Env {
  DB: D1Database
  ASSETS: Fetcher
}

interface VisitRow {
  count: number
  updated_at: string
}

const COUNTER_ID = 'vikrant-total'

const jsonHeaders: HeadersInit = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, no-cache, must-revalidate',
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: jsonHeaders,
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    // 1. Health check endpoint
    if (url.pathname === '/api/health') {
      if (request.method !== 'GET') {
        return json({ error: 'Method not allowed' }, 405)
      }
      return json({
        status: 'ok',
        service: 'vikrant',
        database: 'cloudflare-d1',
        timestamp: new Date().toISOString(),
      })
    }

    // 2. Visitor counter endpoint
    if (url.pathname === '/api/visits') {
      try {
        if (request.method === 'GET') {
          const row = await env.DB.prepare(
            'SELECT count, updated_at FROM visits WHERE id = ?'
          )
            .bind(COUNTER_ID)
            .first<VisitRow>()

          return json({
            count: row?.count ?? 0,
            updatedAt: row?.updated_at ?? null,
          })
        }

        if (request.method === 'POST') {
          const row = await env.DB.prepare(
            `INSERT INTO visits (id, count, updated_at)
             VALUES (?, 1, datetime('now'))
             ON CONFLICT(id) DO UPDATE SET
               count = count + 1,
               updated_at = datetime('now')
             RETURNING count, updated_at`
          )
            .bind(COUNTER_ID)
            .first<VisitRow>()

          return json({
            count: row?.count ?? 1,
            updatedAt: row?.updated_at ?? new Date().toISOString(),
          })
        }

        return json({ error: 'Method not allowed' }, 405)
      } catch (err) {
        console.error('D1 error:', err)
        return json({ error: 'Failed to access visitor counter' }, 500)
      }
    }

    // 3. Unknown /api/* route
    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'Not found' }, 404)
    }

    // 4. Everything else -> serve built React app from ./dist
    return env.ASSETS.fetch(request as never) as unknown as Promise<Response>
  },
}