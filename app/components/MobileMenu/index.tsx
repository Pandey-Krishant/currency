"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, User, LogIn, ShoppingBag, Heart, Home, Info, Phone } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "../../store/useAuthStore";
import { useWishlistStore } from "../../store/useWishlistStore";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  onCategorySelect: (category: string) => void;
}

export default function MobileMenu({ isOpen, onClose, categories, onCategorySelect }: MobileMenuProps) {
  const { isAuthenticated, user, logout } = useAuthStore();
  const { items: wishlistItems } = useWishlistStore();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleCategoryClick = (cat: string) => {
    onCategorySelect(cat);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[2000] backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-[85%] max-w-[320px] bg-white z-[2001] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-[#113484] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold opacity-70">Welcome</p>
                  <p className="text-sm font-bold truncate max-w-[150px]">
                    {isAuthenticated ? user?.email : "Guest User"}
                  </p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Auth Quick Links */}
              <div className="p-4 grid grid-cols-2 gap-3 border-b border-gray-100 bg-gray-50/50">
                {!isAuthenticated ? (
                  <>
                    <Link 
                      href="/login" 
                      onClick={onClose}
                      className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-gray-100 shadow-sm"
                    >
                      <LogIn className="w-5 h-5 text-[#bc0404]" />
                      <span className="text-[10px] font-bold uppercase">Login</span>
                    </Link>
                    <Link 
                      href="/login" 
                      onClick={onClose}
                      className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-gray-100 shadow-sm"
                    >
                      <User className="w-5 h-5 text-[#113484]" />
                      <span className="text-[10px] font-bold uppercase">Register</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link 
                      href="/account" 
                      onClick={onClose}
                      className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-gray-100 shadow-sm"
                    >
                      <User className="w-5 h-5 text-[#bc0404]" />
                      <span className="text-[10px] font-bold uppercase">Account</span>
                    </Link>
                    <button 
                      onClick={() => { logout(); onClose(); }}
                      className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-gray-100 shadow-sm"
                    >
                      <LogIn className="w-5 h-5 text-red-500 rotate-180" />
                      <span className="text-[10px] font-bold uppercase">Logout</span>
                    </button>
                  </>
                )}
              </div>

              {/* Main Nav */}
              <div className="py-2">
                <p className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400">Navigation</p>
                <Link href="/" onClick={onClose} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Home className="w-5 h-5 text-gray-400" />
                    <span className="text-sm font-bold text-gray-700">Home</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </Link>
                <Link href="/wishlist" onClick={onClose} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Heart className="w-5 h-5 text-gray-400" />
                      {wishlistItems.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#bc0404] rounded-full" />
                      )}
                    </div>
                    <span className="text-sm font-bold text-gray-700">Wishlist</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </Link>
              </div>

              {/* Categories */}
              <div className="py-2 border-t border-gray-100">
                <p className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400">Product Categories</p>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button 
                      key={cat}
                      onClick={() => handleCategoryClick(cat)}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                    >
                      <span className="text-sm font-medium text-gray-600">{cat}</span>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50">
              <div className="flex items-center justify-center gap-6 mb-4">
                <a href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#113484] shadow-sm"><Info className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#113484] shadow-sm"><Phone className="w-4 h-4" /></a>
              </div>
              <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-tight">
                © 2026 Coinbazzar India
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
