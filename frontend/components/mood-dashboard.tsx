"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Zap, Coffee, Smile, Frown, Music2, Brain, Activity, Target, TrendingUp, Sparkles } from "lucide-react"

const moods = [
  {
    name: "Happy",
    icon: Smile,
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    intensity: 85,
    description: "Upbeat and joyful",
  },
  {
    name: "Energetic",
    icon: Zap,
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    intensity: 92,
    description: "High energy and motivated",
  },
  {
    name: "Calm",
    icon: Heart,
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    intensity: 78,
    description: "Peaceful and relaxed",
  },
  {
    name: "Focused",
    icon: Coffee,
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    intensity: 88,
    description: "Concentrated and alert",
  },
  {
    name: "Melancholy",
    icon: Frown,
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    intensity: 45,
    description: "Reflective and contemplative",
  },
]

const moodAnalysis = {
  currentMood: "Happy & Energetic",
  confidence: 87,
  dominantFeatures: {
    valence: 0.82,
    energy: 0.91,
    danceability: 0.76,
    tempo: 128,
  },
  recommendations: [
    "Continue with upbeat pop tracks",
    "Try some dance/electronic music",
    "Maintain high-energy playlist flow",
  ],
  moodHistory: [
    { time: "9:00 AM", mood: "Calm", intensity: 65 },
    { time: "11:00 AM", mood: "Focused", intensity: 82 },
    { time: "1:00 PM", mood: "Happy", intensity: 85 },
    { time: "3:00 PM", mood: "Energetic", intensity: 92 },
  ],
}

export function MoodDashboard() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [activeTab, setActiveTab] = useState("current")

  const handleMoodAnalysis = async () => {
    setIsAnalyzing(true)
    // Simulate AI mood analysis
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsAnalyzing(false)
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Music2 className="h-5 w-5 text-primary" />
          Mood Analysis
        </CardTitle>
        <CardDescription>AI-powered emotional state detection and music recommendations</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="current">Current</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {moods.map((mood) => {
                const Icon = mood.icon
                const isSelected = selectedMood === mood.name
                return (
                  <Button
                    key={mood.name}
                    variant={isSelected ? "default" : "outline"}
                    className={`h-auto p-4 flex flex-col items-center gap-2 transition-all ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-accent hover:border-primary bg-transparent"
                    }`}
                    onClick={() => setSelectedMood(isSelected ? null : mood.name)}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-sm font-medium">{mood.name}</span>
                    <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                      <div
                        className="bg-primary h-1.5 rounded-full transition-all"
                        style={{ width: `${mood.intensity}%` }}
                      />
                    </div>
                    <span className="text-xs opacity-75">{mood.intensity}%</span>
                  </Button>
                )
              })}
            </div>

            <div className="pt-4 border-t border-border space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium">Current Mood Detection</span>
                  <p className="text-xs text-muted-foreground">Based on your recent listening patterns</p>
                </div>
                <Button
                  size="sm"
                  onClick={handleMoodAnalysis}
                  disabled={isAnalyzing}
                  className="bg-primary hover:bg-primary/90"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain className="h-3 w-3 mr-2" />
                      Analyze
                    </>
                  )}
                </Button>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Detected Mood</span>
                  <Badge className="bg-primary text-primary-foreground">{moodAnalysis.confidence}% confidence</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Smile className="h-4 w-4 text-primary" />
                  <span className="font-medium">{moodAnalysis.currentMood}</span>
                </div>
                <Progress value={moodAnalysis.confidence} className="mt-2" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            <div className="grid gap-4">
              <Card className="bg-muted/50 border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Activity className="h-4 w-4 text-primary" />
                    Audio Feature Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Valence (Positivity)</span>
                      <span>{(moodAnalysis.dominantFeatures.valence * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={moodAnalysis.dominantFeatures.valence * 100} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Energy</span>
                      <span>{(moodAnalysis.dominantFeatures.energy * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={moodAnalysis.dominantFeatures.energy * 100} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Danceability</span>
                      <span>{(moodAnalysis.dominantFeatures.danceability * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={moodAnalysis.dominantFeatures.danceability * 100} />
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-border">
                    <span>Average Tempo</span>
                    <span>{moodAnalysis.dominantFeatures.tempo} BPM</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-muted/50 border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {moodAnalysis.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Sparkles className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Today's Mood Journey</h4>
              <Badge variant="outline" className="text-xs">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending Up
              </Badge>
            </div>

            <div className="space-y-3">
              {moodAnalysis.moodHistory.map((entry, index) => (
                <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30 border border-border">
                  <div className="text-sm font-medium text-muted-foreground w-16">{entry.time}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{entry.mood}</span>
                      <Badge variant="secondary" className="text-xs">
                        {entry.intensity}%
                      </Badge>
                    </div>
                    <Progress value={entry.intensity} className="h-1.5" />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Your mood has been trending upward throughout the day
                </p>
                <Button variant="outline" size="sm" className="bg-transparent">
                  View Full History
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
