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
    image: "https://images.unsplash.com/photo-1511376777868-611b54f68947?w=300&h=300&fit=crop",
    completionRate: 78,
    date: "2024-01-13",
  },
]

export function ListeningHistory() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Listening History</h2>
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
        {historyItems.map((item) => (
          <Card
            key={item.id}
            className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={item.image} alt={item.title} />
                  <AvatarFallback className="bg-muted">
                    <Play className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <Badge variant="secondary" className="text-xs">
                  {item.type}
                </Badge>
              </div>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              {item.artist && (
                <CardDescription className="text-xs">{item.artist}</CardDescription>
              )}
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Mood</span>
                  <Badge variant="outline" className="text-xs">
                    {item.mood}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Duration</span>
                  <span>{item.duration}</span>
                </div>
                
                {item.songs && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Songs</span>
                    <span>{item.songs}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Played</span>
                  <span>{item.timestamp}</span>
                </div>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Completion</span>
                  <Badge 
                    variant={item.completionRate >= 90 ? "default" : "secondary"} 
                    className="text-xs"
                  >
                    {item.completionRate}%
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1 mt-4 pt-3 border-t border-border">
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Play className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        <Card className="bg-muted/30 border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56 flex items-center justify-center">
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-semibold text-sm mb-1">Load More</h4>
            <p className="text-xs text-muted-foreground mb-4">View complete history</p>
            <Button variant="default" size="sm" className="text-xs px-4 py-2">
              View All
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}