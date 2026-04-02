"use client";

import { useState } from "react";
import Link from "next/link";
import type { User } from "~/types";

export function Navbar({ user }: { user: User | null }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Blog
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Posts
            </Link>
            {user ? (
              <>
                <Link
                  href="/posts/new"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  New Post
                </Link>
                <Link
                  href="/profile"
                  className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  {user.name}
                </Link>
                <form method="post" action="/auth/logout">
                  <button
                    type="submit"
                    className="text-gray-600 hover:text-red-600 transition-colors text-sm cursor-pointer"
                  >
                    Log Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 text-gray-600 hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              Posts
            </Link>
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="block py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMenuOpen(false)}
                >
                  Profile
                </Link>
                <Link
                  href="/posts/new"
                  className="block py-2 text-blue-600 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  New Post
                </Link>
                <div className="py-2 text-sm text-gray-500">
                  Signed in as {user.name}
                </div>
                <form method="post" action="/auth/logout">
                  <button
                    type="submit"
                    className="block py-2 text-red-600 hover:text-red-700 cursor-pointer"
                  >
                    Log Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="block py-2 text-gray-600 hover:text-blue-600"
                  onClick={() => setMenuOpen(false)}
                >
                  Log In
                </Link>
                <Link
                  href="/auth/signup"
                  className="block py-2 text-blue-600 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
