"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Sparkles, List } from "lucide-react"

const moodOptions = [
  "Happy",
  "Sad",
  "Energetic",
  "Calm",
  "Focused",
  "Relaxed",
  "Excited",
  "Melancholy",
  "Motivated",
  "Peaceful",
  "Stressed",
  "Confident",
]

export function PlaylistCreator() {
  const [currentMood, setCurrentMood] = useState("")
  const [targetMood, setTargetMood] = useState("")
  const [playlistName, setPlaylistName] = useState("")
  const [description, setDescription] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [showMoodInputs, setShowMoodInputs] = useState(false)

  const handleGeneratePlaylist = async () => {
    if (!showMoodInputs) {
      setShowMoodInputs(true)
      return
    }

    setIsGenerating(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsGenerating(false)
    // Here you would typically call your mood_change_playlist function
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <List className="h-5 w-5 text-primary" />
          Create Playlist
        </CardTitle>
        <CardDescription>Build your perfect playlist manually or let AI guide your mood journey</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="manual" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="manual" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Manual
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              AI Mood Flow
            </TabsTrigger>
          </TabsList>

          <TabsContent value="manual" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="playlist-name">Playlist Name</Label>
              <Input
                id="playlist-name"
                placeholder="My Awesome Playlist"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
              />
            </div>

            <Button className="w-full bg-transparent" variant="outline" disabled={!playlistName.trim()}>
              <Plus className="h-4 w-4 mr-2" />
              Create Empty Playlist
            </Button>
          </TabsContent>

          <TabsContent value="ai" className="space-y-6">
            {!showMoodInputs ? (
              <div className="text-center space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ai-playlist-name">Playlist Name</Label>
                    <Input
                      id="ai-playlist-name"
                      placeholder="My Mood Journey"
                      value={playlistName}
                      onChange={(e) => setPlaylistName(e.target.value)}
                    />
                  </div>

                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={handleGeneratePlaylist}
                    disabled={!playlistName.trim()}
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate Mood Change Playlist
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="p-6 bg-muted/30 rounded-lg border border-border space-y-4">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Playlist Name</Label>
                      <p className="font-medium">{playlistName}</p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="current-mood">Current Mood</Label>
                        <Select value={currentMood} onValueChange={setCurrentMood}>
                          <SelectTrigger>
                            <SelectValue placeholder="How are you feeling?" />
                          </SelectTrigger>
                          <SelectContent>
                            {moodOptions.map((mood) => (
                              <SelectItem key={mood} value={mood.toLowerCase()}>
                                {mood}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="target-mood">Target Mood</Label>
                        <Select value={targetMood} onValueChange={setTargetMood}>
                          <SelectTrigger>
                            <SelectValue placeholder="Where do you want to be?" />
                          </SelectTrigger>
                          <SelectContent>
                            {moodOptions.map((mood) => (
                              <SelectItem key={mood} value={mood.toLowerCase()}>
                                {mood}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Creation Method</Label>
                      <p className="font-medium">AI Mood Flow</p>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={handleGeneratePlaylist}
                  disabled={!currentMood || !targetMood || isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating Mood Flow...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Create Playlist
                    </>
                  )}
                </Button>
              </>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
