'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalResults: number;
  resultsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalResults, resultsPerPage, onPageChange }: PaginationProps) {
  const totalPages = Math.ceil(totalResults / resultsPerPage);
  
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-12 mb-8">
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-800 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex gap-2">
          {getVisiblePages().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === 'number' && onPageChange(page)}
              disabled={typeof page !== 'number'}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                page === currentPage
                  ? 'bg-blue-600 text-white shadow-lg scale-110'
                  : typeof page === 'number'
                  ? 'border-2 border-gray-300 bg-white text-gray-800 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700'
                  : 'cursor-default text-gray-500'
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-800 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="text-center mt-4 text-gray-700">
        <span className="text-sm font-medium">
          Page {currentPage} of {totalPages} • {totalResults} total results
        </span>
      </div>
    </div>
  );
}