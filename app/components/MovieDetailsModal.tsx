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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200 font-medium border border-gray-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-semibold">Back to Search</span>
            </button>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 absolute left-1/2 transform -translate-x-1/2">Movie Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <p className="text-red-600 text-lg">{error}</p>
            </div>
          )}

          {movie && movie.Response !== 'False' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                {movie.Poster && movie.Poster !== 'N/A' ? (
                  <Image
                    src={movie.Poster}
                    alt={movie.Title}
                    width={300}
                    height={450}
                    className="w-full rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="aspect-[2/3] bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">No poster available</span>
                  </div>
                )}
              </div>

              <div className="md:col-span-2 space-y-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{movie.Title}</h1>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{movie.Year}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{movie.Runtime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Globe className="w-4 h-4" />
                      <span>{movie.Language}</span>
                    </div>
                    {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{movie.imdbRating}/10</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {movie.Genre.split(', ').map((genre, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Plot</h3>
                  <p className="text-gray-700 leading-relaxed">{movie.Plot}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Director</h4>
                    <p className="text-gray-700">{movie.Director}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Actors</h4>
                    <p className="text-gray-700">{movie.Actors}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Released</h4>
                    <p className="text-gray-700">{movie.Released}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Rated</h4>
                    <p className="text-gray-700">{movie.Rated}</p>
                  </div>
                </div>

                {movie.Awards && movie.Awards !== 'N/A' && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-yellow-600" />
                      <h4 className="font-semibold text-gray-900">Awards</h4>
                    </div>
                    <p className="text-gray-700">{movie.Awards}</p>
                  </div>
                )}

                {movie.Ratings && movie.Ratings.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Ratings</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {movie.Ratings.map((rating, index) => (
                        <div key={index} className="bg-gray-50 p-2 rounded">
                          <div className="text-xs text-gray-600">{rating.Source}</div>
                          <div className="font-medium">{rating.Value}</div>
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