/**
 * This client component that renders a bar chart to visualize player shooting efficiency.
 * It uses the Recharts library to compare Field Goal % and 3-Point % for each player.
 */

'use client';

import { PlayerStats } from '@/types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';

interface ChartProps {
  players: (PlayerStats & { first_name?: string; last_name?: string })[];
}

/**
 * The ShootingEfficiencyChart component displays a dual-bar chart that compares
 * FG% and 3P% for all players who have played at least one game.
 * The player names are on the X-axis.
 */

export default function ShootingEfficiencyChart({ players }: ChartProps) {
  const chartData = players
    .filter(p => p.games_played > 0) // Only include players played atleast 1 game
    .map(player => ({
      name: `${player.first_name?.charAt(0)}. ${player.last_name}`,
      'FG%': parseFloat((player.fg_pct * 100).toFixed(1)),
      '3P%': parseFloat((player.fg3_pct * 100).toFixed(1)),
    }))
    .sort((a, b) => b['FG%'] - a['FG%']);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-96">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Shooting Efficiency</h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" stroke="#888888" fontSize={12} />
          <YAxis unit="%" stroke="#888888" fontSize={12} />
          <Tooltip formatter={(value) => `${value}%`} cursor={{ fill: 'rgba(239, 246, 255, 0.5)' }} />
          <Legend />
          <Bar dataKey="FG%" fill="#3b82f6" name="Field Goal %" radius={[4, 4, 0, 0]} />
          <Bar dataKey="3P%" fill="#8b5cf6" name="3-Point %" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}