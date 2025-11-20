import { Standing } from '@/lib/types';

interface StandingsTableProps {
  standings: Standing[];
  title: string;
}

export default function StandingsTable({ standings, title }: StandingsTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 py-4">
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="text-left px-6 py-3 font-semibold">#</th>
              <th className="text-left px-6 py-3 font-semibold">Team</th>
              <th className="text-center px-3 py-3 font-semibold">W</th>
              <th className="text-center px-3 py-3 font-semibold">L</th>
              <th className="text-center px-3 py-3 font-semibold">PCT</th>
              <th className="text-center px-3 py-3 font-semibold">GB</th>
              <th className="text-center px-3 py-3 font-semibold">STRK</th>
              <th className="text-center px-3 py-3 font-semibold">L10</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((standing, index) => (
              <tr 
                key={standing.team.id}
                className={`border-b border-gray-100 hover:bg-blue-50 transition ${
                  index < 4 ? 'bg-blue-50/30' : ''
                }`}
              >
                <td className="px-6 py-4 font-semibold text-gray-700">
                  {standing.rank}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ backgroundColor: standing.team.colors.primary }}
                    >
                      {standing.team.abbreviation.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold">{standing.team.name}</div>
                      <div className="text-xs text-gray-500">{standing.team.abbreviation}</div>
                    </div>
                  </div>
                </td>
                <td className="text-center px-3 py-4 font-semibold">
                  {standing.stats.wins}
                </td>
                <td className="text-center px-3 py-4 font-semibold">
                  {standing.stats.losses}
                </td>
                <td className="text-center px-3 py-4">
                  {standing.stats.winPercentage.toFixed(3)}
                </td>
                <td className="text-center px-3 py-4 text-gray-600">
                  {standing.stats.gamesBack === 0 ? '—' : standing.stats.gamesBack}
                </td>
                <td className="text-center px-3 py-4">
                  <span className={`font-semibold ${
                    standing.stats.streak.startsWith('W') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {standing.stats.streak}
                  </span>
                </td>
                <td className="text-center px-3 py-4 text-gray-600">
                  {standing.stats.lastTen}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
