'use client';

import React from 'react';
import { useAnime } from '@/context/AnimeContext';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalPages?: number;
}

export const Pagination: React.FC<PaginationProps> = ({ onPageChange, totalPages = 100 }) => {
  const { currentPage, hasNextPage, searchQuery, totalSearchResults } = useAnime();
  
  // Calculate actual total pages based on search or default
  const actualTotalPages = searchQuery 
    ? Math.ceil(totalSearchResults / 25) 
    : totalPages;
  
  const isFirstPage = currentPage === 1;
  const isLastPage = searchQuery 
    ? currentPage >= actualTotalPages 
    : (currentPage === actualTotalPages || !hasNextPage);

  const handleFirst = () => {
    if (!isFirstPage) {
      onPageChange(1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (!isLastPage && currentPage < actualTotalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleLast = () => {
    if (!isLastPage) {
      onPageChange(actualTotalPages);
    }
  };

  const handleGoToPage = (page: number) => {
    if (page >= 1 && page <= actualTotalPages) {
      onPageChange(page);
    }
  };

  // Generate page numbers to display (max 5 pages)
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const windowSize = 5;
    
    // Calculate start and end pages to keep current page in center
    let startPage = Math.max(1, currentPage - Math.floor(windowSize / 2));
    let endPage = Math.min(actualTotalPages, startPage + windowSize - 1);

    // Adjust if we're near the end
    if (endPage - startPage < windowSize - 1) {
      startPage = Math.max(1, endPage - windowSize + 1);
    }

    // Add first page if not already visible
    if (startPage > 1) {
      pages.push(1);
      if (startPage > 2) {
        pages.push('...');
      }
    }

    // Add middle pages
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    // Add last page if not already visible
    if (endPage < actualTotalPages) {
      if (endPage < actualTotalPages - 1) {
        pages.push('...');
      }
      pages.push(actualTotalPages);
    }

    return pages;
  };

  const navButtonClass = "px-3 py-2 rounded-lg transition font-semibold text-sm sm:text-base";
  const enabledNavButtonClass = `${navButtonClass} bg-[#181A26] text-[#FED230] hover:bg-[#2C2F3F]`;
  const disabledNavButtonClass = `${navButtonClass} bg-gray-300 text-gray-500 cursor-not-allowed opacity-50`;

  return (
    <div className="flex justify-center items-center gap-1 sm:gap-2 py-6 sm:py-8 flex-wrap px-2">
      {/* First Button */}
      <button
        onClick={handleFirst}
        disabled={isFirstPage}
        className={isFirstPage ? disabledNavButtonClass : enabledNavButtonClass}
        title="Go to first page"
      >
        <span className="hidden sm:inline">First</span>
        <span className="sm:hidden">«</span>
      </button>

      {/* Previous Button */}
      <button
        onClick={handlePrevious}
        disabled={isFirstPage}
        className={isFirstPage ? disabledNavButtonClass : enabledNavButtonClass}
        title="Previous page"
      >
        ← Prev
      </button>

      {/* Page Numbers */}
      <div className="flex gap-1 flex-wrap justify-center">
        {getPageNumbers().map((page, idx) => (
          <React.Fragment key={idx}>
            {page === '...' ? (
              <span className="px-2 py-2 text-gray-500 text-sm sm:text-base">...</span>
            ) : (
              <button
                onClick={() => handleGoToPage(page as number)}
                className={`px-2 sm:px-3 py-2 rounded-lg transition font-semibold text-sm sm:text-base ${
                  currentPage === page
                    ? 'bg-[#181A26] text-[#FED230] border-2 border-[#FED230]'
                    : 'bg-gray-200 text-[#181A26] hover:bg-[#F5E6B3]'
                }`}
                title={`Go to page ${page}`}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={isLastPage}
        className={isLastPage ? disabledNavButtonClass : enabledNavButtonClass}
        title="Next page"
      >
        Next →
      </button>

      {/* Last Button */}
      <button
        onClick={handleLast}
        disabled={isLastPage}
        className={isLastPage ? disabledNavButtonClass : enabledNavButtonClass}
        title="Go to last page"
      >
        <span className="hidden sm:inline">Last</span>
        <span className="sm:hidden">»</span>
      </button>
    </div>
  );
};
