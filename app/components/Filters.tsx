'use client';

import { Filter } from 'lucide-react';

interface FiltersProps {
  type: string;
  year: string;
  onTypeChange: (type: string) => void;
  onYearChange: (year: string) => void;
}

export default function Filters({ type, year, onTypeChange, onYearChange }: FiltersProps) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => currentYear - i);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap gap-6 items-center justify-center">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-blue-600" />
          <span className="text-lg font-semibold text-gray-800">Filters:</span>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-800 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => onTypeChange(e.target.value)}
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-3 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-gray-900 text-base font-medium min-w-[140px] transition-all duration-200"
            >
              <option value="">All Types</option>
              <option value="movie">Movies</option>
              <option value="series">TV Series</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-800 mb-1">Year</label>
            <select
              value={year}
              onChange={(e) => onYearChange(e.target.value)}
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-3 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-gray-900 text-base font-medium min-w-[140px] transition-all duration-200"
            >
              <option value="">All Years</option>
              {years.map((y) => (
                <option key={y} value={y.toString()}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}