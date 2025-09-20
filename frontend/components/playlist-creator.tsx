"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Plus, Sparkles, List, ArrowRight, Play, Heart, MoreHorizontal, Clock, X, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const moodOptions = [
  "Happy", "Sad", "Energetic", "Calm", "Focused", "Relaxed",
  "Excited", "Melancholy", "Motivated", "Peaceful", "Stressed", "Confident",
  "Anxious", "Bored", "Overwhelmed", "Indifferent"
]

interface Track {
  track_id: string
  track_name: string
  track_artist: string
  playlist_genre: string
  playlist_subgenre: string
  track_popularity: number
  track_href: string
  duration_ms: number
  mood: string
}

interface PlaylistResponse {
  [key: string]: Track
}

interface SavedPlaylist {
  id: string
  name: string
  description: string
  tracks: PlaylistResponse
  type: "manual" | "ai"
  createdAt: Date
  startMood?: string
  endMood?: string
  isFavorite?: boolean
}

interface FavoriteTrack {
  track_id: string
  track_name: string
  track_artist: string
  playlist_genre?: string
  playlist_subgenre?: string
  track_popularity?: number
  track_href?: string
  duration_ms?: number
}

interface FavoriteResponse {
  success: boolean
  tracks?: FavoriteTrack[]
  track?: FavoriteTrack
  message?: string
  error?: string
}

export function PlaylistCreator() {
  const [currentMood, setCurrentMood] = useState("")
  const [targetMood, setTargetMood] = useState("")
  const [playlistName, setPlaylistName] = useState("")
  const [description, setDescription] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [showManualDialog, setShowManualDialog] = useState(false)
  const [showAIDialog, setShowAIDialog] = useState(false)
  const [generatedPlaylist, setGeneratedPlaylist] = useState<PlaylistResponse | null>(null)
  const [showPlaylistDialog, setShowPlaylistDialog] = useState(false)
  const [savedPlaylists, setSavedPlaylists] = useState<SavedPlaylist[]>([])
  const [selectedPlaylist, setSelectedPlaylist] = useState<SavedPlaylist | null>(null)
  const [showPlaylistDetail, setShowPlaylistDetail] = useState(false)
  const [activeTab, setActiveTab] = useState("all")
  const [favoriteTracks, setFavoriteTracks] = useState<FavoriteTrack[]>([])
  const [isFavoriteLoading, setIsFavoriteLoading] = useState(false)

  // Fetch favorite tracks from backend
  const fetchFavoriteTracks = async () => {
    try {
      setIsFavoriteLoading(true)
      const response = await fetch('http://127.0.0.1:5000/api/favorite/get_all_tracks')
      const data: FavoriteResponse = await response.json()
      
      if (data.success && data.tracks) {
        setFavoriteTracks(data.tracks)
      }
    } catch (error) {
      console.error('Error fetching favorite tracks:', error)
    } finally {
      setIsFavoriteLoading(false)
    }
  }

  // Add track to favorites
  const addToFavorites = async (track: Track) => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/favorite/add_track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          track_id: track.track_id,
          track_name: track.track_name,
          track_artist: track.track_artist,
          playlist_genre: track.playlist_genre,
          playlist_subgenre: track.playlist_subgenre,
          track_popularity: track.track_popularity,
          track_href: track.track_href,
          duration_ms: track.duration_ms
        })
      })
      
      const data: FavoriteResponse = await response.json()
      
      if (data.success) {
        fetchFavoriteTracks() // Refresh favorites list
        return true
      } else {
        console.error('Error adding to favorites:', data.error)
        return false
      }
    } catch (error) {
      console.error('Error adding to favorites:', error)
      return false
    }
  }

  // Remove track from favorites
  const removeFromFavorites = async (trackId: string) => {
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/favorite/delete_track/${trackId}`, {
        method: 'DELETE'
      })
      
      const data: FavoriteResponse = await response.json()
      
      if (data.success) {
        fetchFavoriteTracks() // Refresh favorites list
        return true
      } else {
        console.error('Error removing from favorites:', data.error)
        return false
      }
    } catch (error) {
      console.error('Error removing from favorites:', error)
      return false
    }
  }

  // Check if a track is in favorites
  const isTrackInFavorites = (trackId: string) => {
    return favoriteTracks.some(track => track.track_id === trackId)
  }

  // Load favorites on component mount
  useEffect(() => {
    fetchFavoriteTracks()
  }, [])

  const handleGeneratePlaylist = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('http://127.0.0.1:5000/api/playlist/mood-transition', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          start_mood: currentMood,
          end_mood: targetMood
        })
      })

      if (response.ok) {
        const data: PlaylistResponse = await response.json()
        setGeneratedPlaylist(data)
        setShowAIDialog(false)
        setShowPlaylistDialog(true)
      } else {
        console.error('Failed to generate playlist')
      }
    } catch (error) {
      console.error('Error generating playlist:', error)
    }
    setIsGenerating(false)
  }

  const handleSavePlaylist = () => {
    if (generatedPlaylist && playlistName) {
      const newPlaylist: SavedPlaylist = {
        id: Date.now().toString(),
        name: playlistName,
        description: description || `Transition from ${currentMood} to ${targetMood}`,
        tracks: generatedPlaylist,
        type: "ai",
        createdAt: new Date(),
        startMood: currentMood,
        endMood: targetMood,
        isFavorite: false
      }

      setSavedPlaylists(prev => [newPlaylist, ...prev])
      setShowPlaylistDialog(false)
      resetForm()
    }
  }

  const handleCreateManualPlaylist = () => {
    if (playlistName) {
      const newPlaylist: SavedPlaylist = {
        id: Date.now().toString(),
        name: playlistName,
        description: description || "Manual playlist",
        tracks: {},
        type: "manual",
        createdAt: new Date(),
        isFavorite: false
      }

      setSavedPlaylists(prev => [newPlaylist, ...prev])
      setShowManualDialog(false)
      resetForm()
    }
  }

  const handlePlaylistClick = (playlist: SavedPlaylist) => {
    setSelectedPlaylist(playlist)
    setShowPlaylistDetail(true)
  }

  const toggleFavorite = (playlistId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setSavedPlaylists(prev => 
      prev.map(playlist => 
        playlist.id === playlistId 
          ? { ...playlist, isFavorite: !playlist.isFavorite } 
          : playlist
      )
    )
  }

  const resetForm = () => {
    setPlaylistName("")
    setDescription("")
    setCurrentMood("")
    setTargetMood("")
    setGeneratedPlaylist(null)
  }

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  // Filter playlists based on active tab
  const filteredPlaylists = savedPlaylists.filter(playlist => {
    if (activeTab === "all") return true
    if (activeTab === "favorites") return playlist.isFavorite
    if (activeTab === "ai") return playlist.type === "ai"
    if (activeTab === "manual") return playlist.type === "manual"
    return true
  })

  const favoritePlaylists = savedPlaylists.filter(playlist => playlist.isFavorite)

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Create Playlist</h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Manual Playlist Box */}
          <Card
            className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105"
            onClick={() => setShowManualDialog(true)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-muted/30 p-3 rounded-full">
                  <Plus className="h-6 w-6 text-muted-foreground" />
                </div>
              </div>
              <CardTitle className="text-lg">Manual Playlist</CardTitle>
              <CardDescription className="text-xs">
                Build your playlist by adding songs one by one
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-xs text-muted-foreground">
                Create custom playlists with your favorite songs
              </div>
            </CardContent>
          </Card>

          {/* AI Mood Flow Box */}
          <Card
            className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105"
            onClick={() => setShowAIDialog(true)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
              </div>
              <CardTitle className="text-lg">AI Mood Flow</CardTitle>
              <CardDescription className="text-xs">
                Let AI create a playlist that transitions your mood
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-xs text-muted-foreground">
                Transition from your current mood to your desired state
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Favorites Section */}
      {favoritePlaylists.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              Favorite Playlists
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoritePlaylists.map((playlist) => (
              <Card
                key={playlist.id}
                className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 relative"
                onClick={() => handlePlaylistClick(playlist)}
              >
                <div className="absolute top-4 right-4 z-10">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm"
                    onClick={(e) => toggleFavorite(playlist.id, e)}
                  >
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  </Button>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-3 rounded-full ${playlist.type === "ai" ? "bg-primary/10" : "bg-muted/30"
                      }`}>
                      {playlist.type === "ai" ? (
                        <Sparkles className="h-6 w-6 text-primary" />
                      ) : (
                        <Plus className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    {playlist.type === "ai" && (
                      <Badge variant="secondary" className="text-xs">
                        {playlist.startMood} → {playlist.endMood}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{playlist.name}</CardTitle>
                  <CardDescription className="text-xs line-clamp-2">
                    {playlist.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {Object.keys(playlist.tracks).length} tracks
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDate(playlist.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <Button size="sm" variant="outline" className="text-xs">
                      <Play className="h-3 w-3 mr-1" />
                      Play
                    </Button>
                    <Button size="sm" variant="ghost" className="text-xs">
                      <Heart className="h-3 w-3 mr-1" />
                      Like
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Saved Playlists Section */}
      {savedPlaylists.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Your Playlists</h3>
          </div>
          
          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Playlists</TabsTrigger>
              <TabsTrigger value="favorites">Favorites</TabsTrigger>
              <TabsTrigger value="ai">AI Generated</TabsTrigger>
              <TabsTrigger value="manual">Manual</TabsTrigger>
            </TabsList>
            
            <TabsContent value={activeTab} className="mt-4">
              {filteredPlaylists.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPlaylists.map((playlist) => (
                    <Card
                      key={playlist.id}
                      className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105 relative"
                      onClick={() => handlePlaylistClick(playlist)}
                    >
                      <div className="absolute top-4 right-4 z-10">
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm ${playlist.isFavorite ? 'bg-yellow-400/20' : ''}`}
                          onClick={(e) => toggleFavorite(playlist.id, e)}
                        >
                          <Star className={`h-4 w-4 ${playlist.isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                        </Button>
                      </div>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-3 rounded-full ${playlist.type === "ai" ? "bg-primary/10" : "bg-muted/30"
                            }`}>
                            {playlist.type === "ai" ? (
                              <Sparkles className="h-6 w-6 text-primary" />
                            ) : (
                              <Plus className="h-6 w-6 text-muted-foreground" />
                            )}
                          </div>
                          {playlist.type === "ai" && (
                            <Badge variant="secondary" className="text-xs">
                              {playlist.startMood} → {playlist.endMood}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg">{playlist.name}</CardTitle>
                        <CardDescription className="text-xs line-clamp-2">
                          {playlist.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            {Object.keys(playlist.tracks).length} tracks
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDate(playlist.createdAt)}
                          </span>
                        </div>
                        <div className="flex items-center justify-center gap-2 mt-4">
                          <Button size="sm" variant="outline" className="text-xs">
                            <Play className="h-3 w-3 mr-1" />
                            Play
                          </Button>
                          <Button size="sm" variant="ghost" className="text-xs">
                            <Heart className="h-3 w-3 mr-1" />
                            Like
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border border-dashed rounded-lg">
                  <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Star className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h4 className="font-medium text-lg mb-1">No playlists found</h4>
                  <p className="text-muted-foreground text-sm">
                    {activeTab === "favorites" 
                      ? "You don't have any favorite playlists yet." 
                      : `You don't have any ${activeTab} playlists yet.`}
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Playlist Detail Dialog */}
      <Dialog open={showPlaylistDetail} onOpenChange={setShowPlaylistDetail}>
        <DialogContent className="sm:max-w-3xl max-h-[95dvh] w-[90vw] overflow-y-auto">
          <DialogHeader className="sticky top-0 bg-background z-10 pb-2 border-b">
            <DialogTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                {selectedPlaylist?.type === "ai" ? (
                  <Sparkles className="h-5 w-5 text-primary" />
                ) : (
                  <Plus className="h-5 w-5 text-muted-foreground" />
                )}
                {selectedPlaylist?.name}
              </div>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowPlaylistDetail(false)}>
                <X className="h-3 w-3" />
              </Button>
            </DialogTitle>
            <DialogDescription className="text-sm">
              {selectedPlaylist?.description}
              {selectedPlaylist?.type === "ai" && (
                <span className="block mt-1">
                  Transition from {selectedPlaylist.startMood} to {selectedPlaylist.endMood}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>

          {selectedPlaylist && (
            <div className="space-y-3 py-2">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Playlist Tracks</h4>
                <div className="space-y-1 max-h-[50vh] overflow-y-auto border rounded-lg p-1">
                  {Object.entries(selectedPlaylist.tracks).length > 0 ? (
                    Object.entries(selectedPlaylist.tracks).map(([trackId, track], index) => {
                      const isFavorite = isTrackInFavorites(trackId)
                      
                      return (
                        <div
                          key={trackId}
                          className="flex items-center gap-3 p-2 rounded-md hover:bg-accent/30 transition-colors group"
                        >
                          <span className="text-xs text-muted-foreground w-5 flex-shrink-0">{index + 1}</span>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{track.track_name}</p>
                            <p className="text-xs text-muted-foreground truncate">{track.track_artist}</p>
                          </div>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            <Badge variant="outline" className="text-[10px] py-0 px-1">
                              {track.mood}
                            </Badge>
                            <span className="text-xs text-muted-foreground hidden sm:block">
                              {formatDuration(track.duration_ms)}
                            </span>
                          </div>
                          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-6 w-6"
                              onClick={() => isFavorite ? removeFromFavorites(trackId) : addToFavorites(track)}
                            >
                              <Star className={`h-3 w-3 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-6 w-6">
                              <Play className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="text-center py-6 text-muted-foreground">
                      <Plus className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">This playlist is empty</p>
                      <p className="text-xs">Add songs to get started</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
                <div className="text-muted-foreground">
                  Created {formatDate(selectedPlaylist.createdAt)}
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="outline" size="sm" onClick={() => setShowPlaylistDetail(false)} className="text-xs">
                    Close
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-xs">
                    <Play className="h-3 w-3 mr-1" />
                    Play All
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Manual Creation Dialog */}
      <Dialog open={showManualDialog} onOpenChange={(open) => {
        setShowManualDialog(open)
        if (!open) resetForm()
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create Manual Playlist
            </DialogTitle>
            <DialogDescription>
              Create a new empty playlist and add songs to it later.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="manual-name">Playlist Name</Label>
              <Input
                id="manual-name"
                placeholder="My Awesome Playlist"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="manual-description">Description (Optional)</Label>
              <Input
                id="manual-description"
                placeholder="Describe your playlist"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowManualDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCreateManualPlaylist}
              disabled={!playlistName.trim()}
            >
              Create
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* AI Mood Flow Dialog */}
      <Dialog open={showAIDialog} onOpenChange={(open) => {
        setShowAIDialog(open)
        if (!open) resetForm()
      }}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              AI Mood Flow Playlist
            </DialogTitle>
            <DialogDescription>
              Generate a playlist that transitions your mood from current to target state.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid gap-2">
              <Label htmlFor="ai-name">Playlist Name</Label>
              <Input
                id="ai-name"
                placeholder="My Mood Journey"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-5 items-center gap-4">
              <div className="col-span-2 grid gap-2">
                <Label htmlFor="current-mood">Current Mood</Label>
                <Select value={currentMood} onValueChange={setCurrentMood}>
                  <SelectTrigger>
                    <SelectValue placeholder="How are you feeling?" />
                  </SelectTrigger>
                  <SelectContent>
                    {moodOptions.map((mood) => (
                      <SelectItem key={mood} value={mood}>
                        {mood}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-1 flex justify-center pt-6">
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </div>

              <div className="col-span-2 grid gap-2">
                <Label htmlFor="target-mood">Target Mood</Label>
                <Select value={targetMood} onValueChange={setTargetMood}>
                  <SelectTrigger>
                    <SelectValue placeholder="Where do you want to be?" />
                  </SelectTrigger>
                  <SelectContent>
                    {moodOptions.map((mood) => (
                      <SelectItem key={mood} value={mood}>
                        {mood}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="text-sm font-medium mb-2">How it works</h4>
              <p className="text-sm text-muted-foreground">
                Our AI will create a playlist that gradually transitions your mood from{" "}
                <span className="font-medium">{currentMood || "current state"}</span> to{" "}
                <span className="font-medium">{targetMood || "target state"}</span> through
                carefully selected songs that bridge the emotional gap.
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowAIDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleGeneratePlaylist}
              disabled={!playlistName.trim() || !currentMood || !targetMood || isGenerating}
              className="bg-primary hover:bg-primary/90"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Playlist
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Generated Playlist Dialog */}
      <Dialog open={showPlaylistDialog} onOpenChange={setShowPlaylistDialog}>
        <DialogContent className="sm:max-w-3xl max-h-[95dvh] w-[90vw] overflow-y-auto">
          <DialogHeader className="sticky top-0 bg-background z-10 pb-2 border-b">
            <DialogTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5" />
              Your AI Generated Playlist
            </DialogTitle>
            <DialogDescription className="text-sm">
              Transition from {currentMood} to {targetMood} with {Object.keys(generatedPlaylist || {}).length} carefully selected songs
            </DialogDescription>
          </DialogHeader>

          {generatedPlaylist && (
            <div className="space-y-4 py-2">
              <div className="grid gap-2">
                <Label className="text-sm">Playlist Name</Label>
                <Input
                  placeholder="Name your playlist"
                  value={playlistName}
                  onChange={(e) => setPlaylistName(e.target.value)}
                  className="text-sm"
                />
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Playlist Tracks</h4>
                <div className="space-y-1 max-h-[40vh] overflow-y-auto border rounded-lg p-1">
                  {Object.entries(generatedPlaylist).map(([trackId, track], index) => {
                    const isFavorite = isTrackInFavorites(trackId)
                    
                    return (
                      <div
                        key={trackId}
                        className="flex items-center gap-3 p-2 rounded-md hover:bg-accent/30 transition-colors group"
                      >
                        <span className="text-xs text-muted-foreground w-5 flex-shrink-0">{index + 1}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{track.track_name}</p>
                          <p className="text-xs text-muted-foreground truncate">{track.track_artist}</p>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <Badge variant="outline" className="text-[10px] py-0 px-1">
                            {track.mood}
                          </Badge>
                          <span className="text-xs text-muted-foreground hidden sm:block">
                            {formatDuration(track.duration_ms)}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            className="h-6 w-6"
                            onClick={() => isFavorite ? removeFromFavorites(trackId) : addToFavorites(track)}
                          >
                            <Star className={`h-3 w-3 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-6 w-6">
                            <Play className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 sticky bottom-0 bg-background border-t pt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPlaylistDialog(false)}
                  className="text-xs"
                >
                  Close
                </Button>
                <Button
                  onClick={handleSavePlaylist}
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-xs"
                  disabled={!playlistName.trim()}
                >
                  Save Playlist
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}