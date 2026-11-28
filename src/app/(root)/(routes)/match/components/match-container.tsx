'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'
import { useMatchPosts } from '../hooks'
import type { MatchPostFilter } from '../hooks'
import type { MatchPostResponse } from '@/lib/type'
import { MatchHeaderSection } from '../sections/match-header-section'
import { MatchListSection } from '../sections/match-list-section'
import {
  buildMatchFilterHref,
  buildMatchPageHref,
  getMatchPage,
  getMatchPostFilter,
} from '../match-filter-url'

interface MatchContainerProps {
  movieTitle?: string
  movieCd?: number
  initialData?: MatchPostResponse
}

export const MatchContainer = ({
  movieTitle,
  movieCd,
  initialData,
}: MatchContainerProps) => {
  const { data: session, status } = useSession()
  const userId = session?.user?.id ? Number(session.user.id) : null
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const filter = getMatchPostFilter(searchParams?.get('filter') ?? null)
  const page = getMatchPage(searchParams?.get('page') ?? null)
  const [showApplyDialog, setShowApplyDialog] = useState(false)
  const [selectedMatch, setSelectedMatch] = useState<any>(null)

  // SWR hooks
  const {
    matchPosts,
    hasMore,
    loadMore,
    isLoading: isLoadingPosts,
  } = useMatchPosts(
    10,
    { movieTitle, filter, userno: userId },
    page,
    initialData,
  )
  // 매치 신청 함수
  const handleApplyToMatch = async (matchId: string, message: string) => {
    try {
      const response = await fetch(`/api/match/${matchId}/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      })

      if (!response.ok) {
        throw new Error('Failed to apply to match')
      }

      return await response.json()
    } catch (error) {
      throw error
    }
  }

  // 매치 신청
  const handleApply = (matchId: string) => {
    if (status === 'loading') return
    if (status === 'unauthenticated') {
      router.push(
        `/login?callbackUrl=${encodeURIComponent(`/match/${matchId}?intent=apply`)}`,
      )
      return
    }
    const match = matchPosts.find((m) => m.id === matchId)
    setSelectedMatch(match)
    setShowApplyDialog(true)
  }

  const handleApplySubmit = async (message: string) => {
    if (!selectedMatch) return

    try {
      await handleApplyToMatch(selectedMatch.id, message)
      toast({
        title: '성공',
        description: '매치 신청이 완료되었습니다.',
      })
      setShowApplyDialog(false)
      setSelectedMatch(null)
    } catch (error) {
      toast({
        title: '오류',
        description: '매치 신청에 실패했습니다.',
        variant: 'destructive',
      })
    }
  }

  const handleFilterChange = (nextFilter: MatchPostFilter) => {
    const params = new URLSearchParams(searchParams?.toString() ?? '')
    router.push(buildMatchFilterHref(params, nextFilter), { scroll: false })
  }

  const handleLoadMore = () => {
    loadMore()
    const params = new URLSearchParams(searchParams?.toString() ?? '')
    router.replace(buildMatchPageHref(params, page + 1), { scroll: false })
  }

  return (
    <>
      <MatchHeaderSection movieTitle={movieTitle} movieCd={movieCd} />

      <MatchListSection
        movieTitle={movieTitle}
        movieCd={movieCd}
        matchPosts={matchPosts}
        isLoading={isLoadingPosts && !initialData && matchPosts.length === 0}
        hasMore={hasMore}
        loadMore={handleLoadMore}
        filter={filter}
        onFilterChange={handleFilterChange}
        selectedMatch={selectedMatch}
        showApplyDialog={showApplyDialog}
        onApply={handleApply}
        onApplySubmit={handleApplySubmit}
        onCloseApplyDialog={() => {
          setShowApplyDialog(false)
          setSelectedMatch(null)
        }}
      />
    </>
  )
}
