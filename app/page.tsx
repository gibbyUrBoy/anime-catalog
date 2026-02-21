'use client';

import React, { useEffect } from 'react';
import { useAnime } from '@/context/AnimeContext';
import { Header } from '@/components/Header';
import { Navbar } from '@/components/Navbar';
import { AnimeCard } from '@/components/AnimeCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { Pagination } from '@/components/Pagination';

export default function Home() {
  const { animeList, isLoading, error, fetchAnimeList, searchQuery, selectedGenre, currentPage, totalSearchResults } = useAnime();

  useEffect(() => {
    // Only fetch initial list on component mount, not on fetchAnimeList changes
    fetchAnimeList(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePageChange = (page: number) => {
    // Always call fetchAnimeList which handles both search and regular pagination
    fetchAnimeList(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Search Results Header */}
        {searchQuery && (
          <div className="mb-6 p-4 bg-[#F5E6B3] border-2 border-[#FED230] rounded-lg">
            <p className="text-lg font-semibold text-[#181A26]">
              Search Results for: <span className="text-[#181A26]">"{searchQuery}"</span>
            </p>
            <p className="text-sm text-[#181A26] mt-1">
              {isLoading ? 'Searching...' : `Found ${totalSearchResults} ${totalSearchResults === 1 ? 'anime' : 'anime'} - Page ${currentPage} of ${Math.ceil(totalSearchResults / 25)}`}
            </p>
          </div>
        )}

        {isLoading && <LoadingSpinner />}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && animeList.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No anime found. Try a different search.</p>
          </div>
        )}

        {!isLoading && animeList.length > 0 && (
          <>
            <div className="mb-6">
              <p className="text-gray-700 font-semibold text-lg">
                {searchQuery ? (
                  <>
                    📌 Displaying <span className="text-[#181A26]">{animeList.length}</span> of <span className="text-[#181A26]">{totalSearchResults}</span> {totalSearchResults === 1 ? 'result' : 'results'} for <span className="text-[#181A26]">"{searchQuery}"</span>
                  </>
                ) : selectedGenre ? (
                  <>
                    📌 Displaying <span className="text-[#181A26]">{animeList.length}</span> {animeList.length === 1 ? 'anime' : 'anime'} in selected genre
                  </>
                ) : (
                  <>
                    📌 Showing <span className="text-[#181A26]">{animeList.length}</span> {animeList.length === 1 ? 'anime' : 'anime'}
                  </>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {animeList.map((anime) => (
                <AnimeCard key={anime.mal_id} anime={anime} />
              ))}
            </div>

            <Pagination onPageChange={handlePageChange} />
          </>
        )}
      </div>
    </main>
  );
}
