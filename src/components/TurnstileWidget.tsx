'use client'

import { Turnstile } from '@marsidev/react-turnstile'
import { useEffect, useRef, useState } from 'react'

interface TurnstileWidgetProps {
  onVerify: (token: string) => void
  onError?: () => void
  onExpire?: () => void
}

export default function TurnstileWidget({
  onVerify,
  onError,
  onExpire,
}: TurnstileWidgetProps) {
  const [siteKey, setSiteKey] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const turnstileRef = useRef<any>(null)

  // Bypass Turnstile in development
  const isDevelopment = process.env.NODE_ENV === 'development'

  useEffect(() => {
    // Skip Turnstile in local development
    if (isDevelopment) {
      setLoading(false)
      // Auto-verify with a dummy token in development
      onVerify('dev-bypass-token')
      return
    }

    // Fetch site key from server
    async function fetchSiteKey() {
      try {
        const response = await fetch('/api/turnstile-config')
        if (!response.ok) {
          throw new Error('Failed to fetch Turnstile configuration')
        }
        const data = await response.json()
        setSiteKey(data.siteKey)
      } catch (err) {
        console.error('Error fetching Turnstile site key:', err)
        setError('Failed to load security verification')
      } finally {
        setLoading(false)
      }
    }

    fetchSiteKey()
  }, [isDevelopment, onVerify])

  // In development, show a simple message instead of loading spinner
  if (isDevelopment) {
    return (
      <div className="rounded-md bg-green-50 p-4 text-sm text-green-800 border border-green-200">
        ✓ Development mode - Turnstile verification bypassed
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center p-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
      </div>
    )
  }

  if (error || !siteKey) {
    return (
      <div className="rounded-md bg-red-50 p-4 text-sm text-red-800">
        {error || 'Turnstile site key not configured. Please check server configuration.'}
      </div>
    )
  }

  return (
    <div className="flex justify-center">
      <Turnstile
        ref={turnstileRef}
        siteKey={siteKey}
        onSuccess={onVerify}
        onError={() => {
          console.error('Turnstile verification error')
          onError?.()
        }}
        onExpire={() => {
          console.log('Turnstile token expired')
          onExpire?.()
        }}
        options={{
          theme: 'light',
          size: 'normal',
        }}
      />
    </div>
  )
}
