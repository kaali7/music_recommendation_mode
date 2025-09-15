"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Music, Play, Heart, Search, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react"

const genres = [
  {
    name: "Pop",
    count: 1247,
    color: "bg-pink-500",
    trending: true,
    songs: [
      { title: "Blinding Lights", artist: "The Weeknd", duration: "3:20", popularity: 95 },
      { title: "Watermelon Sugar", artist: "Harry Styles", duration: "2:54", popularity: 89 },
      { title: "Levitating", artist: "Dua Lipa", duration: "3:23", popularity: 92 },
      { title: "Good 4 U", artist: "Olivia Rodrigo", duration: "2:58", popularity: 88 },
      { title: "Stay", artist: "The Kid LAROI & Justin Bieber", duration: "2:21", popularity: 91 },
    ],
  },
  {
    name: "Hip-Hop",
    count: 892,
    color: "bg-orange-500",
    trending: false,
    songs: [
      { title: "God's Plan", artist: "Drake", duration: "3:19", popularity: 94 },
      { title: "HUMBLE.", artist: "Kendrick Lamar", duration: "2:57", popularity: 91 },
      { title: "Sicko Mode", artist: "Travis Scott", duration: "5:12", popularity: 88 },
      { title: "Old Town Road", artist: "Lil Nas X", duration: "2:37", popularity: 93 },
      { title: "Rockstar", artist: "Post Malone", duration: "3:38", popularity: 89 },
    ],
  },
  {
    name: "Lo-Fi",
    count: 634,
    color: "bg-purple-500",
    trending: true,
    songs: [
      { title: "Lofi Study", artist: "ChilledCow", duration: "2:45", popularity: 76 },
      { title: "Midnight City", artist: "Jinsang", duration: "3:12", popularity: 82 },
      { title: "Coffee Shop", artist: "Idealism", duration: "2:38", popularity: 79 },
      { title: "Rainy Days", artist: "Kupla", duration: "3:45", popularity: 81 },
      { title: "Sleepy Fish", artist: "C4C", duration: "2:22", popularity: 77 },
    ],
  },
  {
    name: "Electronic",
    count: 756,
    color: "bg-blue-500",
    trending: false,
    songs: [
      { title: "Strobe", artist: "Deadmau5", duration: "10:36", popularity: 85 },
      { title: "Clarity", artist: "Zedd", duration: "4:31", popularity: 90 },
      { title: "Titanium", artist: "David Guetta", duration: "4:05", popularity: 93 },
      { title: "Animals", artist: "Martin Garrix", duration: "5:05", popularity: 87 },
      { title: "Levels", artist: "Avicii", duration: "6:17", popularity: 92 },
    ],
  },
  {
    name: "Rock",
    count: 543,
    color: "bg-red-500",
    trending: false,
    songs: [
      { title: "Bohemian Rhapsody", artist: "Queen", duration: "5:55", popularity: 96 },
      { title: "Stairway to Heaven", artist: "Led Zeppelin", duration: "8:02", popularity: 95 },
      { title: "Hotel California", artist: "Eagles", duration: "6:30", popularity: 94 },
    ],
  },
  {
    name: "Jazz",
    count: 421,
    color: "bg-yellow-500",
    trending: true,
    songs: [
      { title: "Take Five", artist: "Dave Brubeck", duration: "5:24", popularity: 83 },
      { title: "So What", artist: "Miles Davis", duration: "9:22", popularity: 85 },
      { title: "Blue Train", artist: "John Coltrane", duration: "10:42", popularity: 82 },
    ],
  },
]

export function GenreBrowser() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const scrollContainerRef = useRef<HTMLDivElement>(null)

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
              <h3 className="text-xl font-bold">{selectedGenre}</h3>
              <Badge variant="secondary">{selectedGenreData?.count} songs</Badge>
              {selectedGenreData?.trending && (
                <Badge className="bg-primary text-primary-foreground">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Trending
                </Badge>
              )}
            </div>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Popular Songs in {selectedGenre}</CardTitle>
              <CardDescription>Most played tracks in this genre</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {selectedGenreData?.songs.map((song, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors group"
                  >
                    <span className="text-sm text-muted-foreground w-6">{index + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{song.title}</p>
                      <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {song.popularity}% match
                      </Badge>
                      <span className="text-sm text-muted-foreground">{song.duration}</span>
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
                onClick={() => setSelectedGenre(genre.name)}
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
                  <CardTitle className="text-lg">{genre.name}</CardTitle>
                  <CardDescription className="text-xs">{genre.count} songs</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-xs text-muted-foreground">
                    Top songs: {genre.songs.slice(0, 2).map(s => s.title).join(", ")}
                    {genre.songs.length > 2 && "..."}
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