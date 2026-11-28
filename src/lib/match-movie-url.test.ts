import { describe, expect, it } from 'vitest'
import { movieMatchHref, parseMovieCode } from './match-movie-url'

describe('movie match links', () => {
  it('keeps the catalog code and title through both match screens', () => {
    for (const path of ['/match', '/match/new'] as const) {
      const href = movieMatchHref(path, '이터널 선샤인', 20050082)
      const url = new URL(href, 'https://bollae.kr')
      expect(url.pathname).toBe(path)
      expect(url.searchParams.get('movieTitle')).toBe('이터널 선샤인')
      expect(url.searchParams.get('movieCd')).toBe('20050082')
    }
    expect(movieMatchHref('/match/new', '이터널 선샤인')).toBe(
      '/match/new?movieTitle=%EC%9D%B4%ED%84%B0%EB%84%90%20%EC%84%A0%EC%83%A4%EC%9D%B8',
    )
  })

  it('accepts one positive 32-bit movie code', () => {
    expect(parseMovieCode('20050082')).toBe(20050082)
    for (const input of ['0', '-5', '1e3', '2147483648', ['20050082', '100'], undefined]) {
      expect(parseMovieCode(input)).toBeUndefined()
    }
  })
})
