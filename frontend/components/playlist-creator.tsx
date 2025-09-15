"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Plus, Sparkles, List, ArrowRight, Play, Heart, MoreHorizontal, Clock, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const moodOptions = [
  "Happy", "Sad", "Energetic", "Calm", "Focused", "Relaxed", 
  "Excited", "Melancholy", "Motivated", "Peaceful", "Stressed", "Confident",
  "Anxious", "Bored", "Overwhelmed", "Indifferent"
]

interface Track {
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
        endMood: targetMood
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
        createdAt: new Date()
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

      {/* Saved Playlists Section */}
      {savedPlaylists.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold">Your Playlists</h3>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedPlaylists.map((playlist) => (
              <Card 
                key={playlist.id} 
                className="bg-card border-border hover:shadow-lg transition-all cursor-pointer hover:scale-105"
                onClick={() => handlePlaylistClick(playlist)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-3 rounded-full ${
                      playlist.type === "ai" ? "bg-primary/10" : "bg-muted/30"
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

      {/* Playlist Detail Dialog */}
      <Dialog open={showPlaylistDetail} onOpenChange={setShowPlaylistDetail}>
        <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {selectedPlaylist?.type === "ai" ? (
                  <Sparkles className="h-5 w-5 text-primary" />
                ) : (
                  <Plus className="h-5 w-5 text-muted-foreground" />
                )}
                {selectedPlaylist?.name}
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowPlaylistDetail(false)}>
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
            <DialogDescription>
              {selectedPlaylist?.description}
              {selectedPlaylist?.type === "ai" && (
                <span className="block mt-1">
                  Transition from {selectedPlaylist.startMood} to {selectedPlaylist.endMood}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          {selectedPlaylist && (
            <div className="space-y-4 py-4">
              <div className="space-y-3">
                <h4 className="font-semibold">Playlist Tracks</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {Object.entries(selectedPlaylist.tracks).length > 0 ? (
                    Object.entries(selectedPlaylist.tracks).map(([trackId, track], index) => (
                      <div
                        key={trackId}
                        className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors group"
                      >
                        <span className="text-sm text-muted-foreground w-6">{index + 1}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{track.track_name}</p>
                          <p className="text-sm text-muted-foreground truncate">{track.track_artist}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {track.mood}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {track.playlist_genre}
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
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Plus className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>This playlist is empty</p>
                      <p className="text-sm">Add songs to get started</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="text-sm text-muted-foreground">
                  Created {formatDate(selectedPlaylist.createdAt)}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setShowPlaylistDetail(false)}>
                    Close
                  </Button>
                  <Button className="bg-primary hover:bg-primary/90">
                    <Play className="h-4 w-4 mr-2" />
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
        <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Your AI Generated Playlist
            </DialogTitle>
            <DialogDescription>
              Transition from {currentMood} to {targetMood} with {Object.keys(generatedPlaylist || {}).length} carefully selected songs
            </DialogDescription>
          </DialogHeader>
          
          {generatedPlaylist && (
            <div className="space-y-4 py-4">
              <div className="grid gap-2">
                <Label>Playlist Name</Label>
                <Input
                  placeholder="Name your playlist"
                  value={playlistName}
                  onChange={(e) => setPlaylistName(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Playlist Tracks</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {Object.entries(generatedPlaylist).map(([trackId, track], index) => (
                    <div
                      key={trackId}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors group"
                    >
                      <span className="text-sm text-muted-foreground w-6">{index + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{track.track_name}</p>
                        <p className="text-sm text-muted-foreground truncate">{track.track_artist}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {track.mood}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {track.playlist_genre}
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
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowPlaylistDialog(false)}>
                  Close
                </Button>
                <Button 
                  onClick={handleSavePlaylist}
                  className="bg-primary hover:bg-primary/90"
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