import { type NextRequest, NextResponse } from "next/server"

// Mock search database
const mockSearchData = {
  songs: [
    {
      id: 1,
      title: "Blinding Lights",
      artist: "The Weeknd",
      album: "After Hours",
      duration: "3:20",
      popularity: 95,
      mood: "Energetic",
      genre: "pop",
    },
    {
      id: 2,
      title: "Watermelon Sugar",
      artist: "Harry Styles",
      album: "Fine Line",
      duration: "2:54",
      popularity: 89,
      mood: "Happy",
      genre: "pop",
    },
    {
      id: 3,
      title: "Levitating",
      artist: "Dua Lipa",
      album: "Future Nostalgia",
      duration: "3:23",
      popularity: 92,
      mood: "Energetic",
      genre: "pop",
    },
    {
      id: 4,
      title: "Lofi Study",
      artist: "ChilledCow",
      album: "Lofi Hip Hop",
      duration: "2:45",
      popularity: 76,
      mood: "Calm",
      genre: "lofi",
    },
    {
      id: 5,
      title: "Bohemian Rhapsody",
      artist: "Queen",
      album: "A Night at the Opera",
      duration: "5:55",
      popularity: 96,
      mood: "Happy",
      genre: "rock",
    },
  ],
  artists: [
    {
      id: 1,
      name: "The Weeknd",
      followers: "12.5M",
      topSong: "Blinding Lights",
      genre: "pop",
    },
    {
      id: 2,
      name: "Harry Styles",
      followers: "8.2M",
      topSong: "Watermelon Sugar",
      genre: "pop",
    },
    {
      id: 3,
      name: "Dua Lipa",
      followers: "15.1M",
      topSong: "Levitating",
      genre: "pop",
    },
  ],
  playlists: [
    {
      id: 1,
      name: "Pop Hits 2024",
      creator: "AuraFlow",
      songs: 50,
      followers: "2.1M",
      genre: "pop",
    },
    {
      id: 2,
      name: "Mood Booster",
      creator: "Community",
      songs: 32,
      followers: "856K",
      genre: "various",
    },
    {
      id: 3,
      name: "Lo-Fi Study Beats",
      creator: "ChilledCow",
      songs: 24,
      followers: "1.2M",
      genre: "lofi",
    },
  ],
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")
  const type = searchParams.get("type") || "all"

  if (!query) {
    return NextResponse.json(
      {
        success: false,
        error: "Search query is required",
      },
      { status: 400 },
    )
  }

  // Simulate search processing
  await new Promise((resolve) => setTimeout(resolve, 300))

  const results = {
    songs: mockSearchData.songs.filter(
      (song) =>
        song.title.toLowerCase().includes(query.toLowerCase()) ||
        song.artist.toLowerCase().includes(query.toLowerCase()) ||
        song.mood.toLowerCase().includes(query.toLowerCase()),
    ),
    artists: mockSearchData.artists.filter((artist) => artist.name.toLowerCase().includes(query.toLowerCase())),
    playlists: mockSearchData.playlists.filter(
      (playlist) =>
        playlist.name.toLowerCase().includes(query.toLowerCase()) ||
        playlist.creator.toLowerCase().includes(query.toLowerCase()),
    ),
  }

  // Filter by type if specified
  if (type !== "all") {
    const filteredResults = { songs: [], artists: [], playlists: [] }
    if (type === "songs") filteredResults.songs = results.songs
    if (type === "artists") filteredResults.artists = results.artists
    if (type === "playlists") filteredResults.playlists = results.playlists
    return NextResponse.json({ success: true, data: filteredResults })
  }

  return NextResponse.json({
    success: true,
    data: results,
  })
}
