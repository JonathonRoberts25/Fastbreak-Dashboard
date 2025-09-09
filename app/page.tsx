// app/page.tsx

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <h1 className="text-5xl font-extrabold mb-4">
        FastBreak Player Insights
      </h1>
      <p className="text-xl text-gray-300 mb-8">
        Get exclusive stats for the Charlotte Hornets.
      </p>
      <a
        href="/api/auth/login?returnTo=/dashboard" 
        className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-transform transform hover:scale-105"
      >
        Login to Access Dashboard
      </a>
    </main>
  );
}