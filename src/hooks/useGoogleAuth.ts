import { useState, useEffect, useCallback } from 'react'

export function useGoogleAuth() {
  const [connected, setConnected] = useState(false)
  const [checking, setChecking] = useState(true)

  // Check if we already have a valid token by probing the event endpoint
  useEffect(() => {
    fetch('/api/auth/status')
      .then((r) => setConnected(r.ok))
      .catch(() => setConnected(false))
      .finally(() => setChecking(false))
  }, [])

  const connect = useCallback(() => {
    const popup = window.open(
      '/api/auth/google',
      'google_auth',
      'width=500,height=600,left=200,top=100',
    )

    const onMessage = (e: MessageEvent) => {
      if (e.data === 'avisa_auth_success') {
        setConnected(true)
        popup?.close()
        window.removeEventListener('message', onMessage)
      }
    }

    window.addEventListener('message', onMessage)
  }, [])

  return { connected, checking, connect }
}
