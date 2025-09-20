"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Music, Play, Heart, Search, TrendingUp, ChevronLeft, ChevronRight, Loader2 } from "lucide-react"

interface Track {
  track_id: string
  track_name: string
  track_artist: string
  track_popularity: number
  duration_ms: number
  playlist_genre: string
}

interface GenreData {
  name: string
  count: number
  color: string
  trending: boolean
  songs: Track[]
}

export function GenreBrowser() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [genres, setGenres] = useState<GenreData[]>([])
  const [loading, setLoading] = useState(false)
  const [genreTracks, setGenreTracks] = useState<Track[]>([])
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Fetch all available genres
  const fetchGenres = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://127.0.0.1:5000/api/genres')
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.genres) {
        // Map genres to color scheme
        const colorPalette = [
          "bg-pink-500", "bg-orange-500", "bg-purple-500", "bg-blue-500", 
          "bg-red-500", "bg-yellow-500", "bg-green-500", "bg-indigo-500",
          "bg-teal-500", "bg-cyan-500", "bg-amber-500", "bg-lime-500",
          "bg-emerald-500", "bg-violet-500", "bg-fuchsia-500"
        ]
        
        const genreList = data.genres.map((genre: string, index: number) => ({
          name: genre,
          count: 0,
          color: colorPalette[index % colorPalette.length],
          trending: Math.random() > 0.5,
          songs: []
        }))
        
        setGenres(genreList)
      }
    } catch (error) {
      console.error('Error fetching genres:', error)
      // Fallback to hardcoded genres if API fails
      const fallbackGenres = ['pop', 'rock', 'jazz', 'hip-hop', 'electronic', 'lofi']
      const colorPalette = [
        "bg-pink-500", "bg-orange-500", "bg-purple-500", "bg-blue-500", 
        "bg-red-500", "bg-yellow-500"
      ]
      
      const genreList = fallbackGenres.map((genre, index) => ({
        name: genre,
        count: 0,
        color: colorPalette[index % colorPalette.length],
        trending: Math.random() > 0.5,
        songs: []
      }))
      
      setGenres(genreList)
    } finally {
      setLoading(false)
    }
  }

  // Fetch tracks for selected genre
  const fetchGenreTracks = async (genre: string) => {
    try {
      setLoading(true)
      const response = await fetch(`http://127.0.0.1:5000/api/playlist/genre/${genre}`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data && Array.isArray(data)) {
        setGenreTracks(data)
        
        // Update genre count
        setGenres(prev => prev.map(g => 
          g.name === genre ? { ...g, count: data.length } : g
        ))
      }
    } catch (error) {
      console.error('Error fetching genre tracks:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGenres()
  }, [])

  const handleGenreClick = (genre: string) => {
    setSelectedGenre(genre)
    if (genreTracks.length === 0 || genreTracks[0]?.playlist_genre !== genre) {
      fetchGenreTracks(genre)
    }
  }

  const filteredGenres = genres.filter((genre) => 
    genre.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectedGenreData = genres.find((g) => g.name === selectedGenre)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' })
    }
  }

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  if (loading && genres.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Loading genres...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Browse by Genre</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search genres..."
            className="pl-10 w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {selectedGenre ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setSelectedGenre(null)} className="text-primary">
              ← Back to Genres
            </Button>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg ${selectedGenreData?.color} flex items-center justify-center`}>
                <Music className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-xl font-bold capitalize">{selectedGenre}</h3>
              <Badge variant="secondary">{Object.keys(genreTracks).length} songs</Badge>
              {selectedGenreData?.trending && (
                <Badge className="bg-primary text-primary-foreground">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Trending
                </Badge>
              )}
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-48">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2">Loading tracks...</span>
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Top Songs in {selectedGenre}</CardTitle>
                <CardDescription>Most popular tracks in this genre</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.values(genreTracks).slice(0, 10).map((track, index) => (
                    <div
                      key={track.track_id}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors group"
                    >
                      <span className="text-sm text-muted-foreground w-6">{index + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{track.track_name}</p>
                        <p className="text-sm text-muted-foreground truncate">{track.track_artist}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {track.track_popularity}% popular
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {formatDuration(track.duration_ms)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="icon" variant="ghost" className="h-8 w-8">
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">All Genres</h3>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={scrollLeft}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={scrollRight}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div 
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
          >
            {filteredGenres.map((genre) => (
              <Card
                key={genre.name}
                className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56"
                onClick={() => handleGenreClick(genre.name)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-lg ${genre.color} flex items-center justify-center`}>
                      <Music className="h-6 w-6 text-white" />
                    </div>
                    {genre.trending && (
                      <Badge className="bg-primary text-primary-foreground text-xs">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg capitalize">{genre.name}</CardTitle>
                  <CardDescription className="text-xs">{genre.count} songs</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-xs text-muted-foreground">
                    Click to view top tracks
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}