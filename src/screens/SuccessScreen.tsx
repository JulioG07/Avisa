import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './SuccessScreen.module.css'

interface SuccessScreenProps {
  onDone: () => void
}

export function SuccessScreen({ onDone }: SuccessScreenProps) {
  const { t } = useTranslation()

  // Auto-return to home after 3 seconds
  useEffect(() => {
    const timer = setTimeout(onDone, 3000)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className={styles.screen}>
      <div className={styles.content}>
        <div className={styles.icon}>
          <CheckCircleIcon />
        </div>
        <p className={styles.title}>{t('success_title')}</p>
        <p className={styles.subtitle}>{t('success_subtitle')}</p>
      </div>
    </div>
  )
}

function CheckCircleIcon() {
  return (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="var(--color-success)" />
      <polyline points="7 12 10 15 17 9" stroke="white" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
