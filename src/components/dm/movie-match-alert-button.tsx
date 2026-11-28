'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import useSWR from 'swr'
import { cn } from '@/lib/utils'

type Subscription = { subscribed: boolean }

async function fetchSubscription(url: string, method = 'GET'): Promise<Subscription> {
  const response = await fetch(url, { method, cache: 'no-store' })
  if (!response.ok) throw new Error('Movie alert request failed')
  return response.json()
}

export function MovieMatchAlertButton({
  movieCd,
  returnTo,
  className,
}: {
  movieCd: number
  returnTo: string
  className?: string
}) {
  const { data: session, status } = useSession()
  const url = `/api/notifications/movie-alerts/${movieCd}`
  const { data, error, mutate } = useSWR(
    status === 'authenticated' ? [url, session?.user?.id] as const : null,
    ([endpoint]) => fetchSubscription(endpoint),
  )
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const style = 'inline-flex min-h-10 items-center justify-center rounded-md border border-border px-3 text-[13px] font-medium text-foreground hover:bg-accent disabled:opacity-50'

  if (status === 'unauthenticated') {
    return (
      <Link href={`/login?${new URLSearchParams({ callbackUrl: returnTo })}`} className={cn(style, className)}>
        매칭 알림 받기
      </Link>
    )
  }

  const handleClick = async () => {
    setPending(true)
    setMessage('')
    try {
      if (!data) {
        await mutate()
        return
      }
      const method = data.subscribed ? 'DELETE' : 'PUT'
      const next = await mutate(fetchSubscription(url, method), { revalidate: false })
      setMessage(next?.subscribed ? '새 매칭을 알림함에서 알려드려요.' : '매칭 알림을 껐어요.')
    } catch {
      setMessage('알림 설정을 저장하지 못했어요. 다시 시도해 주세요.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={className}>
      <button
        type="button"
        className={cn(style, 'w-full')}
        onClick={handleClick}
        disabled={pending || (!data && !error)}
      >
        {data?.subscribed ? '매칭 알림 끄기' : '매칭 알림 받기'}
      </button>
      <p role="status" className="mt-1 text-[12px] text-muted-foreground">
        {message || (error ? '알림 설정을 불러오지 못했어요.' : '')}
      </p>
    </div>
  )
}
