import { NextRequest, NextResponse } from 'next/server';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('s');
  const page = searchParams.get('page') || '1';
  const type = searchParams.get('type');
  const year = searchParams.get('y');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  const apiKey = process.env.OMDB_API_KEY || '43ac0d3c';
  
  const params = new URLSearchParams({
    apikey: apiKey,
    s: query,
    page,
  });

  if (type) {
    params.append('type', type);
  }

  if (year) {
    params.append('y', year);
  }

  try {
    const response = await fetch(`${OMDB_BASE_URL}?${params}`);
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch movies' }, { status: 500 });
  }
}