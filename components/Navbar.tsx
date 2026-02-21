'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAnime } from '@/context/AnimeContext';

const GENRES = [
  { id: 1, name: 'Action' },
  { id: 2, name: 'Adventure' },
  { id: 4, name: 'Comedy' },
  { id: 8, name: 'Drama' },
  { id: 10, name: 'Fantasy' },
  { id: 14, name: 'Horror' },
  { id: 7, name: 'Mystery' },
  { id: 22, name: 'Romance' },
  { id: 24, name: 'Sci-Fi' },
  { id: 30, name: 'Sports' },
  { id: 37, name: 'Supernatural' },
  { id: 38, name: 'Thriller' },
];

export const Navbar: React.FC = () => {
  const { searchAnime, filterByGenre, searchQuery, selectedGenre, fetchAnimeList, isLoading } = useAnime();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [showGenreMenu, setShowGenreMenu] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Sync localSearch with searchQuery from context
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Auto-search dengan debounce (2 detik setelah user berhenti typing)
  useEffect(() => {
    // Clear timeout sebelumnya
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Jika input kosong, jangan search - tunggu user input minimal 2 karakter
    if (localSearch.trim().length === 0) {
      return;
    }

    // Minimum 2 karakter untuk search
    if (localSearch.trim().length < 2) {
      return;
    }

    // Set timeout baru dengan delay 1500ms
    debounceTimer.current = setTimeout(() => {
      if (localSearch.trim().length >= 2) {
        searchAnime(localSearch);
      }
    }, 1500); // Wait 1500ms after user stops typing

    // Cleanup
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [localSearch, searchAnime]);

  const handleClearSearch = () => {
    setLocalSearch('');
    // Clear search query in context
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    // Fetch default list
    fetchAnimeList(1);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      searchAnime(localSearch);
    } else {
      fetchAnimeList(1);
    }
  };

  const handleGenreSelect = (genreId: number | null) => {
    filterByGenre(genreId);
    setShowGenreMenu(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-4 border-[#FED230]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 md:gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 mr-0 md:mr-4">
            <div className="relative">
              <input
                type="text"
                placeholder="🔍 Search anime by title..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    handleClearSearch();
                  }
                }}
                disabled={isLoading}
                className="w-full px-4 py-3 pr-24 text-gray-800 placeholder-gray-500 border-2 border-[#FED230] rounded-lg bg-white transition-all duration-200 focus:outline-none focus:border-[#181A26] focus:ring-2 focus:ring-[#181A26] focus:ring-opacity-40 hover:border-[#FED230] disabled:opacity-60 disabled:cursor-wait"
              />
              {localSearch && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  disabled={isLoading}
                  title="Clear search (Esc)"
                  className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 font-bold text-lg transition-colors duration-200 disabled:opacity-50"
                >
                  ✕
                </button>
              )}
              <button
                type="submit"
                disabled={isLoading}
                title="Click to search or press Enter"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#181A26] hover:text-[#FED230] font-bold text-lg hover:scale-110 transition-transform duration-200 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-wait"
              >
                {isLoading ? '⏳' : '🔍'}
              </button>
            </div>
            {/* Search status indicator */}
            {localSearch.length > 0 && localSearch.length < 2 && (
              <p className="text-xs text-gray-500 font-medium mt-2">
                💡 Type at least 2 characters to search
              </p>
            )}
            {localSearch.length >= 2 && !searchQuery && (
              <p className="text-xs text-[#181A26] font-medium mt-2">
                ⏱️ Waiting for you to finish typing... (searches automatically)
              </p>
            )}
            {searchQuery && (
              <p className="text-xs text-[#181A26] font-medium mt-2">
                {isLoading ? (
                  <span>🔄 Searching for "{searchQuery}"...</span>
                ) : (
                  <span>✓ Results for "{searchQuery}"</span>
                )}
              </p>
            )}
          </form>

          {/* Genre Filter */}
          <div className="relative">
            <button
              onClick={() => setShowGenreMenu(!showGenreMenu)}
              title="Click to open genre filter"
              className="w-full md:w-auto px-4 py-3 bg-gradient-to-r from-[#181A26] to-[#2C2F3F] text-[#FED230] rounded-lg hover:from-[#2C2F3F] hover:to-[#3C3F4F] transition-all duration-200 whitespace-nowrap font-semibold text-base shadow-md hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#FED230] focus:ring-offset-2"
            >
              {selectedGenre ? '🎯 Filtering' : '📂 All Genres'} {showGenreMenu ? '▲' : '▼'}
            </button>

            {showGenreMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white border-2 border-[#FED230] rounded-lg shadow-2xl z-10 max-h-96 overflow-y-auto">
                <div className="p-2">
                  <button
                    onClick={() => handleGenreSelect(null)}
                    className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                      selectedGenre === null 
                        ? 'bg-[#181A26] text-[#FED230] shadow-md' 
                        : 'text-gray-800 hover:bg-[#F5E6B3] hover:text-[#181A26] active:bg-[#FED230]'
                    }`}
                  >
                    {selectedGenre === null && <span className="text-lg">✓</span>}
                    All Genres
                  </button>
                  <div className="border-t border-[#FED230] my-1"></div>
                  {GENRES.map((genre) => (
                    <button
                      key={genre.id}
                      onClick={() => handleGenreSelect(genre.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                        selectedGenre === genre.id 
                          ? 'bg-[#181A26] text-[#FED230] shadow-md font-semibold' 
                          : 'text-gray-700 hover:bg-[#F5E6B3] hover:text-[#181A26] active:bg-[#FED230]'
                      }`}
                    >
                      {selectedGenre === genre.id && <span className="text-lg">✓</span>}
                      <span>{genre.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
