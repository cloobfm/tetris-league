import Hero from '@/components/sections/Hero';
import ScoreCard from '@/components/ui/ScoreCard';
import StandingsTable from '@/components/ui/StandingsTable';
import { Match, Standing } from '@/lib/types';

// Sample data
const sampleMatches: Match[] = [
  {
    id: '1',
    homeTeam: {
      id: 't1',
      name: 'Block Masters',
      abbreviation: 'BLM',
      colors: { primary: '#1e40af', secondary: '#3b82f6' },
      conference: 'East',
      division: 'Atlantic',
      stats: { wins: 15, losses: 8, winPercentage: 0.652, streak: 'W3', lastTen: '7-3', gamesBack: 0 }
    },
    awayTeam: {
      id: 't2',
      name: 'Tetris Titans',
      abbreviation: 'TTN',
      colors: { primary: '#7c3aed', secondary: '#a78bfa' },
      conference: 'West',
      division: 'Pacific',
      stats: { wins: 17, losses: 6, winPercentage: 0.739, streak: 'W5', lastTen: '8-2', gamesBack: 0 }
    },
    homeScore: 85,
    awayScore: 92,
    date: new Date(),
    status: 'live',
    venue: 'Block Arena'
  },
  {
    id: '2',
    homeTeam: {
      id: 't3',
      name: 'Line Clearers',
      abbreviation: 'LCR',
      colors: { primary: '#dc2626', secondary: '#ef4444' },
      conference: 'East',
      division: 'Atlantic',
      stats: { wins: 12, losses: 11, winPercentage: 0.522, streak: 'L2', lastTen: '5-5', gamesBack: 3 }
    },
    awayTeam: {
      id: 't4',
      name: 'Combo Kings',
      abbreviation: 'CKG',
      colors: { primary: '#059669', secondary: '#10b981' },
      conference: 'West',
      division: 'Central',
      stats: { wins: 14, losses: 9, winPercentage: 0.609, streak: 'W1', lastTen: '6-4', gamesBack: 1.5 }
    },
    homeScore: 78,
    awayScore: 81,
    date: new Date(Date.now() - 3600000),
    status: 'final'
  }
];

const eastStandings: Standing[] = [
  {
    rank: 1,
    team: {
      id: 't1',
      name: 'Block Masters',
      abbreviation: 'BLM',
      colors: { primary: '#1e40af', secondary: '#3b82f6' },
      conference: 'East',
      division: 'Atlantic',
      stats: { wins: 15, losses: 8, winPercentage: 0.652, streak: 'W3', lastTen: '7-3', gamesBack: 0 }
    },
    stats: { wins: 15, losses: 8, winPercentage: 0.652, streak: 'W3', lastTen: '7-3', gamesBack: 0 }
  },
  {
    rank: 2,
    team: {
      id: 't5',
      name: 'Speed Stackers',
      abbreviation: 'SPD',
      colors: { primary: '#ea580c', secondary: '#fb923c' },
      conference: 'East',
      division: 'Atlantic',
      stats: { wins: 13, losses: 10, winPercentage: 0.565, streak: 'L1', lastTen: '6-4', gamesBack: 2 }
    },
    stats: { wins: 13, losses: 10, winPercentage: 0.565, streak: 'L1', lastTen: '6-4', gamesBack: 2 }
  },
  {
    rank: 3,
    team: {
      id: 't3',
      name: 'Line Clearers',
      abbreviation: 'LCR',
      colors: { primary: '#dc2626', secondary: '#ef4444' },
      conference: 'East',
      division: 'Atlantic',
      stats: { wins: 12, losses: 11, winPercentage: 0.522, streak: 'L2', lastTen: '5-5', gamesBack: 3 }
    },
    stats: { wins: 12, losses: 11, winPercentage: 0.522, streak: 'L2', lastTen: '5-5', gamesBack: 3 }
  }
];

const westStandings: Standing[] = [
  {
    rank: 1,
    team: {
      id: 't2',
      name: 'Tetris Titans',
      abbreviation: 'TTN',
      colors: { primary: '#7c3aed', secondary: '#a78bfa' },
      conference: 'West',
      division: 'Pacific',
      stats: { wins: 17, losses: 6, winPercentage: 0.739, streak: 'W5', lastTen: '8-2', gamesBack: 0 }
    },
    stats: { wins: 17, losses: 6, winPercentage: 0.739, streak: 'W5', lastTen: '8-2', gamesBack: 0 }
  },
  {
    rank: 2,
    team: {
      id: 't4',
      name: 'Combo Kings',
      abbreviation: 'CKG',
      colors: { primary: '#059669', secondary: '#10b981' },
      conference: 'West',
      division: 'Central',
      stats: { wins: 14, losses: 9, winPercentage: 0.609, streak: 'W1', lastTen: '6-4', gamesBack: 1.5 }
    },
    stats: { wins: 14, losses: 9, winPercentage: 0.609, streak: 'W1', lastTen: '6-4', gamesBack: 1.5 }
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />

      {/* Scores Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Today's Matches</h2>
          <a href="/scores" className="text-blue-600 hover:text-blue-800 font-semibold">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleMatches.map((match) => (
            <ScoreCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      {/* Standings Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-6">League Standings</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StandingsTable standings={eastStandings} title="Eastern Conference" />
          <StandingsTable standings={westStandings} title="Western Conference" />
        </div>
      </section>

      {/* News Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Latest News</h2>
          <a href="/news" className="text-blue-600 hover:text-blue-800 font-semibold">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <article key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-600" />
              <div className="p-6">
                <span className="text-xs text-blue-600 font-semibold">HIGHLIGHTS</span>
                <h3 className="text-xl font-bold mt-2 mb-3">
                  Titans Extend Winning Streak to Five
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  The Tetris Titans dominated tonight's matchup with a record-breaking performance...
                </p>
                <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
