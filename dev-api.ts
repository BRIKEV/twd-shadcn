import type { Plugin } from 'vite'
import members from './src/twd-tests/mocks/members.json' with { type: 'json' }

/**
 * A small in-memory API for `npm run dev`, so the team page works by hand.
 * It follows contracts/team-3.0.json and forgets everything on restart.
 * It is off in CI: there, a request without a mock has to fail.
 */
export const devApi = (): Plugin => ({
  name: 'dev-api',
  apply: 'serve',
  configureServer(server) {
    if (process.env.CI) return
    let team = [...members]
    let nextId = team.length + 1

    server.middlewares.use('/api/members', async (req, res) => {
      const send = (status: number, body?: unknown) => {
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.end(body === undefined ? undefined : JSON.stringify(body))
      }
      let text = ''
      for await (const chunk of req) text += chunk
      const body = text ? JSON.parse(text) : {}
      const id = req.url?.split('/')[1]
      const member = team.find((m) => m.id === id)

      if (!id && req.method === 'GET') return send(200, team)
      if (!id && req.method === 'POST') {
        if (team.some((m) => m.email === body.email)) {
          return send(409, { message: `${body.email} is already in the team.` })
        }
        const invited = { id: String(nextId++), ...body, status: 'invited' }
        team.push(invited)
        return send(201, invited)
      }
      if (!member) return send(404, { message: 'That member is not in the team.' })
      if (req.method === 'PATCH') {
        const updated = { ...member, role: body.role }
        team = team.map((m) => (m.id === id ? updated : m))
        return send(200, updated)
      }
      if (req.method === 'DELETE') {
        team = team.filter((m) => m.id !== id)
        return send(204)
      }
      return send(405, { message: 'Method not allowed.' })
    })
  },
})
