'use client';

import React from 'react';
import Image from 'next/image';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-[#181A26] to-[#1F2232] text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 overflow-hidden rounded-lg bg-white">
              <Image
                src="/Logo/WhatsApp Image 2026-02-21 at 20.04.42.jpeg"
                alt="Anime Catalog Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#FED230]">Anime Catalog</h1>
              <p className="text-gray-300 text-sm">Discover your next favorite anime</p>
            </div>
          </div>
          <nav className="flex gap-6">
            <a
              href="/"
              className="hover:text-[#FED230] transition duration-200 font-medium"
            >
              Home
            </a>
            <a
              href="/top"
              className="hover:text-[#FED230] transition duration-200 font-medium"
            >
              Top Anime
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};
