import { NextResponse } from 'next/server'
import { fallbackGitHub } from '@/lib/constants'
import { fetchGitHubStats } from '@/lib/github-stats'

const REVALIDATE_SECONDS = 3600

export async function GET() {
  const stats = await fetchGitHubStats()
  // `fallback: true` means GitHub could not be reached and the numbers are
  // placeholders, not real statistics.
  if (!stats) {
    return NextResponse.json(
      { ...fallbackGitHub, fallback: true },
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
