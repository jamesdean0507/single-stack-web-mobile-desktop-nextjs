"use client";

import { useState } from "react";

interface Track {
  title: string;
  artist: string;
  duration: string;
  src: string;
}

const tracks: Track[] = [
  { title: "Sample Song 1", artist: "Artist One", duration: "3:24", src: "/music/song1.mp3" },
  { title: "Sample Song 2", artist: "Artist Two", duration: "4:12", src: "/music/song2.mp3" },
];

const playlists = ["Liked Songs", "Discover Weekly", "Your Mix"];

export default function Home() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);

  return (
    <div className="h-screen flex bg-black text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-black p-6 flex flex-col">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-4">My Music</h1>
          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-2 p-2 rounded-lg bg-gray-800 hover:bg-gray-700">
              <span>Home</span>
            </a>
            <a href="#" className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700">
              <span>Search</span>
            </a>
            <a href="#" className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700">
              <span>Your Library</span>
            </a>
          </nav>
        </div>
        <div className="mt-auto">
          <h3 className="text-sm mb-2 text-gray-400">Playlists</h3>
          <div className="space-y-1">
            {playlists.map((playlist, index) => (
              <div key={index} className="p-2 rounded-lg hover:bg-gray-700 cursor-pointer">
                {playlist}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-black p-4 flex items-center justify-between border-b border-gray-800">
          <h2 className="text-2xl font-bold">Home</h2>
          <input
            type="text"
            placeholder="Search for songs, albums, or artists"
            className="flex-1 max-w-md px-4 py-2 bg-gray-800 rounded-full text-white placeholder-gray-400 ml-4"
          />
        </header>

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-auto">
          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Recently Played</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tracks.map((track, index) => (
                <div key={index} className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 cursor-pointer">
                  <div className="w-full h-32 bg-gray-600 rounded mb-4 flex items-center justify-center">
                    <span className="text-4xl">🎵</span>
                  </div>
                  <h4 className="font-semibold">{track.title}</h4>
                  <p className="text-gray-400 text-sm">{track.artist}</p>
                  <button
                    onClick={() => setCurrentTrack(track)}
                    className="mt-2 px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
                  >
                    Play
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Now Playing Bar */}
        {currentTrack && (
          <footer className="h-20 bg-gray-900 p-4 flex items-center justify-between border-t border-gray-800">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-600 rounded flex items-center justify-center">
                <span className="text-xl">🎵</span>
              </div>
              <div>
                <p className="font-semibold">{currentTrack.title}</p>
                <p className="text-gray-400 text-sm">{currentTrack.artist}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-700 rounded">
                <span>⏮️</span>
              </button>
              <button className="p-2 hover:bg-gray-700 rounded">
                <span>▶️</span>
              </button>
              <button className="p-2 hover:bg-gray-700 rounded">
                <span>⏭️</span>
              </button>
            </div>
            <div className="flex-1 max-w-md">
              <audio controls autoPlay src={currentTrack.src} className="w-full">
                Your browser does not support the audio element.
              </audio>
            </div>
          </footer>
        )}
      </main>
    </div>
  );
}
