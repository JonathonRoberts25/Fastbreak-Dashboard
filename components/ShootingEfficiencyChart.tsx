/**
 * This client component that renders a bar chart to visualize player shooting efficiency.
 * It uses the Recharts library to compare Field Goal % and 3-Point % for each player.
 */

'use client';

import { PlayerStats } from '@/types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';

interface ChartProps {
  players: (PlayerStats & { first_name?: string; last_name?: string; mp?: number })[];
}

/**
 * The ShootingEfficiencyChart component displays a dual-bar chart that compares
 * FG% and 3P% for all players who have played at least one game.
 * The player names are on the X-axis.
 */

export default function ShootingEfficiencyChart({ players }: ChartProps) {
  const chartData = players
    .filter(p => p.games_played > 0) // Only include players played atleast 1 game
    .map(player => {
      const fgPct = (player.fg_pct || 0) * 100;
      const fg3Pct = (player.fg3_pct || 0) * 100;

      const firstName = player.first_name || '?';
      const lastName = player.last_name || '';

      const firstInitials = firstName.charAt(0);
      const lastInitial = lastName.charAt(0);
      const initials = `${firstInitials}${lastInitial}`;

      return {
        uniqueId: `${initials}-${player.jersey_number}`,
        axisLabel: initials,
        fullName: `${firstName} ${lastName}`,
        'FG%': parseFloat(fgPct.toFixed(1)),
        '3P%': parseFloat(fg3Pct.toFixed(1)),
        mp: player.mp || 0,
      };
    })
    .sort((a, b) => b['FG%'] - a['FG%']);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-96">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Shooting Efficiency</h2>
      <p className="text-xs text-gray-400 text-center mb-4">Hover over a players efficiency stats to see their name and shooting percentages</p>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis  
            dataKey="uniqueId"
            tickFormatter={(tick) => {
              const player = chartData.find(p => p.uniqueId === tick);
              return player ? player.axisLabel : '';
            }} 
            stroke="#515050ff" 
            fontSize={11} 
          />
          <YAxis unit="%" stroke="#515050ff" fontSize={12} />
          <Tooltip 
          formatter={(value) => `${value}%`}
          labelFormatter={(label, payload) => {
            if (payload && payload.length) {
              const data = payload[0].payload;
              return (
                <>
                  <span style={{ fontWeight: 'bold' }}>{data.fullName}</span>
                  <br />
                  <span style={{ color: '#666' }}>{`Minutes Played: ${data.mp}`}</span>
                </>
              );
            }
            return label;
          }}  
          labelStyle={{ color: '#292b2bff'}}
          cursor={{ fill: 'rgba(239, 246, 255, 0.5)' }} />
          <Legend verticalAlign="top" align="right" />
          <Bar dataKey="FG%" fill="#3b82f6" name="Field Goal %" radius={[4, 4, 0, 0]} />
          <Bar dataKey="3P%" fill="#8b5cf6" name="3-Point %" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}