import { type NextRequest, NextResponse } from "next/server"

// Mock listening history data
const mockHistory = [
  {
    id: 1,
    title: "Midnight Vibes Playlist",
    type: "playlist",
    timestamp: "2024-01-15T14:00:00Z",
    mood: "Calm → Focused",
    duration: "45 min",
    songs: 12,
    completionRate: 85,
  },
  {
    id: 2,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    type: "song",
    timestamp: "2024-01-15T09:00:00Z",
    mood: "Happy",
    duration: "5:55",
    completionRate: 100,
  },
  {
    id: 3,
    title: "Morning Energy Flow",
    type: "playlist",
    timestamp: "2024-01-14T08:00:00Z",
    mood: "Tired → Energetic",
    duration: "32 min",
    songs: 8,
    completionRate: 92,
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const period = searchParams.get("period") || "week"
  const limit = Number.parseInt(searchParams.get("limit") || "10")

  // Simulate database query
  await new Promise((resolve) => setTimeout(resolve, 200))

  // Filter by period (mock implementation)
  let filteredHistory = mockHistory
  const now = new Date()
  const periodMs = {
    day: 24 * 60 * 60 * 1000,
    week: 7 * 24 * 60 * 60 * 1000,
    month: 30 * 24 * 60 * 60 * 1000,
    year: 365 * 24 * 60 * 60 * 1000,
  }

  if (periodMs[period]) {
    const cutoff = new Date(now.getTime() - periodMs[period])
    filteredHistory = mockHistory.filter((item) => new Date(item.timestamp) >= cutoff)
  }

  return NextResponse.json({
    success: true,
    data: {
      history: filteredHistory.slice(0, limit),
      total: filteredHistory.length,
      analytics: {
        totalListeningTime: "12h 34m",
        mostPlayedMood: "Focused",
        moodTransitions: 23,
        averageSessionLength: "28 min",
      },
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, type, mood, duration, artist, songs } = body

    // Simulate saving to database
    await new Promise((resolve) => setTimeout(resolve, 100))

    const newHistoryItem = {
      id: Date.now(),
      title,
      type,
      artist,
      timestamp: new Date().toISOString(),
      mood,
      duration,
      songs,
      completionRate: 0,
    }

    return NextResponse.json({
      success: true,
      data: newHistoryItem,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to save history item",
      },
      { status: 500 },
    )
  }
}
