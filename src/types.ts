export interface ParsedEvent {
  title: string
  date: string        // ISO 8601 datetime
  recurrence: string | null  // RRULE string or null
  reminder_minutes: number   // default 60
}
