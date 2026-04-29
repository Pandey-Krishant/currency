"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "../../store/useCartStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useWishlistStore } from "../../store/useWishlistStore";
import MobileMenu from "../MobileMenu";
import { Menu, Search, User as UserIcon, ShoppingBag } from "lucide-react";

const categories = [
  "Accessories", "AKAM", "Ancient Coins", "Antique Items", "Birthday Notes",
  "Books", "British India Coins", "Coin & Notes Sets", "Commemorative Coins",
  "Diamond", "Error Coins", "Error or Misprints Notes", "Fancy Number Notes",
  "Gold Coins and Bars", "Graded Coins", "Graded Notes", "Lots", "Medals",
  "Mughal Coins", "Mumbai Mint Coins", "Note Bundles", "British India Notes",
  "Portuguese India", "Republic India Notes", "Republic India Coins", "Rim",
  "Sealed Packed RBI Pouches", "Semi Fancy", "Star Note", "Signature Sets",
  "Stamps", "State Coins", "Sultanate Coins", "Tokens", "Unc Proof Set",
  "Uncategorized", "Vintage Photographs", "World Note", "World Coins",
  "925 Silver Jewellery"
];

interface HeaderProps {
  onSearch?: (query: string) => void;
  onCategorySelect?: (category: string) => void;
  selectedCategory?: string;
}

export default function Header({ onSearch, onCategorySelect, selectedCategory = "All" }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { getItemCount, openCart } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { items: wishlistItems } = useWishlistStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(searchQuery);
  };

  return (
    <header className="w-full sticky top-0 z-50 shadow-sm">
      {/* Top Bar */}
      <div className="bg-[#113484] text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="hidden md:flex items-center gap-6">
            <span className="opacity-90 font-medium">Everything Available at Lowest Price</span>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <SocialIcon href="https://facebook.com" label="Facebook">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </SocialIcon>
            <SocialIcon href="https://instagram.com" label="Instagram">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </SocialIcon>
            <SocialIcon href="mailto:officecoinbazzar@gmail.com" label="Email">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </SocialIcon>
            <SocialIcon href="tel:+919258633969" label="Phone">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            </SocialIcon>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-6">
          {/* Logo */}
          <Link href="/" className="shrink-0" onClick={() => onCategorySelect && onCategorySelect("All")}>
            <img
              src="https://coinbazzar.com/wp-content/uploads/2023/12/Coinbazzar-Logo.webp"
              alt="Coinbazzar.com"
              className="h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 items-center max-w-2xl">
            <form onSubmit={handleSearch} className="flex w-full border border-gray-300 rounded overflow-hidden focus-within:border-[#bc0404] transition-colors">
              <select 
                className="bg-gray-50 border-r border-gray-300 px-3 text-sm outline-none cursor-pointer"
                value={selectedCategory}
                onChange={(e) => onCategorySelect && onCategorySelect(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                type="search"
                placeholder="Search products, years, mints..."
                className="flex-1 px-4 py-2 text-sm outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="bg-[#bc0404] text-white px-5 py-2 hover:bg-[#a00303] transition-colors"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </button>
            </form>
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-4 mr-2">
              {isMounted && isAuthenticated ? (
                <div className="relative group">
                  <button className="flex flex-col items-center text-gray-700 hover:text-[#bc0404] transition-colors group">
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>
                    <span className="text-[10px] font-bold uppercase mt-1">Account</span>
                  </button>
                  <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <div className="bg-white shadow-xl border border-gray-100 rounded-lg py-2 min-w-[150px]">
                      <div className="px-4 py-2 border-b border-gray-50 mb-1">
                        <p className="text-[10px] text-gray-400 uppercase font-bold">Welcome</p>
                        <p className="text-xs font-bold text-gray-800 truncate">{user?.email}</p>
                      </div>
                      <Link href="/orders" className="block px-4 py-2 text-xs text-gray-600 hover:bg-gray-50 hover:text-[#bc0404] font-medium">My Orders</Link>
                      <Link href="/wishlist" className="block px-4 py-2 text-xs text-gray-600 hover:bg-gray-50 hover:text-[#bc0404] font-medium">Wishlist</Link>
                      <button 
                        onClick={() => logout()}
                        className="w-full text-left px-4 py-2 text-xs text-red-500 hover:bg-red-50 font-bold mt-1"
                      >
                        Log Out
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <Link href="/login" className="flex flex-col items-center text-gray-700 hover:text-[#bc0404] transition-colors group">
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>
                  <span className="text-[10px] font-bold uppercase mt-1">Login</span>
                </Link>
              )}
              <Link href="/wishlist" className="flex flex-col items-center text-gray-700 hover:text-[#bc0404] transition-colors group">
                <div className="relative">
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>
                  {isMounted && wishlistItems.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#113484] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {wishlistItems.length}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold uppercase mt-1">Wishlist</span>
              </Link>
              <button 
                onClick={openCart}
                className="flex flex-col items-center text-gray-700 hover:text-[#bc0404] transition-colors group relative cursor-pointer"
              >
                <div className="relative">
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/></svg>
                  {isMounted && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#bc0404] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {getItemCount()}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold uppercase mt-1">Cart</span>
              </button>
            </div>
            <div className="flex flex-col items-end">
              <Link href="/sell" className="bg-green-600 text-white text-xs font-bold px-4 py-1.5 rounded hover:bg-green-700 transition-colors shadow-sm mb-1 uppercase tracking-tighter">
                Start Selling
              </Link>
              <span className="text-[11px] text-gray-500 font-medium">Free Seller Account</span>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden ml-auto flex items-center gap-2">
             <button className="p-2 text-gray-700 hover:text-[#bc0404] transition-colors"><Search className="w-6 h-6" /></button>
             <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-gray-700 hover:text-[#bc0404] transition-colors"
             >
              <Menu className="w-6 h-6" />
             </button>
          </div>
        </div>
      </div>

      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        categories={categories}
        onCategorySelect={(cat) => onCategorySelect && onCategorySelect(cat)}
      />

      {/* Quick Links Nav */}
      <nav className="hidden lg:block bg-[#bc0404] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-1 overflow-x-auto text-[11px] font-bold uppercase tracking-wider">
            {[
              "Categories", "Shop", "Jewellery", "Birthday Note", "Diamond", "Bundles", "Books", "Commemorative Coin", "World Coin", "Error Note", "Error Coin", "British Coin", "British Note", "UNC Proof Set", "Fancy No Note", "RIM", "RBI Pouch"
            ].map((item) => (
              <li key={item}>
                <button 
                  onClick={() => onCategorySelect && onCategorySelect(item === "Categories" ? "All" : item)}
                  className="px-4 py-3 hover:bg-black/10 transition-colors whitespace-nowrap border-r border-white/10 last:border-0"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/30 transition-colors"
    >
      {children}
    </a>
  );
}

