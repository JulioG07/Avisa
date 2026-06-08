import type { VercelRequest, VercelResponse } from '@vercel/node'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic()

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const { transcript } = req.body as { transcript?: string }
  if (!transcript) return res.status(400).json({ error: 'transcript required' })

  const now = new Date().toISOString()

  const message = await client.messages.create({
    model: 'claude-opus-4-8',
    max_tokens: 256,
    messages: [
      {
        role: 'user',
        content: `Current datetime: ${now}

Extract the calendar event from this voice transcript. Return ONLY valid JSON, no prose.

Transcript: "${transcript}"

JSON format:
{
  "title": "event title",
  "date": "ISO 8601 datetime e.g. 2025-12-25T09:00:00",
  "recurrence": "RRULE string or null",
  "reminder_minutes": 60
}

Rules:
- title: concise, 1-5 words
- date: full ISO 8601 with time; infer time from context, default 09:00 if unspecified
- recurrence: RRULE format (e.g. "RRULE:FREQ=WEEKLY;BYDAY=MO") or null for one-time events
- reminder_minutes: always 60`,
      },
    ],
  })

  const raw = (message.content[0] as { text: string }).text.trim()

  // Strip markdown code fences if Claude wraps it
  const json = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '')

  try {
    const parsed = JSON.parse(json)
    return res.status(200).json(parsed)
  } catch {
    return res.status(422).json({ error: 'parse_failed' })
  }
}
