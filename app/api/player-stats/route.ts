/**
 * This file sets up an API route handler for player statistics.
 * It imports a static mock data set from a separate file and returns 
 * it as a JSON response.
*/

import { NextResponse } from 'next/server';
import { MOCK_HORNETS_ROSTER } from '@/data/mockPlayerData'; // Import the data

export async function GET() {
  // Returns imported mock data
  return NextResponse.json(MOCK_HORNETS_ROSTER);
}