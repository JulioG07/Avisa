import { useState } from 'react'
import { HomeScreen } from './screens/HomeScreen'
import { ConfirmationScreen } from './screens/ConfirmationScreen'
import { SuccessScreen } from './screens/SuccessScreen'
import type { ParsedEvent } from './types'

type Screen = 'home' | 'confirm' | 'success'

export function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [pendingEvent, setPendingEvent] = useState<ParsedEvent | null>(null)
  const [pendingTranscript, setPendingTranscript] = useState('')

  const handleEventParsed = (event: ParsedEvent, transcript: string) => {
    setPendingEvent(event)
    setPendingTranscript(transcript)
    setScreen('confirm')
  }

  const handleSaved = () => {
    setScreen('success')
  }

  const handleRetry = () => {
    setPendingEvent(null)
    setPendingTranscript('')
    setScreen('home')
  }

  const handleSuccessDone = () => {
    setPendingEvent(null)
    setPendingTranscript('')
    setScreen('home')
  }

  if (screen === 'confirm' && pendingEvent) {
    return (
      <ConfirmationScreen
        event={pendingEvent}
        transcript={pendingTranscript}
        onSaved={handleSaved}
        onRetry={handleRetry}
      />
    )
  }

  if (screen === 'success') {
    return <SuccessScreen onDone={handleSuccessDone} />
  }

  return <HomeScreen onEventParsed={handleEventParsed} />
}
