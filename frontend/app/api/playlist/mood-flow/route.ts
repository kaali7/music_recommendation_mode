import { type NextRequest, NextResponse } from "next/server"

// Mock song database - in production, this would be your actual database
const mockSongs = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    valence: 0.85,
    energy: 0.9,
    danceability: 0.8,
    tempo: 171,
    genre: "pop",
  },
  {
    id: 2,
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    valence: 0.9,
    energy: 0.7,
    danceability: 0.75,
    tempo: 95,
    genre: "pop",
  },
  {
    id: 3,
    title: "Lofi Study",
    artist: "ChilledCow",
    valence: 0.6,
    energy: 0.3,
    danceability: 0.4,
    tempo: 85,
    genre: "lofi",
  },
  {
    id: 4,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    valence: 0.7,
    energy: 0.8,
    danceability: 0.6,
    tempo: 72,
    genre: "rock",
  },
  {
    id: 5,
    title: "Strobe",
    artist: "Deadmau5",
    valence: 0.5,
    energy: 0.9,
    danceability: 0.8,
    tempo: 128,
    genre: "electronic",
  },
]

// Mock implementation of the mood_change_playlist function
function moodChangePlaylist(currentMood: string, targetMood: string, duration: number, genres: string[] = []): any[] {
  const moodFeatures = {
    happy: { valence: 0.8, energy: 0.7, danceability: 0.7 },
    energetic: { valence: 0.7, energy: 0.9, danceability: 0.8 },
    calm: { valence: 0.6, energy: 0.3, danceability: 0.4 },
    focused: { valence: 0.5, energy: 0.5, danceability: 0.3 },
    melancholy: { valence: 0.3, energy: 0.4, danceability: 0.3 },
    sad: { valence: 0.2, energy: 0.3, danceability: 0.2 },
    relaxed: { valence: 0.6, energy: 0.2, danceability: 0.3 },
    excited: { valence: 0.9, energy: 0.9, danceability: 0.9 },
  }

  const startFeatures = moodFeatures[currentMood.toLowerCase()] || moodFeatures.calm
  const endFeatures = moodFeatures[targetMood.toLowerCase()] || moodFeatures.happy

  // Calculate number of songs based on duration (assuming 3.5 min average)
  const numSongs = Math.floor(duration / 3.5)
  const playlist = []

  // Filter songs by genre if specified
  let availableSongs = mockSongs
  if (genres.length > 0) {
    availableSongs = mockSongs.filter((song) => genres.some((genre) => song.genre.includes(genre.toLowerCase())))
  }

  // Generate transition playlist
  for (let i = 0; i < numSongs; i++) {
    const progress = i / (numSongs - 1) // 0 to 1
    const targetValence = startFeatures.valence + (endFeatures.valence - startFeatures.valence) * progress
    const targetEnergy = startFeatures.energy + (endFeatures.energy - startFeatures.energy) * progress
    const targetDanceability =
      startFeatures.danceability + (endFeatures.danceability - startFeatures.danceability) * progress

    // Find best matching song
    const bestMatch = availableSongs.reduce((best, song) => {
      const valenceDiff = Math.abs(song.valence - targetValence)
      const energyDiff = Math.abs(song.energy - targetEnergy)
      const danceabilityDiff = Math.abs(song.danceability - targetDanceability)
      const totalDiff = valenceDiff + energyDiff + danceabilityDiff

      const bestValenceDiff = Math.abs(best.valence - targetValence)
      const bestEnergyDiff = Math.abs(best.energy - targetEnergy)
      const bestDanceabilityDiff = Math.abs(best.danceability - targetDanceability)
      const bestTotalDiff = bestValenceDiff + bestEnergyDiff + bestDanceabilityDiff

      return totalDiff < bestTotalDiff ? song : best
    })

    playlist.push({
      ...bestMatch,
      position: i + 1,
      transitionScore: Math.floor((1 - Math.abs(bestMatch.valence - targetValence)) * 100),
    })
  }

  return playlist
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { currentMood, targetMood, duration = 30, genres = [] } = body

    if (!currentMood || !targetMood) {
      return NextResponse.json(
        {
          success: false,
          error: "Current mood and target mood are required",
        },
        { status: 400 },
      )
    }

    // Simulate processing time for AI generation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const playlist = moodChangePlaylist(currentMood, targetMood, duration, genres)

    return NextResponse.json({
      success: true,
      data: {
        playlist,
        metadata: {
          currentMood,
          targetMood,
          duration,
          genres,
          totalSongs: playlist.length,
          estimatedDuration: `${Math.floor(playlist.length * 3.5)} min`,
        },
      },
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate mood flow playlist",
      },
      { status: 500 },
    )
  }
}
