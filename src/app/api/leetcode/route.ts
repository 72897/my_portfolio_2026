import { NextResponse } from 'next/server'
import { fallbackLeetCode } from '@/lib/constants'
import { fetchLeetCodeStats } from '@/lib/leetcode-stats'

const REVALIDATE_SECONDS = 3600

export async function GET() {
  const stats = await fetchLeetCodeStats()
  // `fallback: true` means LeetCode could not be reached and the numbers are
  // placeholders, not real statistics.
  if (!stats) {
    return NextResponse.json(
      { ...fallbackLeetCode, fallback: true },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  }
  return NextResponse.json(
    { ...stats, fallback: false },
    {
      headers: {
        'Cache-Control': `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
      },
    }
  )
}
