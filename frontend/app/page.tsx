import { Header } from "@/components/header"
import { GenreBrowser } from "@/components/genre-browser"
import { PlaylistCreator } from "@/components/playlist-creator"
import { ListeningHistory } from "@/components/listening-history"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-balance text-foreground">Welcome to AuraFlow</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Transform your emotional state through AI-powered music curation. Let us guide your mood journey with
            personalized playlists.
          </p>
        </div>

        <div className="space-y-8">
          <ListeningHistory />
          <PlaylistCreator />
          <GenreBrowser />
        </div>
      </main>
    </div>
  )
}
