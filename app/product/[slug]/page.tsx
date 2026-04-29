"use client";

import React, { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Star, ShieldCheck, Truck, RotateCcw, ShoppingCart, Heart, Share2, Plus, Minus } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { allProducts, getProductBySlug } from "../../data/allProducts";
import { useCartStore } from "../../store/useCartStore";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product?.image);
  const [activeTab, setActiveTab] = useState("description");

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return allProducts
      .filter((p) => p.category === product.category && p.name !== product.name)
      .slice(0, 6);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
        <p className="text-gray-600 mb-6">The product you are looking for does not exist or has been removed.</p>
        <Link href="/" className="bg-[#bc0404] text-white px-6 py-2 rounded-full font-bold">
          Go Back Home
        </Link>
      </div>
    );
  }

  const numericPrice = parseFloat(product.price.replace(/[₹,]/g, ""));
  const numericOriginalPrice = product.originalPrice ? parseFloat(product.originalPrice.replace(/[₹,]/g, "")) : undefined;

  const handleAddToCart = () => {
    addItem({
      id: product.link,
      name: product.name,
      price: numericPrice,
      originalPrice: numericOriginalPrice,
      image: product.image,
      link: product.link,
      quantity: quantity
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // In a real app, we would redirect to checkout here
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-gray-400 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#bc0404] transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/shop" className="hover:text-[#bc0404] transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="hover:text-[#bc0404] transition-colors">{product.category}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-800 font-bold line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Product Images */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm group">
              {product.discount && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-[#bc0404] text-white text-xs font-black px-3 py-1 rounded-full shadow-lg">
                    {product.discount}
                  </span>
                </div>
              )}
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute bottom-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
                <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {[product.image, product.hoverImage].filter(Boolean).map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${activeImage === img ? "border-[#bc0404] ring-2 ring-[#bc0404]/20" : "border-gray-100 hover:border-gray-300"}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-xs text-gray-500 font-medium">(0 reviews)</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                {product.name}
              </h1>
              <div className="h-1 w-16 bg-[#bc0404] rounded-full" />
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-black text-[#bc0404]">
                {product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through font-medium">
                  {product.originalPrice}
                </span>
              )}
              <span className="text-xs text-gray-500 font-bold uppercase bg-gray-100 px-2 py-0.5 rounded">
                Only
              </span>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2 py-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-bold text-green-600">In Stock - Ready to ship</span>
            </div>

            <div className="p-5 border border-gray-100 rounded-2xl bg-gray-50/50 space-y-6">
              <div className="flex flex-wrap items-center gap-6">
                {/* Quantity Selector */}
                <div className="flex items-center border border-gray-200 bg-white rounded-lg p-1 h-12 shadow-sm">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-full flex items-center justify-center hover:bg-gray-50 transition-colors rounded"
                  >
                    <Minus className="w-4 h-4 text-gray-600" />
                  </button>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-12 text-center font-bold text-gray-800 bg-transparent focus:outline-none"
                  />
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-full flex items-center justify-center hover:bg-gray-50 transition-colors rounded"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                <div className="flex-1 flex gap-3 min-w-[300px]">
                  <button 
                    onClick={handleAddToCart}
                    className="flex-1 bg-white border-2 border-[#bc0404] text-[#bc0404] px-6 py-3 rounded-lg font-black uppercase text-sm flex items-center justify-center gap-2 hover:bg-[#bc0404] hover:text-white transition-all transform active:scale-95 shadow-sm"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button 
                    onClick={handleBuyNow}
                    className="flex-1 bg-[#bc0404] text-white px-6 py-3 rounded-lg font-black uppercase text-sm flex items-center justify-center gap-2 hover:bg-[#a00303] transition-all transform active:scale-95 shadow-md"
                  >
                    Buy Now
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                <div className="flex flex-col items-center gap-2 text-center">
                  <ShieldCheck className="w-6 h-6 text-[#113484]" />
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter">Lifetime Guarantee</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <Truck className="w-6 h-6 text-[#113484]" />
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter">Free Shipping*</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <RotateCcw className="w-6 h-6 text-[#113484]" />
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter">Easy Returns</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <img src="https://cdn.razorpay.com/static/assets/badget_trust.png" alt="Razorpay Secure" className="h-6 object-contain" />
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter">Secure Payment</span>
                </div>
              </div>
            </div>

            {/* Short Info */}
            <div className="space-y-4 pt-4 text-sm text-gray-600">
              <p className="flex items-center gap-2">
                <span className="font-bold text-gray-900 min-w-[100px]">Categories:</span>
                <span className="text-[#bc0404] hover:underline cursor-pointer">{product.category}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-bold text-gray-900 min-w-[100px]">Shipping:</span>
                <span>Ships within 24-48 hours</span>
              </p>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100 bg-gray-50/50">
            <button 
              onClick={() => setActiveTab("description")}
              className={`px-8 py-4 text-sm font-black uppercase tracking-widest transition-all ${activeTab === "description" ? "bg-white text-[#bc0404] border-b-2 border-[#bc0404]" : "text-gray-500 hover:text-gray-700"}`}
            >
              Description
            </button>
            <button 
              onClick={() => setActiveTab("shipping")}
              className={`px-8 py-4 text-sm font-black uppercase tracking-widest transition-all ${activeTab === "shipping" ? "bg-white text-[#bc0404] border-b-2 border-[#bc0404]" : "text-gray-500 hover:text-gray-700"}`}
            >
              Additional Info
            </button>
            <button 
              onClick={() => setActiveTab("reviews")}
              className={`px-8 py-4 text-sm font-black uppercase tracking-widest transition-all ${activeTab === "reviews" ? "bg-white text-[#bc0404] border-b-2 border-[#bc0404]" : "text-gray-500 hover:text-gray-700"}`}
            >
              Reviews (0)
            </button>
          </div>
          <div className="p-8">
            {activeTab === "description" && (
              <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{product.name}</h3>
                <p className="mb-4">
                  Experience the pinnacle of numismatic excellence with this authentic {product.name}. 
                  Each piece in our collection is meticulously verified for authenticity and quality.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-2">Highlights</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>100% Genuine Item with Lifetime Guarantee</li>
                      <li>Highly collectible piece for serious investors</li>
                      <li>Rare edition with unique historical significance</li>
                      <li>Excellent condition as described</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-2">Authenticity</h4>
                    <p>
                      Coinbazzar is India's most trusted numismatic platform. We provide a lifetime guarantee on the authenticity 
                      of all items sold through our platform. Shop with complete peace of mind.
                    </p>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "shipping" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-gray-100 flex justify-between items-center">
                    <span className="font-bold text-gray-900">Weight</span>
                    <span className="text-gray-600">Standard</span>
                  </div>
                  <div className="p-4 rounded-xl border border-gray-100 flex justify-between items-center">
                    <span className="font-bold text-gray-900">Category</span>
                    <span className="text-gray-600">{product.category}</span>
                  </div>
                  <div className="p-4 rounded-xl border border-gray-100 flex justify-between items-center">
                    <span className="font-bold text-gray-900">Condition</span>
                    <span className="text-gray-600">UNC/AUNC</span>
                  </div>
                  <div className="p-4 rounded-xl border border-gray-100 flex justify-between items-center">
                    <span className="font-bold text-gray-900">Mint</span>
                    <span className="text-gray-600">Various</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="text-center py-12">
                <div className="inline-block p-4 rounded-full bg-gray-50 mb-4">
                  <Star className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No reviews yet</h3>
                <p className="text-gray-500 mt-2">Be the first to review "{product.name}"</p>
                <button className="mt-6 bg-gray-900 text-white px-8 py-2 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-black transition-colors">
                  Write a Review
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-xl font-black uppercase tracking-widest text-gray-900">Related Products</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {relatedProducts.map((p, idx) => {
              // Extract slug for related products if needed, but ProductCard handles it now
              return (
                <ProductCard 
                  key={idx}
                  product={{
                    id: idx,
                    title: p.name,
                    price: parseFloat(p.price.replace(/[₹,]/g, "")),
                    originalPrice: p.originalPrice ? parseFloat(p.originalPrice.replace(/[₹,]/g, "")) : undefined,
                    image: p.image,
                    hoverImage: p.hoverImage,
                    href: p.link,
                    discount: p.discount,
                    badge: p.badge
                  }}
                />
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
