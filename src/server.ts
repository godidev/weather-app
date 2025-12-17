import { PORT } from '@/config/env'
import { weatherRoute } from '@/routes/weather'

export function createServer() {
  return Bun.serve({
    port: PORT,
    fetch(req) {
      const url = new URL(req.url)

      if (url.pathname === '/weather') {
        return weatherRoute(req)
      }

      return new Response('Not found', { status: 404 })
    },
  })
}
