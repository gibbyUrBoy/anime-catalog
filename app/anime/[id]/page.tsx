'use client';

import React, { useEffect, useState } from 'react';
import { animeAPI } from '@/lib/api';
import { Anime } from '@/types/anime';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import Link from 'next/link';

interface AnimeDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function AnimeDetailPage({ params }: AnimeDetailPageProps) {
  const [anime, setAnime] = useState<Anime | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const unwrapParams = async () => {
      const resolvedParams = await params;
      setId(resolvedParams.id);
    };
    unwrapParams();
  }, [params]);

  useEffect(() => {
    if (!id) return;

    const fetchAnime = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await animeAPI.getAnimeById(parseInt(id));
        setAnime(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch anime details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnime();
  }, [id]);

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
        <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">
          ← Back to Home
        </Link>
      </div>
    );
  }

  if (!anime) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-gray-600">Anime not found</p>
        <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const imageUrl =
    anime.images.jpg?.large_image_url ||
    anime.images.webp?.large_image_url ||
    '/next.svg';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="text-purple-600 hover:text-purple-700 font-semibold mb-8 inline-block">
          ← Back to Home
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
            {/* Image Section */}
            <div className="md:col-span-1">
              <img
                src={imageUrl}
                alt={anime.title}
                className="w-full rounded-lg shadow-lg object-cover"
              />
              {/* Info Cards */}
              <div className="mt-6 space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm font-semibold">Score</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {anime.score || 'N/A'} ⭐
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm font-semibold">Episodes</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {anime.episodes || '?'}
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm font-semibold">Status</p>
                  <p className="text-lg font-bold text-green-600">
                    {anime.status || 'Unknown'}
                  </p>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="md:col-span-2 space-y-6">
              {/* Title */}
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {anime.title}
                </h1>
                {anime.title_english && (
                  <p className="text-xl text-gray-600">{anime.title_english}</p>
                )}
                {anime.title_japanese && (
                  <p className="text-lg text-gray-500">{anime.title_japanese}</p>
                )}
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Type</p>
                  <p className="text-lg font-bold text-[#181A26]">{anime.type || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Source</p>
                  <p className="text-lg font-bold text-[#181A26]">{anime.source || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Duration</p>
                  <p className="text-lg font-bold text-[#181A26]">{anime.duration || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Rating</p>
                  <p className="text-lg font-bold text-[#181A26]">{anime.rating || 'N/A'}</p>
                </div>
              </div>

              {/* Genres */}
              {anime.genres && anime.genres.length > 0 && (
                <div>
                  <p className="text-gray-700 font-semibold mb-2">Genres</p>
                  <div className="flex flex-wrap gap-2">
                    {anime.genres.map((genre) => (
                      <span
                        key={genre.mal_id}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Aired */}
              <div>
                <p className="text-gray-700 font-semibold mb-2">Aired</p>
                <p className="text-gray-600">
                  {anime.aired?.string || 'Unknown'}
                </p>
              </div>

              {/* Synopsis */}
              {anime.synopsis && (
                <div>
                  <p className="text-gray-700 font-semibold mb-2">Synopsis</p>
                  <p className="text-gray-600 leading-relaxed">
                    {anime.synopsis}
                  </p>
                </div>
              )}

              {/* Studios */}
              {anime.studios && anime.studios.length > 0 && (
                <div>
                  <p className="text-gray-700 font-semibold mb-2">Studios</p>
                  <div className="flex flex-wrap gap-2">
                    {anime.studios.map((studio) => (
                      <span
                        key={studio.mal_id}
                        className="bg-purple-100 text-purple-800 px-3 py-1 rounded text-sm"
                      >
                        {studio.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Producers */}
              {anime.producers && anime.producers.length > 0 && (
                <div>
                  <p className="text-gray-700 font-semibold mb-2">Producers</p>
                  <div className="flex flex-wrap gap-2">
                    {anime.producers.map((producer) => (
                      <span
                        key={producer.mal_id}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm"
                      >
                        {producer.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Statistics */}
              <div className="grid grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Popularity</p>
                  <p className="text-xl font-bold text-purple-600">
                    #{anime.popularity || 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Members</p>
                  <p className="text-lg font-bold">
                    {anime.members ? (anime.members / 1000000).toFixed(1) + 'M' : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Rank</p>
                  <p className="text-xl font-bold text-blue-600">
                    #{anime.rank || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trailer */}
          {anime.trailer?.embed_url && (
            <div className="p-8 bg-gray-50 border-t">
              <p className="text-gray-700 font-semibold mb-4">Official Trailer</p>
              <div className="aspect-video w-full">
                <iframe
                  width="100%"
                  height="100%"
                  src={anime.trailer.embed_url}
                  title={anime.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
