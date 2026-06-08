import { useTranslation } from 'react-i18next'
import type { MicState } from '../hooks/useMic'
import styles from './MicButton.module.css'

interface MicButtonProps {
  state: MicState
  onClick: () => void
}

export function MicButton({ state, onClick }: MicButtonProps) {
  const { t } = useTranslation()

  const labels: Record<MicState, string> = {
    idle: t('mic_idle'),
    listening: t('mic_listening'),
    processing: t('mic_processing'),
    error: t('mic_error'),
  }

  return (
    <div className={styles.wrapper}>
      <button
        className={`${styles.button} ${styles[state]}`}
        onClick={onClick}
        aria-label={labels[state]}
        disabled={state === 'processing'}
      >
        {state === 'processing' ? (
          <SpinnerIcon />
        ) : (
          <MicIcon active={state === 'listening'} />
        )}
      </button>
      <span className={styles.label}>{labels[state]}</span>
    </div>
  )
}

function MicIcon({ active }: { active: boolean }) {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="2" width="6" height="12" rx="3"
        fill={active ? 'var(--color-surface)' : 'var(--color-surface)'} />
      <path d="M5 11a7 7 0 0 0 14 0" stroke="var(--color-surface)" strokeWidth="2"
        strokeLinecap="round" fill="none" />
      <line x1="12" y1="18" x2="12" y2="22" stroke="var(--color-surface)"
        strokeWidth="2" strokeLinecap="round" />
      <line x1="9" y1="22" x2="15" y2="22" stroke="var(--color-surface)"
        strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function SpinnerIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true"
      style={{ animation: 'spin 1s linear infinite' }}>
      <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)"
        strokeWidth="3" fill="none" />
      <path d="M12 2 a10 10 0 0 1 10 10" stroke="white" strokeWidth="3"
        strokeLinecap="round" fill="none" />
    </svg>
  )
}
