import { movieMatchHref } from '@/lib/match-movie-url'

export function buildNewMatchHref(movieTitle?: string, movieCd?: number) {
  return movieMatchHref('/match/new', movieTitle, movieCd)
}
