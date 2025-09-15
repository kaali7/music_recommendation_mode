"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Play, Heart, Plus } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const searchResults = {
  songs: [
    {
      id: 1,
      title: "Blinding Lights",
      artist: "The Weeknd",
      album: "After Hours",
      duration: "3:20",
      popularity: 95,
      mood: "Energetic",
      image: "/the-weeknd-blinding-lights.jpg",
    },
    {
      id: 2,
      title: "Watermelon Sugar",
      artist: "Harry Styles",
      album: "Fine Line",
      duration: "2:54",
      popularity: 89,
      mood: "Happy",
      image: "/harry-styles-watermelon-sugar.jpg",
    },
    {
      id: 3,
      title: "Levitating",
      artist: "Dua Lipa",
      album: "Future Nostalgia",
      duration: "3:23",
      popularity: 92,
      mood: "Energetic",
      image: "/dua-lipa-levitating.jpg",
    },
  ],
  artists: [
    {
      id: 1,
      name: "The Weeknd",
      followers: "12.5M",
      topSong: "Blinding Lights",
      image: "/the-weeknd-artist.jpg",
    },
    {
      id: 2,
      name: "Harry Styles",
      followers: "8.2M",
      topSong: "Watermelon Sugar",
      image: "/harry-styles-artist.jpg",
    },
  ],
  playlists: [
    {
      id: 1,
      name: "Pop Hits 2024",
      creator: "AuraFlow",
      songs: 50,
      followers: "2.1M",
      image: "/pop-hits-2024.jpg",
    },
    {
      id: 2,
      name: "Mood Booster",
      creator: "Community",
      songs: 32,
      followers: "856K",
      image: "/mood-booster-playlist.jpg",
    },
  ],
}

interface SearchResultsProps {
  query: string
  isVisible: boolean
}

export function SearchResults({ query, isVisible }: SearchResultsProps) {
  const [activeTab, setActiveTab] = useState("all")

  if (!isVisible || !query) return null

  return (
    <Card className="absolute top-full left-0 right-0 mt-2 bg-card border-border shadow-lg z-50 max-h-96 overflow-hidden">
      <CardContent className="p-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="border-b border-border px-4 py-2">
            <TabsList className="grid w-full grid-cols-4 h-8">
              <TabsTrigger value="all" className="text-xs">
                All
              </TabsTrigger>
              <TabsTrigger value="songs" className="text-xs">
                Songs
              </TabsTrigger>
              <TabsTrigger value="artists" className="text-xs">
                Artists
              </TabsTrigger>
              <TabsTrigger value="playlists" className="text-xs">
                Playlists
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="max-h-80 overflow-y-auto">
            <TabsContent value="all" className="mt-0 space-y-1">
              {/* Top Results */}
              <div className="px-4 py-2">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Top Result</h4>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                  <Avatar className="h-12 w-12">
                    <AvatarImage
                      src={searchResults.songs[0].image || "/placeholder.svg"}
                      alt={searchResults.songs[0].title}
                    />
                    <AvatarFallback>
                      <Play className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">{searchResults.songs[0].title}</p>
                    <p className="text-sm text-muted-foreground">{searchResults.songs[0].artist}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {searchResults.songs[0].mood}
                  </Badge>
                  <Button size="icon" variant="ghost" className="h-8 w-8">
                    <Play className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Quick Results */}
              <div className="px-4 py-2 border-t border-border">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Songs</h4>
                {searchResults.songs.slice(1, 3).map((song) => (
                  <div
                    key={song.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={song.image || "/placeholder.svg"} alt={song.title} />
                      <AvatarFallback>
                        <Play className="h-3 w-3" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{song.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{song.duration}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="songs" className="mt-0">
              <div className="px-4 py-2 space-y-1">
                {searchResults.songs.map((song) => (
                  <div
                    key={song.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors group"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={song.image || "/placeholder.svg"} alt={song.title} />
                      <AvatarFallback>
                        <Play className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{song.title}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {song.artist} • {song.album}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {song.mood}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{song.duration}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="artists" className="mt-0">
              <div className="px-4 py-2 space-y-1">
                {searchResults.artists.map((artist) => (
                  <div
                    key={artist.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={artist.image || "/placeholder.svg"} alt={artist.name} />
                      <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{artist.name}</p>
                      <p className="text-sm text-muted-foreground">{artist.followers} followers</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Artist
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="playlists" className="mt-0">
              <div className="px-4 py-2 space-y-1">
                {searchResults.playlists.map((playlist) => (
                  <div
                    key={playlist.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <Avatar className="h-12 w-12 rounded-lg">
                      <AvatarImage src={playlist.image || "/placeholder.svg"} alt={playlist.name} />
                      <AvatarFallback>
                        <Play className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{playlist.name}</p>
                      <p className="text-sm text-muted-foreground">
                        By {playlist.creator} • {playlist.songs} songs
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Playlist
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  )
}
