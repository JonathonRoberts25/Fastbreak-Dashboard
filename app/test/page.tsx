// app/test/page.tsx
'use client';
import { useUser } from '@auth0/nextjs-auth0/client';

export default function TestPage() {
  const { user, error, isLoading } = useUser();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading user: {error.message}</div>;

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>User Context Test Page</h1>
      {user ? (
        <div>
          <h2>✅ User is logged in!</h2>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <pre style={{ backgroundColor: '#eee', padding: '10px', marginTop: '10px' }}>
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      ) : (
        <div>
          <h2>❌ No user is logged in.</h2>
          <p>Please <a href="/api/auth/login">login</a> first, then come back to this page.</p>
        </div>
      )}
    </div>
  );
}