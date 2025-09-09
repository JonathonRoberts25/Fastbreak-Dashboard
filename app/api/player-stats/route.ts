// app/api/player-stats/route.ts
import { NextResponse } from 'next/server';
import { MOCK_HORNETS_ROSTER } from '@/data/mockPlayerData'; // Import the data

export async function GET() {
  // The API's only job is to return the imported mock data.
  // This is clean, organized, and easy to read.
  return NextResponse.json(MOCK_HORNETS_ROSTER);
}