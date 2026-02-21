'use client';

import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-[#181A26] to-[#2C2F3F] text-white py-8 mt-12 border-t-4 border-[#FED230]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-[#FED230] mb-3">Anime Catalog</h3>
            <p className="text-gray-300 text-sm">
              Discover and explore your favorite anime from around the world. Get ratings, reviews, and detailed information about thousands of anime titles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-[#FED230] mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-gray-300 hover:text-[#FED230] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/top" className="text-gray-300 hover:text-[#FED230] transition">
                  Top Anime
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#FED230] transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#FED230] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Developer Info */}
          <div>
            <h3 className="text-xl font-bold text-[#FED230] mb-3">Developer</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">
                <span className="font-semibold">Name:</span> M. Gibran Fajar
              </p>
              <p className="text-gray-300">
                <span className="font-semibold">ID:</span> 247006111181
              </p>
              <p className="text-gray-300 mt-3">
                Created with ❤️ using Next.js & React
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} Anime Catalog. All rights reserved. | Powered by Jikan API
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#FED230] transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#FED230] transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
