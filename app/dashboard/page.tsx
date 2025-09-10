/**
 * This file defines the dashboard page. It also a client
 * component that handles user authentification. While user
 * authentification is successful, the file fetches player data.
 */

'use client';

import { useUser } from '@auth0/nextjs-auth0/client';
import { useEffect, useState } from 'react';
import { PlayerStats } from '@/types';

// Imports widget components
import PlayerLeaderboard from '@/components/PlayerLeaderboard';
import ShootingEfficiencyChart from '@/components/ShootingEfficiencyChart';

/**
 * The DashboardPage component is the primary interface for authenticated users.
 * It checks the user's authentication status using the `useUser` hook. It will 
 * Redirect unauthenticated users back to the login page. If authentification is 
 * successful, it fetches player statistics from mock data. This component also 
 * Manages loading and error states for authentication and data fetching. Then, it
 * displays the dashboard UI and its child components (charts and leaderboards).
 */
export default function DashboardPage() {
  // Uses useUser to check for authentication status
  const { user, error: userError, isLoading: isUserLoading } = useUser();
  
  // States for player data
  const [stats, setStats] = useState<PlayerStats[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    // Fetches data omly if the user has been loaded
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
  }, [isUserLoading, user]); // Re-runs useEffect when the user's loading status changes

  // Handles the authentication loading state
  if (isUserLoading) {
    return <div className="flex items-center justify-center min-h-screen">Checking authentication...</div>;
  }

  // Handles the case where the user is NOT logged in
  if (!user) {
    if (typeof window !== 'undefined') {
        window.location.href = '/api/auth/login';
    }
    return <div className="flex items-center justify-center min-h-screen">Redirecting to login...</div>;
  }
  
  if (userError) {
    return <div className="flex items-center justify-center min-h-screen text-red-500">Error: {userError.message}</div>;
  }

  // Handles the data loading state
  if (loadingData) {
    return <div className="flex items-center justify-center min-h-screen">Loading Dashboard Data...</div>;
  }

  if (dataError) {
    return <div className="flex items-center justify-center min-h-screen text-red-500">Error: {dataError}</div>;
  }

  // Verifies user is logged in and data is loaded
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FastBreak Player Insights</h1>
            <p className="text-sm text-gray-500">Welcome, {user?.name}!</p>
          </div>
          {/* 
            This comment disables the ESLint rule for this specific line.
            We must use a standard <a> tag here for the Auth0 logout redirect to work correctly.
          */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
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