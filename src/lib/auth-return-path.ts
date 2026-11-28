const internalOrigin = 'https://bollae.invalid'

export function safeAuthReturnPath(value?: string | null, origin?: string): string {
  if (!value || /[\\\u0000-\u001f\u007f]/.test(value)) return '/'
  if (value.startsWith('//') || (!value.startsWith('/') && !origin)) return '/'

  try {
    const base = origin ?? internalOrigin
    const url = new URL(value, base)
    if (url.origin !== base || /^\/(?:\/|%(?:25)*(?:2f|5c))/i.test(url.pathname)) {
      return '/'
    }
    return url.pathname + url.search + url.hash
  } catch {
    return '/'
  }
}

export function authReturnHref(path: '/login' | '/register', value?: string | null) {
  const callbackUrl = safeAuthReturnPath(value)
  return callbackUrl === '/' ? path : `${path}?${new URLSearchParams({ callbackUrl })}`
}
