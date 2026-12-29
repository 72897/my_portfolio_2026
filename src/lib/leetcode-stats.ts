import { siteConfig } from '@/lib/constants'
import type { LeetCodeStats } from '@/types'

interface DifficultyCount {
  difficulty: string
  count: number
}

interface LeetCodeResponse {
  data?: {
    allQuestionsCount?: DifficultyCount[]
    matchedUser?: {
      submitStatsGlobal?: { acSubmissionNum?: DifficultyCount[] }
      profile?: { ranking?: number }
    } | null
  }
}

const TIMEOUT_MS = 8000
const REVALIDATE_SECONDS = 3600

const QUERY = `query userStats($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    profile { ranking }
  }
}`

const countFor = (counts: DifficultyCount[], difficulty: string) =>
  counts.find((entry) => entry.difficulty === difficulty)?.count ?? 0

/** Live stats, or null when the service cannot be reached. Cached for an hour. */
export async function fetchLeetCodeStats(): Promise<LeetCodeStats | null> {
  const username = siteConfig.leetcodeUsername

  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    })

    if (!res.ok) {
      console.error('LeetCode API error:', res.status)
      return null
    }

    const payload: LeetCodeResponse = await res.json()
    const matchedUser = payload.data?.matchedUser
    if (!matchedUser) {
      console.error('LeetCode: no data for user', username)
      return null
    }

    const solved = matchedUser.submitStatsGlobal?.acSubmissionNum ?? []
    const available = payload.data?.allQuestionsCount ?? []

    return {
        username,
        totalSolved: countFor(solved, 'All'),
        easySolved: countFor(solved, 'Easy'),
        mediumSolved: countFor(solved, 'Medium'),
        hardSolved: countFor(solved, 'Hard'),
        ranking: matchedUser.profile?.ranking ?? 0,
        totalQuestions: {
          easy: countFor(available, 'Easy'),
          medium: countFor(available, 'Medium'),
          hard: countFor(available, 'Hard'),
        },
    }
  } catch (error) {
    console.error('LeetCode route error:', error instanceof Error ? error.message : error)
    return null
  }
}
