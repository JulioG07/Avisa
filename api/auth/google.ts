import type { VercelRequest, VercelResponse } from '@vercel/node'
import { google } from 'googleapis'

export default function handler(_req: VercelRequest, res: VercelResponse) {
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  )

  const url = auth.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://www.googleapis.com/auth/calendar.events'],
    prompt: 'consent',
  })

  return res.redirect(url)
}
