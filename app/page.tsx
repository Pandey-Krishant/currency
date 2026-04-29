"use client";

import { useState, useMemo } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ProductCard from "./components/ProductCard";
import { allProducts, getAllCategories, getProductsByCategoryCount } from "./data/allProducts";

function SectionTitle({ iconSrc, title, count }: { iconSrc?: string; title: string; count?: number }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {iconSrc ? (
        <img src={iconSrc} alt="" className="w-7 h-7 rounded-full object-cover border border-gray-200" />
      ) : (
        <span className="text-[#bc0404] text-xl">📦</span>
      )}
      <div className="flex-1 flex items-center gap-3">
        <h2 className="text-lg font-bold uppercase tracking-wide text-[#bc0404]">
          {title}
          {count !== undefined && (
            <span className="ml-2 text-sm font-normal text-gray-500 normal-case">
              ({count} items)
            </span>
          )}
        </h2>
        <div className="flex-1 h-0.5 bg-gray-200" />
      </div>
    </div>
  );
}

function ProductGrid({ products }: { products: any[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {products.map((product: any, index: number) => (
        <ProductCard
          key={`${product.name}-${index}`}
          product={{
            id: index,
            title: product.name,
            price: parseFloat(product.price.replace(/[\u20B9,]/g, "")),
            originalPrice: product.originalPrice
              ? parseFloat(product.originalPrice.replace(/[\u20B9,]/g, ""))
              : undefined,
            image: product.image,
            hoverImage: product.hoverImage,
            href: product.link,
            badge: product.discount,
          }}
        />
      ))}
    </div>
  );
}

const categoryImages: Record<string, string> = {
  "Accessories": "https://coinbazzar.com/wp-content/uploads/2023/12/WEBP.webp",
  "AKAM": "https://coinbazzar.com/wp-content/uploads/2023/12/AKAM-250x250.jpg?crop=1",
  "Ancient Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/20.webp",
  "Antique Items": "https://coinbazzar.com/wp-content/uploads/2023/12/antique-item.webp",
  "Birthday Notes": "https://coinbazzar.com/wp-content/uploads/2023/12/Birthday-Bundles.webp",
  "Books": "https://coinbazzar.com/wp-content/uploads/2023/12/Books.webp",
  "British India Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/British-India-Coins.webp",
  "British India Notes": "https://coinbazzar.com/wp-content/uploads/2023/12/British-india-notes.webp",
  "Coin & Notes Sets": "https://coinbazzar.com/wp-content/uploads/2023/12/Coins-and-Notes-Sets.webp",
  "Commemorative Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/Commemorative-coins.webp",
  "Diamond": "https://coinbazzar.com/wp-content/uploads/2025/11/111111-ezgif.com-png-to-webp-converter.webp",
  "Error Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/Error-Coins.webp",
  "Error or Misprints Notes": "https://coinbazzar.com/wp-content/uploads/2023/12/Error-Notes.webp",
  "Fancy Number Notes": "https://coinbazzar.com/wp-content/uploads/2023/12/Fancy-Number-note-250x250.webp?crop=1",
  "Gold Coins and Bars": "https://coinbazzar.com/wp-content/uploads/2023/12/Gold-Coins-and-Bars-250x250.webp?crop=1",
  "Graded Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/Graded-Coins-1-250x250.webp?crop=1",
  "Graded Notes": "https://coinbazzar.com/wp-content/uploads/2023/12/Graded-Notes-250x250.webp?crop=1",
  "Lots": "https://coinbazzar.com/wp-content/uploads/2023/12/lots-250x250.webp?crop=1",
  "Medals": "https://coinbazzar.com/wp-content/uploads/2023/12/Medals.webp",
  "Mughal Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/Mugal-coins.webp",
  "Mumbai Mint Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/Mumbai-Mint-Silver-and-Gold-Coins-250x250.webp?crop=1",
  "Note Bundles": "https://coinbazzar.com/wp-content/uploads/2023/12/Note-bundles.webp",
  "Portuguese India": "https://coinbazzar.com/wp-content/uploads/2023/12/portugal-250x250.webp?crop=1",
  "Republic India Notes": "https://coinbazzar.com/wp-content/uploads/2023/12/Republic-India-Notes.webp",
  "Republic India Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/Republic-India-Coins.webp",
  "Rim": "https://coinbazzar.com/wp-content/uploads/2023/12/rims-250x250.webp?crop=1",
  "Sealed Packed RBI Pouches": "https://coinbazzar.com/wp-content/uploads/2023/12/sealed-pack-coins-250x250.webp?crop=1",
  "Semi Fancy": "https://coinbazzar.com/wp-content/uploads/2023/12/Semi-Fancy.webp",
  "Signature Sets": "https://coinbazzar.com/wp-content/uploads/2023/12/Signature-Set.webp",
  "Stamps": "https://coinbazzar.com/wp-content/uploads/2023/12/Stamp.webp",
  "Star Note": "https://coinbazzar.com/wp-content/uploads/2025/11/BlueandGoldModernHappyDiwaliInstagramPost-ezgif.com-png-to-webp-converter.webp",
  "State Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/State-Coins.webp",
  "Sultanate Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/Sultanat-Coins.webp",
  "Tokens": "https://coinbazzar.com/wp-content/uploads/2023/12/TOKENS-250x250.jpg?crop=1",
  "Unc Proof Set": "https://coinbazzar.com/wp-content/uploads/2023/12/UNC-proof-coin.webp",
  "Vintage Photographs": "https://coinbazzar.com/wp-content/uploads/2023/12/village-photograph-250x250.webp?crop=1",
  "World Note": "https://coinbazzar.com/wp-content/uploads/2023/12/World-notes.webp",
  "World Coins": "https://coinbazzar.com/wp-content/uploads/2023/12/World-Coins.webp",
  "925 Silver Jewellery": "https://coinbazzar.com/wp-content/uploads/2026/04/21002-BR-250x250-1.avif",
};

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  const categories = getAllCategories();
  const categoryCounts = getProductsByCategoryCount();

  const filteredProducts = useMemo(() => {
    let result = allProducts;
    
    // Apply category filter
    if (selectedCategory !== "All") {
      // Normalize category names for matching (handle slight variations in quick links)
      const normalizedSelected = selectedCategory.toLowerCase().replace(/\s+/g, '');
      result = result.filter((p: any) => {
        const normalizedP = p.category.toLowerCase().replace(/\s+/g, '');
        return normalizedP.includes(normalizedSelected) || normalizedSelected.includes(normalizedP);
      });
    }
    
    // Apply search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((p: any) => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      );
    }
    
    return result;
  }, [selectedCategory, searchQuery]);

  const groupedProducts = useMemo(() => {
    if (selectedCategory !== "All" || searchQuery) {
      // When searching or filtering, show a flat results section or group by category if relevant
      // For now, let's group by category but only show categories that have results
      const grouped: Record<string, any[]> = {};
      filteredProducts.forEach((p: any) => {
        if (!grouped[p.category]) grouped[p.category] = [];
        grouped[p.category].push(p);
      });
      return grouped;
    }
    
    const grouped: Record<string, any[]> = {};
    allProducts.forEach((p: any) => {
      if (!grouped[p.category]) grouped[p.category] = [];
      grouped[p.category].push(p);
    });
    return grouped;
  }, [selectedCategory, searchQuery, filteredProducts]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        onSearch={setSearchQuery} 
        onCategorySelect={(cat) => {
          setSelectedCategory(cat);
          setSearchQuery(""); // Clear search when category changes
        }}
        selectedCategory={selectedCategory}
      />
      
      {selectedCategory === "All" && !searchQuery && (
        <HeroSection onCategorySelect={setSelectedCategory} selectedCategory={selectedCategory} />
      )}

      <main className="flex-1">
        {selectedCategory === "All" && !searchQuery && (
          <section className="max-w-7xl mx-auto px-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="/product-category/birthday-notes/" className="block rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
                <img src="https://coinbazzar.com/wp-content/uploads/2026/04/Juliana-Silva-1-3.png" alt="Birthday Notes" className="w-full h-auto object-cover" loading="lazy" />
              </a>
              <a href="/shop/world-note/brics-test-banknote-series/" className="block rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
                <img src="https://coinbazzar.com/wp-content/uploads/2026/04/Juliana-Silva-1-2.png" alt="BRICS Test Banknote" className="w-full h-auto object-cover" loading="lazy" />
              </a>
            </div>
          </section>
        )}

        <div className="max-w-7xl mx-auto px-4 py-4 pb-12">
          {searchQuery && (
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800">
                Search Results for "{searchQuery}"
                <span className="ml-2 text-sm font-normal text-gray-500">({filteredProducts.length} items found)</span>
              </h1>
              <button 
                onClick={() => setSearchQuery("")}
                className="text-sm text-[#bc0404] hover:underline mt-1"
              >
                Clear Search
              </button>
            </div>
          )}

          {Object.entries(groupedProducts).length > 0 ? (
            Object.entries(groupedProducts).map(([category, products]) => (
              <section key={category} className="py-6 border-b border-gray-100 last:border-0">
                <SectionTitle iconSrc={categoryImages[category]} title={category} count={products.length} />
                <ProductGrid products={products} />
                <div className="mt-4 text-center">
                  <button 
                    onClick={() => setSelectedCategory(category)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#bc0404] hover:underline"
                  >
                    View all {category} products \u2192
                  </button>
                </div>
              </section>
            ))
          ) : (
            <div className="py-20 text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h2 className="text-xl font-bold text-gray-700">No products found</h2>
              <p className="text-gray-500 mt-2">Try adjusting your search or category filters.</p>
              <button 
                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                className="mt-6 bg-[#bc0404] text-white px-6 py-2 rounded-full font-medium"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
