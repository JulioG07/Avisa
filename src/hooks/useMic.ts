import { useState, useRef, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export type MicState = 'idle' | 'listening' | 'processing' | 'error'

interface UseMicResult {
  micState: MicState
  transcript: string
  errorType: string | null
  start: () => void
  stop: () => void
  reset: () => void
}

// SpeechRecognition is not in TypeScript's default lib — declare minimally
interface SpeechRecognitionEvent {
  results: { [index: number]: { [index: number]: { transcript: string } } }
}

export function useMic(onTranscript: (text: string) => void): UseMicResult {
  const { i18n } = useTranslation()
  const [micState, setMicState] = useState<MicState>('idle')
  const [transcript, setTranscript] = useState('')
  const [errorType, setErrorType] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)

  // Clean up on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort()
    }
  }, [])

  const start = useCallback(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) {
      setErrorType('mic_denied')
      setMicState('error')
      return
    }

    const recognition = new SR()
    recognitionRef.current = recognition
    recognition.lang = i18n.language === 'es' ? 'es-ES' : 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setMicState('listening')
      setErrorType(null)
    }

    recognition.onresult = (e: SpeechRecognitionEvent) => {
      const text = e.results[0][0].transcript
      setTranscript(text)
      setMicState('processing')
      onTranscript(text)
    }

    recognition.onerror = (e: any) => {
      if (e.error === 'not-allowed') {
        setErrorType('mic_denied')
      } else if (e.error === 'network') {
        setErrorType('offline')
      } else {
        setErrorType('stt_failed')
      }
      setMicState('error')
    }

    recognition.onend = () => {
      if (micState === 'listening') {
        // ended without result
        setErrorType('stt_failed')
        setMicState('error')
      }
    }

    try {
      recognition.start()
    } catch {
      setErrorType('stt_failed')
      setMicState('error')
    }
  }, [i18n.language, onTranscript, micState])

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
  }, [])

  const reset = useCallback(() => {
    recognitionRef.current?.abort()
    setMicState('idle')
    setTranscript('')
    setErrorType(null)
  }, [])

  return { micState, transcript, errorType, start, stop, reset }
}
