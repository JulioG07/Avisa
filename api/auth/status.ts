import type { VercelRequest, VercelResponse } from '@vercel/node'

export default function handler(req: VercelRequest, res: VercelResponse) {
  const token = req.cookies?.google_token
  return token ? res.status(200).json({ ok: true }) : res.status(401).json({ ok: false })
}
