import { NextRequest, NextResponse } from 'next/server';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: imdbId } = await params;

  if (!imdbId) {
    return NextResponse.json({ error: 'Movie ID is required' }, { status: 400 });
  }

  const apiKey = process.env.OMDB_API_KEY || '43ac0d3c';
  
  const urlParams = new URLSearchParams({
    apikey: apiKey,
    i: imdbId,
    plot: 'full',
  });

  try {
    const response = await fetch(`${OMDB_BASE_URL}?${urlParams}`);
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch movie details' }, { status: 500 });
  }
}