

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-800 via-pink-600 to-indigo-500 text-white flex flex-col items-center justify-center p-6">
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold">🎧 My Music Hub</h1>
        <p className="mt-2 text-lg">Discover your favorite tunes and vibes</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl">
        {[
          { title: "Chill Beats", description: "Relax and vibe out" },
          { title: "Rock Anthems", description: "Feel the power of rock" },
          { title: "Pop Hits", description: "Stay trendy with pop hits" },
          { title: "Jazz Classics", description: "Smooth jazz for focus" },
          { title: "EDM Party", description: "Get your party started" },
          { title: "Acoustic Moods", description: "Soft acoustic tunes" },
        ].map((playlist, index) => (
          <div key={index} className="bg-white bg-opacity-20 rounded-lg p-5 hover:bg-opacity-30 transition cursor-pointer shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">{playlist.title}</h2>
            <p>{playlist.description}</p>
          </div>
        ))}
      </div>

      <footer className="mt-12 text-sm opacity-75">
        © 2025 My Music Hub. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
