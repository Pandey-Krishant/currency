"use client";

import React, { useState, useEffect } from "react";

const banners = [
  {
    id: 1,
    src: "https://coinbazzar.com/wp-content/uploads/2026/04/banner-banner-1.png",
    alt: "Sale Banner",
    href: "/shop?orderby=popularity",
  },
  {
    id: 2,
    src: "https://coinbazzar.com/wp-content/uploads/2026/04/Juliana-Silva-1-3.png",
    alt: "Birthday Note Banner",
    href: "/product-category/birthday-notes/",
  },
  {
    id: 3,
    src: "https://coinbazzar.com/wp-content/uploads/2026/04/Juliana-Silva-1-2.png",
    alt: "BRICS Test Banknote",
    href: "/shop/world-note/brics-test-banknote-series-issued-by-russia-50-100-and-200-ultra-unique-and-rare-2/",
  },
];

const categoryItems = [
  { name: "All", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Coins-and-Notes-Sets.webp" },
  { name: "Accessories", img: "https://coinbazzar.com/wp-content/uploads/2023/12/WEBP.webp" },
  { name: "AKAM", img: "https://coinbazzar.com/wp-content/uploads/2023/12/AKAM-250x250.jpg?crop=1" },
  { name: "Ancient Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/20.webp" },
  { name: "Antique Items", img: "https://coinbazzar.com/wp-content/uploads/2023/12/antique-item.webp" },
  { name: "Birthday Notes", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Birthday-Bundles.webp" },
  { name: "Books", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Books.webp" },
  { name: "British India Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/British-India-Coins.webp" },
  { name: "Coin & Notes Sets", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Coins-and-Notes-Sets.webp" },
  { name: "Commemorative Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Commemorative-coins.webp" },
  { name: "Diamond", img: "https://coinbazzar.com/wp-content/uploads/2025/11/111111-ezgif.com-png-to-webp-converter.webp" },
  { name: "Error Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Error-Coins.webp" },
  { name: "Error or Misprints Notes", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Error-Notes.webp" },
  { name: "Fancy Number Notes", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Fancy-Number-note-250x250.webp?crop=1" },
  { name: "Gold Coins and Bars", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Gold-Coins-and-Bars-250x250.webp?crop=1" },
  { name: "Graded Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Graded-Coins-1-250x250.webp?crop=1" },
  { name: "Graded Notes", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Graded-Notes-250x250.webp?crop=1" },
  { name: "Lots", img: "https://coinbazzar.com/wp-content/uploads/2023/12/lots-250x250.webp?crop=1" },
  { name: "Medals", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Medals.webp" },
  { name: "Mughal Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Mugal-coins.webp" },
  { name: "Mumbai Mint Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Mumbai-Mint-Silver-and-Gold-Coins-250x250.webp?crop=1" },
  { name: "Note Bundles", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Note-bundles.webp" },
  { name: "British India Notes", img: "https://coinbazzar.com/wp-content/uploads/2023/12/British-india-notes.webp" },
  { name: "Portuguese India", img: "https://coinbazzar.com/wp-content/uploads/2023/12/portugal-250x250.webp?crop=1" },
  { name: "Republic India Notes", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Republic-India-Notes.webp" },
  { name: "Republic India Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Republic-India-Coins.webp" },
  { name: "Rim", img: "https://coinbazzar.com/wp-content/uploads/2023/12/rims-250x250.webp?crop=1" },
  { name: "Sealed Packed RBI Pouches", img: "https://coinbazzar.com/wp-content/uploads/2023/12/sealed-pack-coins-250x250.webp?crop=1" },
  { name: "Semi Fancy", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Semi-Fancy.webp" },
  { name: "Star Note", img: "https://coinbazzar.com/wp-content/uploads/2025/11/BlueandGoldModernHappyDiwaliInstagramPost-ezgif.com-png-to-webp-converter.webp" },
  { name: "Signature Sets", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Signature-Set.webp" },
  { name: "Stamps", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Stamp.webp" },
  { name: "State Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/State-Coins.webp" },
  { name: "Sultanate Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/Sultanat-Coins.webp" },
  { name: "Tokens", img: "https://coinbazzar.com/wp-content/uploads/2023/12/TOKENS-250x250.jpg?crop=1" },
  { name: "Unc Proof Set", img: "https://coinbazzar.com/wp-content/uploads/2023/12/UNC-proof-coin.webp" },
  { name: "Vintage Photographs", img: "https://coinbazzar.com/wp-content/uploads/2023/12/village-photograph-250x250.webp?crop=1" },
  { name: "World Note", img: "https://coinbazzar.com/wp-content/uploads/2023/12/World-notes.webp" },
  { name: "World Coins", img: "https://coinbazzar.com/wp-content/uploads/2023/12/World-Coins.webp" },
  { name: "925 Silver Jewellery", img: "https://coinbazzar.com/wp-content/uploads/2026/04/21002-BR-250x250-1.avif" },
];

interface HeroSectionProps {
  onCategorySelect?: (category: string) => void;
  selectedCategory?: string;
}

export default function HeroSection({ onCategorySelect, selectedCategory }: HeroSectionProps) {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-white">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <div className="relative group overflow-hidden rounded-xl shadow-lg aspect-[21/9] md:aspect-[21/6]">
          {banners.map((banner, idx) => (
            <img
              key={banner.id}
              src={banner.src}
              alt={banner.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${idx === currentBanner ? "opacity-100" : "opacity-0"}`}
              loading={idx === 0 ? "eager" : "lazy"}
            />
          ))}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBanner(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentBanner ? "bg-white w-6" : "bg-white/50"}`}
                aria-label={`Go to banner ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Category Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#bc0404] text-xl">🏷️</span>
          <h2 className="text-lg font-bold uppercase tracking-wide text-gray-800">Browse by Category</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3 md:gap-4">
          {categoryItems.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onCategorySelect?.(cat.name)}
              className={`group flex flex-col items-center text-center transition-all ${selectedCategory === cat.name ? "scale-105" : "hover:scale-105"}`}
            >
              <div className={`w-full aspect-square rounded-full overflow-hidden bg-gray-50 border-2 transition-all duration-300 ${selectedCategory === cat.name ? "border-[#bc0404] shadow-md shadow-[#bc0404]/20" : "border-transparent group-hover:border-gray-200"}`}>
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <span className={`mt-2 text-[10px] md:text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 line-clamp-2 px-1 ${selectedCategory === cat.name ? "text-[#bc0404]" : "text-gray-600 group-hover:text-[#bc0404]"}`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

