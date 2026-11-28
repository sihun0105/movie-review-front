import { describe, expect, it } from 'vitest'
import { authReturnHref, safeAuthReturnPath } from './auth-return-path'

const moviePath = '/match/new?movieTitle=%EC%9D%B4%ED%84%B0%EB%84%90+%EC%84%A0%EC%83%A4%EC%9D%B8#date'

describe('auth return path', () => {
  it('passes the exact movie destination through signup and fallback login', () => {
    for (const path of ['/register', '/login'] as const) {
      const url = new URL(authReturnHref(path, moviePath), 'https://bollae.kr')
      expect(url.pathname).toBe(path)
      expect(url.searchParams.get('callbackUrl')).toBe(moviePath)
    }
  })

  it('accepts the same-origin absolute URL returned by credentials sign-in', () => {
    expect(safeAuthReturnPath('https://bollae.kr' + moviePath, 'https://bollae.kr')).toBe(moviePath)
  })

  it.each([
    '//elsewhere.example/test',
    '/\\elsewhere.example/test',
    '/%2Felsewhere.example/test',
    '/%252Felsewhere.example/test',
    '/safe/..//elsewhere.example/test',
    'https://elsewhere.example/test',
    'javascript:;',
  ])('rejects an unsafe destination %s', (value) => {
    expect(safeAuthReturnPath(value, 'https://bollae.kr')).toBe('/')
    expect(authReturnHref('/register', value)).toBe('/register')
  })
})
