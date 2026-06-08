import type { VercelRequest, VercelResponse } from '@vercel/node'
import { google } from 'googleapis'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const token = req.cookies?.google_token
  if (!token) return res.status(401).json({ error: 'not_authenticated' })

  const { title, date, recurrence, reminder_minutes } = req.body as {
    title: string
    date: string
    recurrence: string | null
    reminder_minutes: number
  }

  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
  )
  auth.setCredentials({ access_token: token })

  const calendar = google.calendar({ version: 'v3', auth })

  // Event ends 1 hour after start by default
  const startDt = new Date(date)
  const endDt = new Date(startDt.getTime() + 60 * 60 * 1000)

  const eventBody: any = {
    summary: title,
    start: { dateTime: startDt.toISOString() },
    end: { dateTime: endDt.toISOString() },
    reminders: {
      useDefault: false,
      overrides: [{ method: 'popup', minutes: reminder_minutes ?? 60 }],
    },
  }

  if (recurrence) {
    eventBody.recurrence = [recurrence]
  }

  const event = await calendar.events.insert({
    calendarId: 'primary',
    requestBody: eventBody,
  })

  return res.status(200).json({ id: event.data.id })
}
