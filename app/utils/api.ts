import { SearchResponse, MovieDetails, SearchFilters } from './types';

export async function searchMovies(filters: SearchFilters): Promise<SearchResponse> {
  const params = new URLSearchParams({
    s: filters.query,
    page: filters.page.toString(),
  });

  if (filters.type) {
    params.append('type', filters.type);
  }

  if (filters.year) {
    params.append('y', filters.year);
  }

  const response = await fetch(`/api/movies?${params}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch movies');
  }

  return response.json();
}

export async function getMovieDetails(imdbId: string): Promise<MovieDetails> {
  const response = await fetch(`/api/movies/${imdbId}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch movie details');
  }

  return response.json();
}