import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

// Singleton instance — one client shared across the whole browser session.
// Creating multiple clients causes auth-lock contention ("Lock was released
// because another request stole it") and intermittent fetch failures.
let browserClient: SupabaseClient | undefined

// Intercept fetch to sanitize headers and prevent ISO-8859-1 encoding errors
const originalFetch = globalThis.fetch
globalThis.fetch = ((input: any, init?: any) => {
  if (init && init.headers) {
    const sanitized: Record<string, string> = {}
    const headers = init.headers instanceof Headers ? Object.fromEntries(init.headers) : init.headers

    for (const [key, value] of Object.entries(headers)) {
      const stringValue = typeof value === 'string' ? value : String(value)
      sanitized[key] = stringValue.replace(/[^\x00-\x7F]/g, '?')
    }

    init.headers = sanitized
  }

  return originalFetch(input, init)
}) as typeof fetch

export function createClient() {
  if (browserClient) return browserClient

  browserClient = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  return browserClient
}
