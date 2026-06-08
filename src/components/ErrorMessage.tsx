import { useTranslation } from 'react-i18next'
import styles from './ErrorMessage.module.css'

type ErrorType = 'mic_denied' | 'stt_failed' | 'offline' | 'parse_failed' | 'calendar'

interface ErrorMessageProps {
  type: ErrorType
  onPrimaryAction: () => void
  onSecondaryAction?: () => void
}

export function ErrorMessage({ type, onPrimaryAction, onSecondaryAction }: ErrorMessageProps) {
  const { t } = useTranslation()

  const config: Record<ErrorType, { message: string; primary: string; secondary?: string }> = {
    mic_denied: {
      message: t('error_mic_denied'),
      primary: t('error_mic_denied_action'),
    },
    stt_failed: {
      message: t('error_stt_failed'),
      primary: t('error_stt_action'),
    },
    offline: {
      message: t('error_offline'),
      primary: t('error_offline_action'),
    },
    parse_failed: {
      message: t('error_parse_failed'),
      primary: t('error_parse_action_retry'),
      secondary: t('error_parse_action_type'),
    },
    calendar: {
      message: t('error_calendar'),
      primary: t('error_calendar_action'),
    },
  }

  const { message, primary, secondary } = config[type]

  return (
    <div className={styles.container} role="alert">
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        <button className={styles.primary} onClick={onPrimaryAction}>
          {primary}
        </button>
        {secondary && onSecondaryAction && (
          <button className={styles.secondary} onClick={onSecondaryAction}>
            {secondary}
          </button>
        )}
      </div>
    </div>
  )
}
