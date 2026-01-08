"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      {/* Top Banner */}
      <div className="bg-orange-600 text-white py-2 text-center text-sm">
        <p>Free Standard Shipping | Widest Online Collection | Call for Bulk Enquiry: (+1) 555-123-4567</p>
      </div>

      {/* Main Navbar */}
      <nav className="bg-brown-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Row */}
          <div className="flex justify-between items-center h-16 border-b border-brown-800">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/logo.svg"
                alt="Lumaro Global Logo"
                width={120}
                height={90}
                className="h-12 w-auto"
              />
            </Link>
            
            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-10 pr-4 rounded-full bg-brown-800 text-white placeholder-brown-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <svg className="absolute left-3 top-2.5 w-5 h-5 text-brown-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <Link href="/gift-finder" className="hidden lg:flex items-center space-x-1 hover:text-yellow-400 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Gift Finder</span>
              </Link>
              <Link href="/products" className="hidden lg:flex items-center space-x-1 hover:text-yellow-400 transition-colors">
                <span>Products</span>
              </Link>
              <Link href="/faq" className="hidden lg:flex items-center space-x-1 hover:text-yellow-400 transition-colors">
                <span>FAQ</span>
              </Link>
              <Link href="/signin" className="hidden md:flex items-center space-x-1 hover:text-yellow-400 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Sign In</span>
              </Link>
              <button className="relative p-2 hover:text-yellow-400 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
              </button>
              <button className="md:hidden text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom Navigation Row */}
          <div className="hidden lg:flex items-center justify-center space-x-8 h-14">
            <Link href="/" className="hover:text-yellow-400 transition-colors font-medium">Home</Link>
            <div className="relative group">
              <button className="hover:text-yellow-400 transition-colors font-medium flex items-center">
                Products
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <Link href="#categories" className="hover:text-yellow-400 transition-colors font-medium">Categories</Link>
            <Link href="#brands" className="hover:text-yellow-400 transition-colors font-medium">Brands</Link>
            <Link href="/collections" className="hover:text-yellow-400 transition-colors font-medium">Collections</Link>
            <Link href="/blog" className="hover:text-yellow-400 transition-colors font-medium">Blog</Link>
            <Link href="#contact" className="bg-orange-600 hover:bg-orange-700 px-6 py-2 rounded-full transition-colors font-semibold">
              Enquire Now
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
