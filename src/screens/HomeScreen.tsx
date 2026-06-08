import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MicButton } from '../components/MicButton'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { ErrorMessage } from '../components/ErrorMessage'
import { useMic } from '../hooks/useMic'
import { useGoogleAuth } from '../hooks/useGoogleAuth'
import type { ParsedEvent } from '../types'
import styles from './HomeScreen.module.css'

interface HomeScreenProps {
  onEventParsed: (event: ParsedEvent, transcript: string) => void
}

export function HomeScreen({ onEventParsed }: HomeScreenProps) {
  const { t } = useTranslation()
  const [parseError, setParseError] = useState(false)
  const { connected, checking, connect } = useGoogleAuth()

  const handleTranscript = useCallback(async (text: string) => {
    setParseError(false)
    try {
      const res = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: text }),
      })
      if (!res.ok) throw new Error('parse_failed')
      const event: ParsedEvent = await res.json()
      onEventParsed(event, text)
    } catch {
      setParseError(true)
      reset()
    }
  }, [onEventParsed])

  const { micState, errorType, start, stop, reset } = useMic(handleTranscript)

  const handleMicClick = () => {
    if (micState === 'listening') {
      stop()
    } else if (micState === 'idle' || micState === 'error') {
      reset()
      start()
    }
  }

  const showError = micState === 'error' && errorType
  const showParseError = parseError

  return (
    <div className={styles.screen}>
      <header className={styles.header}>
        <span className={styles.appName}>{t('app_name')}</span>
        <LanguageSwitcher />
      </header>

      <main className={styles.main}>
        {!checking && !connected ? (
          <div className={styles.connectWrap}>
            <p className={styles.connectMsg}>{t('connect_google')}</p>
            <button className={styles.connectBtn} onClick={connect}>
              {t('connect_google_btn')}
            </button>
          </div>
        ) : showParseError ? (
          <ErrorMessage
            type="parse_failed"
            onPrimaryAction={() => { setParseError(false); start() }}
            onSecondaryAction={() => setParseError(false)}
          />
        ) : showError ? (
          <ErrorMessage
            type={errorType as any}
            onPrimaryAction={reset}
          />
        ) : (
          <MicButton state={micState} onClick={handleMicClick} />
        )}
      </main>
    </div>
  )
}
