// API utility functions for the frontend

export interface MoodAnalysisRequest {
  listeningHistory: any[]
  currentContext: any
}

export interface MoodFlowRequest {
  currentMood: string
  targetMood: string
  duration?: number
  genres?: string[]
}

export interface SearchRequest {
  query: string
  type?: "all" | "songs" | "artists" | "playlists"
}

export class AuraFlowAPI {
  private static baseUrl = "/api"

  static async analyzeMood(data: MoodAnalysisRequest) {
    const response = await fetch(`${this.baseUrl}/mood-analysis`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return response.json()
  }

  static async generateMoodFlowPlaylist(data: MoodFlowRequest) {
    const response = await fetch(`${this.baseUrl}/playlist/mood-flow`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return response.json()
  }

  static async search(query: string, type = "all") {
    const params = new URLSearchParams({ q: query, type })
    const response = await fetch(`${this.baseUrl}/search?${params}`)
    return response.json()
  }

  static async getHistory(period = "week", limit = 10) {
    const params = new URLSearchParams({ period, limit: limit.toString() })
    const response = await fetch(`${this.baseUrl}/history?${params}`)
    return response.json()
  }

  static async saveToHistory(data: any) {
    const response = await fetch(`${this.baseUrl}/history`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return response.json()
  }
}
