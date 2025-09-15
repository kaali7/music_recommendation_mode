"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, Play, Heart, MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"

const historyItems = [
  {
    id: 1,
    title: "Midnight Vibes Playlist",
    type: "playlist",
    timestamp: "2 hours ago",
    mood: "Calm → Focused",
    duration: "45 min",
    songs: 12,
    image: "/music-playlist-cover.png",
    completionRate: 85,
    date: "2024-01-15",
  },
  {
    id: 2,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    type: "song",
    timestamp: "5 hours ago",
    mood: "Happy",
    duration: "5:55",
    image: "/queen-bohemian-rhapsody.jpg",
    completionRate: 100,
    date: "2024-01-15",
  },
  {
    id: 3,
    title: "Morning Energy Flow",
    type: "playlist",
    timestamp: "1 day ago",
    mood: "Tired → Energetic",
    duration: "32 min",
    songs: 8,
    image: "/morning-energy-playlist.jpg",
    completionRate: 92,
    date: "2024-01-14",
  },
  {
    id: 4,
    title: "Blinding Lights",
    artist: "The Weeknd",
    type: "song",
    timestamp: "1 day ago",
    mood: "Energetic",
    duration: "3:20",
    image: "/the-weeknd-blinding-lights.jpg",
    completionRate: 100,
    date: "2024-01-14",
  },
  {
    id: 5,
    title: "Study Focus Mix",
    type: "playlist",
    timestamp: "2 days ago",
    mood: "Distracted → Focused",
    duration: "1h 15min",
    songs: 18,
    image: "/study-focus-playlist.jpg",
    completionRate: 78,
    date: "2024-01-13",
  },
]

export function ListeningHistory() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" })
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Recent History
            </CardTitle>
            <CardDescription>Your recently played songs and playlists</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={scrollLeft}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={scrollRight}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div ref={scrollContainerRef} className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {historyItems.map((item) => (
            <Card
              key={item.id}
              className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56"
            >
              <CardContent className="p-3">
                <div className="flex items-start gap-2 mb-2">
                  <Avatar className="h-12 w-12 flex-shrink-0">
                    <AvatarImage src={item.image || "/placeholder.svg"} alt={item.title} />
                    <AvatarFallback>
                      <Play className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 mb-1">
                      <Badge variant="outline" className="text-xs px-1 py-0">
                        {item.type}
                      </Badge>
                      {item.completionRate && (
                        <Badge
                          variant={item.completionRate >= 90 ? "default" : "secondary"}
                          className="text-xs px-1 py-0"
                        >
                          {item.completionRate}%
                        </Badge>
                      )}
                    </div>
                    <h4 className="font-semibold text-xs mb-1 line-clamp-2">{item.title}</h4>
                    {item.artist && <p className="text-xs text-muted-foreground mb-1">{item.artist}</p>}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Mood</span>
                    <Badge variant="secondary" className="text-xs px-1 py-0">
                      {item.mood}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{item.duration}</span>
                    {item.songs && <span>{item.songs} songs</span>}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{item.timestamp}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1 mt-2 pt-2 border-t border-border">
                  <Button size="icon" variant="ghost" className="h-6 w-6">
                    <Play className="h-3 w-3" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-6 w-6">
                    <Heart className="h-3 w-3" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-6 w-6">
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="bg-muted/50 border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56 flex items-center justify-center">
            <CardContent className="p-4 text-center">
              <Clock className="h-6 w-6 text-primary mx-auto mb-2" />
              <h4 className="font-semibold text-sm mb-1">Load More</h4>
              <p className="text-xs text-muted-foreground mb-3">View complete history</p>
              <Button variant="outline" size="sm" className="text-xs px-3 py-1 bg-transparent">
                View All
              </Button>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  )
}
