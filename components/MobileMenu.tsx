'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-300 hover:text-white p-2"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-dark-700 border-t border-dark-500 shadow-xl z-50">
          <nav className="flex flex-col p-4 gap-2">
            <Link
              href="/articles"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-dark-600 rounded-lg transition-colors"
            >
              Latest Articles
            </Link>
            <Link
              href="/categories"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-dark-600 rounded-lg transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/authors"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-dark-600 rounded-lg transition-colors"
            >
              Authors
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}