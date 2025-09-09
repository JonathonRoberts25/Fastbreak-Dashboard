// app/dashboard/page.tsx
'use client';

// IMPORTANT: We are NOT importing withPageAuthRequired
import { useUser } from '@auth0/nextjs-auth0/client';
import { useEffect, useState } from 'react';
import { PlayerStats } from '@/types';

// Import our widget components
import PlayerLeaderboard from '@/components/PlayerLeaderboard';
import ShootingEfficiencyChart from '@/components/ShootingEfficiencyChart';

// We are now exporting the component directly
export default function DashboardPage() {
  // We use useUser to check for authentication status
  const { user, error: userError, isLoading: isUserLoading } = useUser();
  
  // State for our player data
  const [stats, setStats] = useState<PlayerStats[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    // Only fetch data if the user has been loaded
    if (!isUserLoading && user) {
      async function fetchPlayerStats() {
        try {
          const response = await fetch('/api/player-stats');
          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch data from the server.');
          }
          const data: PlayerStats[] = await response.json();
          setStats(data);
        } catch (err) {
          setDataError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
          setLoadingData(false);
        }
      }
      fetchPlayerStats();
    }
  }, [isUserLoading, user]); // Re-run this effect when the user's loading status changes

  // First, handle the authentication loading state
  if (isUserLoading) {
    return <div className="flex items-center justify-center min-h-screen">Checking authentication...</div>;
  }

  // Handle the case where the user is NOT logged in (this is our manual protection)
  if (!user) {
    if (typeof window !== 'undefined') {
        window.location.href = '/api/auth/login';
    }
    return <div className="flex items-center justify-center min-h-screen">Redirecting to login...</div>;
  }
  
  if (userError) {
    return <div className="flex items-center justify-center min-h-screen text-red-500">Error: {userError.message}</div>;
  }

  // Now, handle the data loading state
  if (loadingData) {
    return <div className="flex items-center justify-center min-h-screen">Loading Dashboard Data...</div>;
  }

  if (dataError) {
    return <div className="flex items-center justify-center min-h-screen text-red-500">Error: {dataError}</div>;
  }

  // If we get here, the user is logged in and data is loaded
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FastBreak Player Insights</h1>
            <p className="text-sm text-gray-500">Welcome, {user?.name}!</p>
          </div>
          <a href="/api/auth/logout" className="text-sm font-medium text-red-600 hover:text-red-800">
            Logout
          </a>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ShootingEfficiencyChart players={stats} />
          </div>
          <div className="lg:col-span-1">
            <PlayerLeaderboard players={stats} />
          </div>
        </div>
      </main>
    </div>
  );
}