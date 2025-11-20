import { Match } from '@/lib/types';

interface ScoreCardProps {
  match: Match;
}

export default function ScoreCard({ match }: ScoreCardProps) {
  const isLive = match.status === 'live';
  const isFinal = match.status === 'final';

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-4 border border-gray-200">
      {/* Status Badge */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs text-gray-500">
          {match.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
        {isLive && (
          <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold rounded animate-pulse">
            LIVE
          </span>
        )}
        {isFinal && (
          <span className="px-2 py-1 bg-gray-600 text-white text-xs font-bold rounded">
            FINAL
          </span>
        )}
      </div>

      {/* Away Team */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3 flex-1">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold"
            style={{ backgroundColor: match.awayTeam.colors.primary }}
          >
            {match.awayTeam.abbreviation.charAt(0)}
          </div>
          <div>
            <div className="font-semibold">{match.awayTeam.name}</div>
            <div className="text-xs text-gray-500">
              {match.awayTeam.stats.wins}-{match.awayTeam.stats.losses}
            </div>
          </div>
        </div>
        <div className={`text-2xl font-bold ${match.awayScore > match.homeScore ? 'text-blue-600' : 'text-gray-400'}`}>
          {match.awayScore}
        </div>
      </div>

      {/* Home Team */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold"
            style={{ backgroundColor: match.homeTeam.colors.primary }}
          >
            {match.homeTeam.abbreviation.charAt(0)}
          </div>
          <div>
            <div className="font-semibold">{match.homeTeam.name}</div>
            <div className="text-xs text-gray-500">
              {match.homeTeam.stats.wins}-{match.homeTeam.stats.losses}
            </div>
          </div>
        </div>
        <div className={`text-2xl font-bold ${match.homeScore > match.awayScore ? 'text-blue-600' : 'text-gray-400'}`}>
          {match.homeScore}
        </div>
      </div>

      {/* Additional Info */}
      {match.venue && (
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
          📍 {match.venue}
        </div>
      )}
    </div>
  );
}
