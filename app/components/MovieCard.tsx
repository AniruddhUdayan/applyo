'use client';

import Image from 'next/image';
import { Movie } from '../utils/types';
import { Film, Tv, Play, Star } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const getTypeIcon = () => {
    switch (movie.Type) {
      case 'movie':
        return <Film className="w-4 h-4" />;
      case 'series':
        return <Tv className="w-4 h-4" />;
      default:
        return <Play className="w-4 h-4" />;
    }
  };

  const getTypeLabel = () => {
    switch (movie.Type) {
      case 'movie':
        return 'Movie';
      case 'series':
        return 'TV Series';
      default:
        return 'Episode';
    }
  };

  return (
    <div
      onClick={() => onClick(movie)}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group transform hover:scale-105 border border-gray-100"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <Image
            src={movie.Poster}
            alt={movie.Title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <Film className="w-16 h-16 text-gray-400" />
          </div>
        )}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
      </div>
      
      <div className="p-4 bg-gradient-to-t from-white to-gray-50">
        <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors duration-200 leading-tight">
          {movie.Title}
        </h3>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-900">
              {getTypeIcon()}
              <span className="text-xs font-bold uppercase tracking-wide">{getTypeLabel()}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">{movie.Year}</span>
            <div className="flex items-center gap-1 text-yellow-700">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-semibold">IMDb</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}