'use client';
import { useState } from 'react';

export default function Home() {
const [ArtistGenre, setArtistGenre] = useState('');
const [AlbumMood, setAlbumMood] = useState('');
const [ReleaseTiming, setReleaseTiming] = useState('');
const [ArtisticReferences, setArtisticReferences] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artist_genre, album_mood, release_timing, artistic_references }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No response');
    } catch(e: any) { setOutput('Error: ' + e.message); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">Album Cover Concept</h1>
          <p className="text-gray-400 mb-8">Generate album cover concepts with visual direction.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Artist Genre</label><input value={ArtistGenre} onChange={e=>setArtistGenre(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter artist genre..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Album Mood</label><input value={AlbumMood} onChange={e=>setAlbumMood(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter album mood..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Release Timing</label><input value={ReleaseTiming} onChange={e=>setReleaseTiming(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter release timing..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Artistic References</label><input value={ArtisticReferences} onChange={e=>setArtisticReferences(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter artistic references..." /></div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white disabled:opacity-50 transition-opacity"
              style={backgroundColor: 'hsl(265,55%,50%)'}>
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}