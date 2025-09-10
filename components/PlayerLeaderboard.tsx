/**
 * A client component that renders a leaderboard for player statistics.
 * Users can switch between different statistical categories to see the
 * top 5 players for each category.
 */

'use client';

import { useState } from 'react';
import { PlayerStats } from '@/types';
import { cn } from '@/lib/utils';

type StatCategory = 'pts' | 'reb' | 'ast';

interface PlayerLeaderboardProps {
  players: (PlayerStats & { first_name?: string; last_name?: string })[];
}

export default function PlayerLeaderboard({ players }: PlayerLeaderboardProps) {
  const [category, setCategory] = useState<StatCategory>('pts');

  const sortedPlayers = [...players]
    .sort((a, b) => b[category] - a[category])
    .slice(0, 5);

  const categoryLabels: { [key in StatCategory]: string } = {
    pts: 'Points',
    reb: 'Rebounds',
    ast: 'Assists',
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Top 5 Leaders</h2>
      <div className="flex space-x-2 mb-4 border-b">
        {(['pts', 'reb', 'ast'] as StatCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              'px-4 py-2 text-sm font-medium rounded-t-lg transition-colors',
              category === cat
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>
      <ul>
        {sortedPlayers.map((player, index) => (
          <li key={player.player_id} className="flex justify-between items-center py-2 border-b last:border-b-0">
            <span className="font-medium text-gray-800">
              {index + 1}. {player.first_name || 'Unknown'} {player.last_name || 'Player'}
            </span>
            <span className="font-bold text-blue-600">{player[category].toFixed(1)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}