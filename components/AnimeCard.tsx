'use client';

import React from 'react';
import { Anime } from '@/types/anime';
import Link from 'next/link';

interface AnimeCardProps {
  anime: Anime;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
  const imageUrl = anime.images.jpg?.large_image_url || anime.images.webp?.large_image_url || '/next.svg';
  const score = anime.score || 'N/A';
  const episodes = anime.episodes || '?';
  const status = anime.status || 'Unknown';

  return (
    <Link href={`/anime/${anime.mal_id}`}>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full hover:scale-105 transform transition-transform">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-200 h-64">
          <img
            src={imageUrl}
            alt={anime.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Score Badge */}
          <div className="absolute top-3 right-3 bg-[#FED230] text-[#181A26] font-bold px-3 py-1 rounded-full text-sm shadow-md">
            ⭐ {score}
          </div>
          {/* Status Badge */}
          <div className="absolute top-3 left-3 bg-[#181A26] text-[#FED230] px-3 py-1 rounded-full text-xs font-semibold">
            {status}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 line-clamp-2 mb-2">
            {anime.title}
          </h3>

          {/* Type and Episodes */}
          <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
            <span className="bg-[#F5E6B3] text-[#181A26] px-2 py-1 rounded font-semibold">
              {anime.type || 'N/A'}
            </span>
            <span className="text-[#181A26] font-semibold">
              {episodes} episodes
            </span>
          </div>

          {/* Genres */}
          {anime.genres && anime.genres.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {anime.genres.slice(0, 3).map((genre) => (
                <span
                  key={genre.mal_id}
                  className="inline-block bg-[#E8DCAB] text-[#181A26] text-xs px-2 py-1 rounded font-semibold"
                >
                  {genre.name}
                </span>
              ))}
              {anime.genres.length > 3 && (
                <span className="inline-block bg-[#E8DCAB] text-[#181A26] text-xs px-2 py-1 rounded font-semibold">
                  +{anime.genres.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Synopsis */}
          {anime.synopsis && (
            <p className="text-gray-700 text-sm line-clamp-2">
              {anime.synopsis}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};
