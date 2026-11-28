export function parseMovieCode(value: string | string[] | undefined) {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return undefined
  const code = Number(value)
  return code > 0 && code <= 2_147_483_647 ? code : undefined
}

export function movieMatchHref(path: '/match' | '/match/new', title?: string, movieCd?: number) {
  if (!title) return path
  const movie = `movieTitle=${encodeURIComponent(title)}`
  return `${path}?${movie}${movieCd ? `&movieCd=${movieCd}` : ''}`
}
