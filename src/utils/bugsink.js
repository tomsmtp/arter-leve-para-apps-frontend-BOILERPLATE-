import { init } from '@sentry/browser'

export function initBugsink() {
  const dsn = import.meta.env.VITE_SENTRY_DSN

  if (!dsn) {
    console.warn('[bugsink] VITE_SENTRY_DSN não definido — error reporting desativado')
    return
  }

  init({ dsn })
}
