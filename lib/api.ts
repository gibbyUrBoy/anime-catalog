import axios from 'axios';
import { AnimeListResponse, AnimeDetailResponse, Anime } from '@/types/anime';

const API_BASE_URL = 'https://api.jikan.moe/v4';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const animeAPI = {
  // Get list of anime with pagination
  getAnimeList: async (page: number = 1, limit: number = 25) => {
    const response = await client.get<AnimeListResponse>('/anime', {
      params: {
        page,
        limit,
        order_by: 'score',
        sort: 'desc',
      },
    });
    return response.data;
  },

  // Search anime by query - fetches from multiple sources and filters locally
  searchAnime: async (query: string) => {
    try {
      let allResults: Anime[] = [];
      const searchTerm = query.toLowerCase().trim();

      // Strategy 1: Fetch top-rated anime (first 15 pages = 375 anime)
      const topRatedPromises = [];
      for (let i = 1; i <= 15; i++) {
        topRatedPromises.push(
          client.get<AnimeListResponse>('/anime', {
            params: {
              page: i,
              limit: 25,
              order_by: 'score',
              sort: 'desc',
            },
          }).then(response => response.data.data).catch(() => [])
        );
      }

      // Strategy 2: Fetch by members (most popular) - parallel
      const membersPromises = [];
      for (let i = 1; i <= 8; i++) {
        membersPromises.push(
          client.get<AnimeListResponse>('/anime', {
            params: {
              page: i,
              limit: 25,
              order_by: 'members',
              sort: 'desc',
            },
          }).then(response => response.data.data).catch(() => [])
        );
      }

      // Execute all requests in parallel
      const topRatedResults = await Promise.all(topRatedPromises);
      const membersResults = await Promise.all(membersPromises);
      
      // Combine and deduplicate by mal_id
      const allFetched = [...topRatedResults.flat(), ...membersResults.flat()];
      const seenIds = new Set<number>();
      
      for (const anime of allFetched) {
        if (anime && !seenIds.has(anime.mal_id)) {
          seenIds.add(anime.mal_id);
          allResults.push(anime);
        }
      }

      // Filter results locally to match search term in any title field
      const filteredData = allResults.filter((anime) => {
        if (!anime) return false;
        
        const title = (anime.title || '').toLowerCase();
        const titleEnglish = (anime.title_english || '').toLowerCase();
        const titleJapanese = (anime.title_japanese || '').toLowerCase();
        const synonyms = (anime.title_synonyms || []).map(s => s.toLowerCase());

        return (
          title.includes(searchTerm) ||
          titleEnglish.includes(searchTerm) ||
          titleJapanese.includes(searchTerm) ||
          synonyms.some(syn => syn.includes(searchTerm))
        );
      });

      // Sort by score (highest first)
      const sortedResults = filteredData.sort((a, b) => (b.score || 0) - (a.score || 0));

      return {
        data: sortedResults, // Return ALL results, pagination handled in context
        pagination: {
          last_visible_page: 1,
          has_next_page: false,
          current_page: 1,
          items: {
            count: sortedResults.length,
            total: sortedResults.length,
            per_page: 25,
          },
        },
      };
    } catch (error) {
      throw error;
    }
  },

  // Get anime by ID
  getAnimeById: async (id: number) => {
    const response = await client.get<AnimeDetailResponse>(`/anime/${id}`);
    return response.data.data;
  },

  // Get anime by genre
  getAnimeByGenre: async (genreId: number, page: number = 1) => {
    const response = await client.get<AnimeListResponse>('/anime', {
      params: {
        genres: genreId,
        page,
        limit: 25,
        order_by: 'score',
        sort: 'desc',
      },
    });
    return response.data;
  },

  // Get current season anime
  getSeasonalAnime: async (year: number, season: string) => {
    const response = await client.get<AnimeListResponse>(
      `/seasons/${year}/${season}`,
      {
        params: {
          limit: 25,
        },
      }
    );
    return response.data;
  },

  // Get top anime
  getTopAnime: async (page: number = 1) => {
    const response = await client.get<AnimeListResponse>('/top/anime', {
      params: {
        page,
        limit: 25,
      },
    });
    return response.data;
  },
};
