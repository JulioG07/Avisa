import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ErrorMessage } from '../components/ErrorMessage'
import type { ParsedEvent } from '../types'
import styles from './ConfirmationScreen.module.css'

interface ConfirmationScreenProps {
  event: ParsedEvent
  transcript: string
  onSaved: () => void
  onRetry: () => void
}

export function ConfirmationScreen({ event, transcript, onSaved, onRetry }: ConfirmationScreenProps) {
  const { t } = useTranslation()
  const [saving, setSaving] = useState(false)
  const [calError, setCalError] = useState(false)

  // Editable fields
  const [title, setTitle] = useState(event.title)
  const [date, setDate] = useState(event.date.slice(0, 10))
  const [time, setTime] = useState(event.date.slice(11, 16))

  const save = async () => {
    setSaving(true)
    setCalError(false)
    try {
      const iso = `${date}T${time}:00`
      const res = await fetch('/api/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          date: iso,
          recurrence: event.recurrence,
          reminder_minutes: event.reminder_minutes,
        }),
      })
      if (!res.ok) throw new Error('calendar_error')
      onSaved()
    } catch {
      setCalError(true)
      setSaving(false)
    }
  }

  return (
    <div className={styles.screen}>
      <button className={styles.back} onClick={onRetry} aria-label={t('back')}>
        <BackIcon />
      </button>

      <main className={styles.main}>
        <p className={styles.heading}>{t('confirm_title')}</p>

        <div className={styles.card}>
          <div className={styles.field}>
            <label className={styles.fieldLabel} htmlFor="event-title">
              Title
            </label>
            <input
              id="event-title"
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="event-date">Date</label>
              <input
                id="event-date"
                className={styles.input}
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="event-time">Time</label>
              <input
                id="event-time"
                className={styles.input}
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          {event.recurrence && (
            <div className={styles.meta}>
              <span className={styles.metaLabel}>{t('recurrence_label')}</span>
              <span className={styles.metaValue}>{formatRRule(event.recurrence)}</span>
            </div>
          )}

          <div className={styles.meta}>
            <span className={styles.metaLabel}>{t('reminder_label')}</span>
            <span className={styles.metaValue}>{t('reminder_value')}</span>
          </div>
        </div>

        {/* Transcript for reference */}
        <p className={styles.transcript}>"{transcript}"</p>

        {calError && (
          <ErrorMessage
            type="calendar"
            onPrimaryAction={save}
          />
        )}
      </main>

      <footer className={styles.footer}>
        <button className={styles.saveBtn} onClick={save} disabled={saving || !title}>
          {saving ? t('confirm_saving') : t('confirm_save')}
        </button>
        <button className={styles.retryBtn} onClick={onRetry}>
          {t('confirm_retry')}
        </button>
      </footer>
    </div>
  )
}

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Very simple RRULE human-readable label
function formatRRule(rrule: string): string {
  if (rrule.includes('FREQ=DAILY')) return 'Every day'
  if (rrule.includes('FREQ=WEEKLY')) return 'Every week'
  if (rrule.includes('FREQ=MONTHLY')) return 'Every month'
  if (rrule.includes('FREQ=YEARLY')) return 'Every year'
  return 'Repeating'
}
