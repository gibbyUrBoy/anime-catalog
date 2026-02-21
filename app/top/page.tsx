'use client';

import React, { useEffect, useState } from 'react';
import { animeAPI } from '@/lib/api';
import { Anime } from '@/types/anime';
import { Header } from '@/components/Header';
import { Navbar } from '@/components/Navbar';
import { AnimeCard } from '@/components/AnimeCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import Link from 'next/link';

export default function TopAnimePage() {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    const fetchTopAnime = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await animeAPI.getTopAnime(currentPage);
        setAnimeList(data.data);
        setHasNextPage(data.pagination.has_next_page);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch top anime');
        setAnimeList([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTopAnime();
  }, [currentPage]);

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (hasNextPage) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Top Anime</h1>
          <p className="text-gray-600">Discover the best-rated anime of all time</p>
        </div>

        {isLoading && <LoadingSpinner />}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && animeList.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No anime found</p>
          </div>
        )}

        {!isLoading && animeList.length > 0 && (
          <>
            <div className="mb-6">
              <p className="text-gray-700 font-semibold">
                Page <span className="text-purple-600">{currentPage}</span> - Showing <span className="text-purple-600">{animeList.length}</span> anime
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {animeList.map((anime) => (
                <AnimeCard key={anime.mal_id} anime={anime} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 py-8">
              <button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-[#181A26] text-[#FED230] rounded-lg hover:bg-[#2C2F3F] disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                ← Previous
              </button>

              <div className="flex items-center gap-2">
                <span className="text-gray-700 font-semibold">
                  Page <span className="text-[#181A26]">{currentPage}</span>
                </span>
              </div>

              <button
                onClick={handleNext}
                disabled={!hasNextPage}
                className="px-4 py-2 bg-[#181A26] text-[#FED230] rounded-lg hover:bg-[#2C2F3F] disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
