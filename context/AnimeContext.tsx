'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Anime, AnimeListResponse } from '@/types/anime';
import { animeAPI } from '@/lib/api';

interface AnimeContextType {
  animeList: Anime[];
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  hasNextPage: boolean;
  selectedGenre: number | null;
  searchQuery: string;
  totalSearchResults: number; // Total count of search results
  fetchAnimeList: (page?: number) => Promise<void>;
  searchAnime: (query: string) => Promise<void>;
  filterByGenre: (genreId: number | null) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
}

const AnimeContext = createContext<AnimeContextType | undefined>(undefined);

export const AnimeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [allSearchResults, setAllSearchResults] = useState<Anime[]>([]); // Store all search results
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchAnimeList = useCallback(async (page: number = 1) => {
    // If searching, use paginated search results
    if (searchQuery) {
      const itemsPerPage = 25;
      const startIdx = (page - 1) * itemsPerPage;
      const endIdx = startIdx + itemsPerPage;
      const paginatedResults = allSearchResults.slice(startIdx, endIdx);
      
      setAnimeList(paginatedResults);
      setHasNextPage(endIdx < allSearchResults.length);
      setCurrentPage(page);
      return;
    }

    // Regular fetch for non-search
    setIsLoading(true);
    setError(null);
    setAllSearchResults([]); // Clear search results
    try {
      const data = await animeAPI.getAnimeList(page);
      setAnimeList(data.data);
      setHasNextPage(data.pagination.has_next_page);
      setCurrentPage(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch anime');
      setAnimeList([]);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, allSearchResults]);

  const searchAnime = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    setSearchQuery(query);
    setCurrentPage(1);
    try {
      const data = await animeAPI.searchAnime(query);
      // Store all search results
      setAllSearchResults(data.data);
      // Display first 25 results
      setAnimeList(data.data.slice(0, 25));
      // Check if there's a next page (more than 25 results)
      setHasNextPage(data.data.length > 25);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to search anime';
      setError(errorMessage);
      console.error('Search error:', errorMessage);
      setAnimeList([]);
      setAllSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filterByGenre = useCallback(async (genreId: number | null) => {
    setIsLoading(true);
    setError(null);
    setSearchQuery(''); // Clear search when filtering by genre
    try {
      if (genreId === null) {
        const data = await animeAPI.getAnimeList(1);
        setAnimeList(data.data);
        setHasNextPage(data.pagination.has_next_page);
        setSelectedGenre(null);
      } else {
        const data = await animeAPI.getAnimeByGenre(genreId, 1);
        setAnimeList(data.data);
        setHasNextPage(data.pagination.has_next_page);
        setSelectedGenre(genreId);
      }
      setCurrentPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to filter anime');
      setAnimeList([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: AnimeContextType = {
    animeList,
    isLoading,
    error,
    currentPage,
    hasNextPage,
    selectedGenre,
    searchQuery,
    totalSearchResults: allSearchResults.length,
    fetchAnimeList,
    searchAnime,
    filterByGenre,
    setSearchQuery,
    setCurrentPage,
  };

  return (
    <AnimeContext.Provider value={value}>{children}</AnimeContext.Provider>
  );
};

export const useAnime = () => {
  const context = useContext(AnimeContext);
  if (context === undefined) {
    throw new Error('useAnime must be used within AnimeProvider');
  }
  return context;
};
