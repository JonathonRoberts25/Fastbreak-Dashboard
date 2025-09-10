/**
 * This file Defines the homepage component for the application.
 * This page provides a welcome message and an interactive component
 *  for users to log in.
 */


/**
 * The HomePage component renders the main page.
 * It includes a link that directs users to the Auth0 universal login page, which
 * redirects users to the dashboard upon successful authentication. If a user is
 * already logged in, they will go straight to the dashboard.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <h1 className="text-5xl font-extrabold mb-4">
        FastBreak Player Insights
      </h1>
      <p className="text-xl text-gray-300 mb-8">
        Get stats for the Charlotte Hornets.
      </p>
      {/* 
        This comment disables the ESLint rule for this specific line.
        We must use a standard <a> tag here for the Auth0 login redirect to work correctly.
      */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/api/auth/login?returnTo=/dashboard"
        className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-transform transform hover:scale-105"
      >
        Login to Access Dashboard
      </a>
    </main>
  );
}