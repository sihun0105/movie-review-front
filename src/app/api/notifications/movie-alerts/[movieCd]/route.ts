import { NextRequest, NextResponse } from 'next/server'
import { AppBackEndApiEndpoint } from '@/config/app-backend-api-endpoint'
import { parseMovieCode } from '@/lib/match-movie-url'
import { getAuthTokenFromRequest } from '@/lib/utils/getToken'

async function movieAlert(request: NextRequest, { params }: { params: { movieCd: string } }) {
  const token = await getAuthTokenFromRequest(request)
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const movieCd = parseMovieCode(params.movieCd)
  if (!movieCd) return NextResponse.json({ error: 'Invalid movie code' }, { status: 400 })

  try {
    const response = await fetch(AppBackEndApiEndpoint.movieMatchAlert(movieCd), {
      method: request.method,
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    })
    if (!response.ok) {
      return NextResponse.json({ error: 'Movie alert request failed' }, { status: response.status })
    }
    return NextResponse.json(await response.json(), {
      headers: { 'Cache-Control': 'private, no-store' },
    })
  } catch {
    return NextResponse.json({ error: 'Movie alert request failed' }, { status: 502 })
  }
}

export { movieAlert as GET, movieAlert as PUT, movieAlert as DELETE }
