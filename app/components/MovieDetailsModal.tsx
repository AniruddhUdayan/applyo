'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, Star, Calendar, Clock, Globe, Award, ArrowLeft } from 'lucide-react';
import { MovieDetails } from '../utils/types';
import { getMovieDetails } from '../utils/api';

interface MovieDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  imdbId: string;
}

export default function MovieDetailsModal({ isOpen, onClose, imdbId }: MovieDetailsModalProps) {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && imdbId) {
      setLoading(true);
      setError(null);
      
      getMovieDetails(imdbId)
        .then(setMovie)
        .catch(() => setError('Failed to load movie details'))
        .finally(() => setLoading(false));
    }
  }, [isOpen, imdbId]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200 font-medium border border-gray-200 text-xs sm:text-sm"
            >
              <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="font-semibold">Back to Search</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              title="Close"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 text-center">Movie Details</h2>
        </div>

        <div className="p-3 sm:p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}

          {error && (
            <div className="text-center py-8 sm:py-12">
              <p className="text-red-700 text-base sm:text-lg font-semibold">{error}</p>
            </div>
          )}

          {movie && movie.Response !== 'False' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-1 flex justify-center lg:justify-start">
                {movie.Poster && movie.Poster !== 'N/A' ? (
                  <Image
                    src={movie.Poster}
                    alt={movie.Title}
                    width={250}
                    height={375}
                    className="w-full max-w-[250px] sm:max-w-[300px] rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="w-full max-w-[250px] sm:max-w-[300px] aspect-[2/3] bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500 text-sm">No poster available</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 text-center lg:text-left">{movie.Title}</h1>
                  <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-gray-700 mb-3 sm:mb-4 justify-center lg:justify-start">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="font-medium">{movie.Year}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="font-medium">{movie.Runtime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="font-medium">{movie.Language}</span>
                    </div>
                    {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                        <span className="font-medium">{movie.imdbRating}/10</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4 justify-center lg:justify-start">
                    {movie.Genre.split(', ').map((genre, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-900 text-xs font-semibold rounded-full"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 text-center lg:text-left">Plot</h3>
                  <p className="text-gray-800 leading-relaxed font-medium text-sm sm:text-base text-center lg:text-left">{movie.Plot}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="text-center sm:text-left">
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Director</h4>
                    <p className="text-gray-800 font-medium text-sm sm:text-base">{movie.Director}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Actors</h4>
                    <p className="text-gray-800 font-medium text-sm sm:text-base">{movie.Actors}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Released</h4>
                    <p className="text-gray-800 font-medium text-sm sm:text-base">{movie.Released}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Rated</h4>
                    <p className="text-gray-800 font-medium text-sm sm:text-base">{movie.Rated}</p>
                  </div>
                </div>

                {movie.Awards && movie.Awards !== 'N/A' && (
                  <div className="text-center lg:text-left">
                    <div className="flex items-center gap-2 mb-2 justify-center lg:justify-start">
                      <Award className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-600" />
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Awards</h4>
                    </div>
                    <p className="text-gray-800 font-medium text-sm sm:text-base">{movie.Awards}</p>
                  </div>
                )}

                {movie.Ratings && movie.Ratings.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base text-center lg:text-left">Ratings</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                      {movie.Ratings.map((rating, index) => (
                        <div key={index} className="bg-white border border-gray-200 p-2 sm:p-3 rounded-lg shadow-sm text-center">
                          <div className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">{rating.Source}</div>
                          <div className="text-sm sm:text-lg font-bold text-gray-900">{rating.Value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}