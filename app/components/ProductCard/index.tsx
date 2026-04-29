"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCartStore } from "../../store/useCartStore";
import { useWishlistStore } from "../../store/useWishlistStore";
import { ShoppingCart, Heart } from "lucide-react";

export interface Product {
  id: number;
  title: string;
  image: string;
  hoverImage?: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  badge?: string;
  href: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  
  const isWishlisted = isInWishlist(product.href);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id.toString(),
      name: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      link: product.href,
    });
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getSlug = (url: string) => {
    return url.split('/').filter(Boolean).pop();
  };

  const internalHref = `/product/${getSlug(product.href)}`;

  return (
    <div
      className="group relative bg-white rounded-lg overflow-hidden border border-gray-100 hover-lift transition-all duration-300 flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {product.discount && (
          <span className="bg-[#bc0404] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            {product.discount}
          </span>
        )}
        {product.badge && (
          <span className="bg-[#113484] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}
      </div>

      {/* Wishlist */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleItem({
            id: product.href,
            name: product.title,
            price: product.price,
            image: product.image,
            link: product.href,
          });
        }}
        className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:bg-white transition-all transform hover:scale-110 active:scale-95"
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? "text-[#bc0404] fill-[#bc0404]" : "text-gray-400"}`} />
      </button>

      {/* Image */}
      <Link href={internalHref} className="block relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className={`w-full h-full object-cover transition-opacity duration-500 ${isHovered && product.hoverImage ? "opacity-0 scale-110" : "opacity-100 scale-100"}`}
          loading="lazy"
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt={`${product.title} - alternate view`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${isHovered ? "opacity-100 scale-110" : "opacity-0 scale-100"}`}
            loading="lazy"
          />
        )}
      </Link>

      {/* Content */}
      <div className="p-3 text-center flex flex-col flex-1">
        <Link href={internalHref} className="block">
          <h3 className="text-xs font-semibold text-gray-800 line-clamp-2 min-h-[2.5rem] hover:text-[#bc0404] transition-colors leading-relaxed">
            {product.title}
          </h3>
        </Link>

        <div className="mt-auto pt-2">
          <div className="flex items-center justify-center gap-2">
            {product.originalPrice && (
              <span className="text-[10px] text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-bold text-[#bc0404]">
              {formatPrice(product.price)}
            </span>
          </div>

          <button 
            onClick={handleAddToCart}
            className="mt-3 w-full bg-[#bc0404] text-white text-[10px] font-bold uppercase tracking-wider py-2.5 rounded shadow-sm hover:bg-[#a00303] transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
