'use client';

import { useState, useEffect } from 'react';
import { Film } from 'lucide-react';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import MovieCard from './components/MovieCard';
import Pagination from './components/Pagination';
import MovieDetailsModal from './components/MovieDetailsModal';
import { searchMovies } from './utils/api';
import { Movie, SearchFilters } from './utils/types';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    type: '',
    year: '',
  });

  const handleSearch = async (page = 1) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setCurrentPage(page);

    const searchFilters: SearchFilters = {
      query: searchQuery,
      page,
      ...(filters.type && { type: filters.type as 'movie' | 'series' }),
      ...(filters.year && { year: filters.year }),
    };

    try {
      const response = await searchMovies(searchFilters);
      
      if (response.Response === 'True') {
        const uniqueMovies = (response.Search || []).filter((movie, index, self) => 
          index === self.findIndex(m => m.imdbID === movie.imdbID)
        );
        setMovies(uniqueMovies);
        setTotalResults(parseInt(response.totalResults));
      } else {
        setError(response.Error || 'No results found');
        setMovies([]);
        setTotalResults(0);
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    handleSearch(page);
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie.imdbID);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    if (searchQuery.trim()) {
      setCurrentPage(1);
      setTimeout(() => handleSearch(1), 100);
    }
  };

  useEffect(() => {
    if (searchQuery.trim()) {
      const timeoutId = setTimeout(() => {
        setCurrentPage(1);
        handleSearch(1);
      }, 300);
      return () => clearTimeout(timeoutId);
    }
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Film className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">MovieExplorer</h1>
          </div>
          <p className="text-gray-700 text-lg font-medium">Discover your next favorite movie or TV series</p>
        </header>

        <div className="max-w-7xl mx-auto">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={() => handleSearch(1)}
          />

          <Filters
            type={filters.type}
            year={filters.year}
            onTypeChange={(value) => handleFilterChange('type', value)}
            onYearChange={(value) => handleFilterChange('year', value)}
          />

          {loading && (
            <div className="flex items-center justify-center py-16">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
            </div>
          )}

          {error && (
            <div className="text-center py-16">
              <p className="text-red-700 text-lg font-semibold">{error}</p>
            </div>
          )}

          {!loading && !error && movies.length === 0 && searchQuery && (
            <div className="text-center py-16">
              <Film className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-700 text-lg font-medium">No movies found. Try a different search term.</p>
            </div>
          )}

          {!loading && !error && movies.length === 0 && !searchQuery && (
            <div className="text-center py-16">
              <Film className="w-20 h-20 text-gray-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Welcome to MovieExplorer</h2>
              <p className="text-gray-700 text-lg font-medium">Start by searching for your favorite movies or TV series</p>
            </div>
          )}

          {movies.length > 0 && (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  Found {totalResults} results
                </h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 mb-12">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    onClick={handleMovieClick}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalResults={totalResults}
                resultsPerPage={10}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>

      {selectedMovie && (
        <MovieDetailsModal
          isOpen={!!selectedMovie}
          onClose={() => setSelectedMovie(null)}
          imdbId={selectedMovie}
        />
      )}
    </div>
  );
}
