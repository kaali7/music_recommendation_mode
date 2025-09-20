"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, Play, Heart, MoreHorizontal, ChevronLeft, ChevronRight, Trash2, History } from "lucide-react"

interface HistoryTrack {
  id: number
  track_id: string
  track_name: string
  track_artist: string
  playlist_genre?: string
  playlist_subgenre?: string
  track_popularity?: number
  track_href?: string
  duration_ms?: number
  played_at?: string
}

interface HistoryResponse {
  success: boolean
  tracks?: HistoryTrack[]
  track?: HistoryTrack
  message?: string
  error?: string
  count?: number
}

export function ListeningHistory() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [historyTracks, setHistoryTracks] = useState<HistoryTrack[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Fetch history tracks from backend
  const fetchHistoryTracks = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('http://127.0.0.1:5000/api/history/get_all_tracks')
      const data: HistoryResponse = await response.json()
      
      if (data.success && data.tracks) {
        setHistoryTracks(data.tracks)
      }
    } catch (error) {
      console.error('Error fetching history tracks:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Add track to history
  const addToHistory = async (trackData: any) => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/history/add_track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(trackData)
      })
      
      const data: HistoryResponse = await response.json()
      
      if (data.success) {
        fetchHistoryTracks() // Refresh history list
        return true
      } else {
        console.error('Error adding to history:', data.error)
        return false
      }
    } catch (error) {
      console.error('Error adding to history:', error)
      return false
    }
  }

  // Remove track from history
  const removeFromHistory = async (historyId: number) => {
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/history/delete_track/${historyId}`, {
        method: 'DELETE'
      })
      
      const data: HistoryResponse = await response.json()
      
      if (data.success) {
        setHistoryTracks(prev => prev.filter(track => track.id !== historyId))
        return true
      } else {
        console.error('Error removing from history:', data.error)
        return false
      }
    } catch (error) {
      console.error('Error removing from history:', error)
      return false
    }
  }

  // Clear all history
  const clearHistory = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/history/clear_history', {
        method: 'DELETE'
      })
      
      const data: HistoryResponse = await response.json()
      
      if (data.success) {
        setHistoryTracks([])
        return true
      } else {
        console.error('Error clearing history:', data.error)
        return false
      }
    } catch (error) {
      console.error('Error clearing history:', error)
      return false
    }
  }

  // Handle playing a track (adds to history)
  const handlePlayTrack = async (track: HistoryTrack) => {
    // Add to history when a track is played
    await addToHistory({
      track_id: track.track_id,
      track_name: track.track_name,
      track_artist: track.track_artist,
      playlist_genre: track.playlist_genre,
      playlist_subgenre: track.playlist_subgenre,
      track_popularity: track.track_popularity,
      track_href: track.track_href,
      duration_ms: track.duration_ms
    })
    // Add your actual play logic here
    console.log('Playing track:', track.track_name)
  }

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

  const formatDuration = (ms: number = 0) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
    
    if (diffInSeconds < 60) return 'Just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`
    return date.toLocaleDateString()
  }

  // Load history on component mount
  useEffect(() => {
    fetchHistoryTracks()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Listening History</h2>
        <div className="flex items-center gap-2">
          {historyTracks.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearHistory}
              className="text-xs"
            >
              <Trash2 className="h-3 w-3 mr-1" />
              Clear All
            </Button>
          )}
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={scrollLeft}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={scrollRight}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2">Loading history...</span>
        </div>
      ) : (
        <div 
          ref={scrollContainerRef} 
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
        >
          {historyTracks.length > 0 ? (
            historyTracks.map((track) => (
              <Card
                key={track.id}
                className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-muted">
                        <Play className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <Badge variant="secondary" className="text-xs">
                      Track
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{track.track_name}</CardTitle>
                  <CardDescription className="text-xs">{track.track_artist}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    {track.playlist_genre && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Genre</span>
                        <Badge variant="outline" className="text-xs">
                          {track.playlist_genre}
                        </Badge>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Duration</span>
                      <span>{formatDuration(track.duration_ms)}</span>
                    </div>
                    
                    {track.track_popularity && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Popularity</span>
                        <span>{track.track_popularity}%</span>
                      </div>
                    )}
                    
                    {track.played_at && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Played</span>
                        <span>{formatTimeAgo(track.played_at)}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-center gap-1 mt-4 pt-3 border-t border-border">
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="h-8 w-8"
                      onClick={() => handlePlayTrack(track)}
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="h-8 w-8"
                      onClick={() => removeFromHistory(track.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="bg-muted/30 border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56 flex items-center justify-center">
              <CardContent className="p-6 text-center">
                <History className="h-8 w-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold text-sm mb-1">No History Yet</h4>
                <p className="text-xs text-muted-foreground mb-4">Start playing tracks to see them here</p>
              </CardContent>
            </Card>
          )}

          <Card className="bg-muted/30 border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 flex-shrink-0 w-56 flex items-center justify-center">
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
              <h4 className="font-semibold text-sm mb-1">Load More</h4>
              <p className="text-xs text-muted-foreground mb-4">View complete history</p>
              <Button variant="default" size="sm" className="text-xs px-4 py-2" onClick={fetchHistoryTracks}>
                Refresh
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}