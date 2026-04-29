"use client";

import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCartStore } from "../store/useCartStore";
import { useAuthStore } from "../store/useAuthStore";
import { ShieldCheck, Truck, CreditCard } from "lucide-react";

export default function CheckoutPage() {
  const { items, getTotalPrice } = useCartStore();
  const { user } = useAuthStore();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(price);
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-[#fcfcfc] flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#bc0404]"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-black uppercase tracking-widest text-gray-900">Checkout</h1>
          <div className="h-1 w-20 bg-[#bc0404] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Billing Details */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
              <h2 className="text-xl font-black uppercase tracking-wider text-gray-800 border-b border-gray-50 pb-4">
                Billing Details
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">First Name *</label>
                  <input type="text" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Last Name *</label>
                  <input type="text" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404]" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address *</label>
                <input type="email" value={user?.email || ""} className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none bg-gray-50 cursor-not-allowed" readOnly />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Street Address *</label>
                <input type="text" placeholder="House number and street name" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404] mb-3" required />
                <input type="text" placeholder="Apartment, suite, unit, etc. (optional)" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404]" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Town / City *</label>
                  <input type="text" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">State *</label>
                  <input type="text" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Postcode *</label>
                  <input type="text" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404]" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Phone *</label>
                <input type="tel" className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#bc0404]" required />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-2xl border-2 border-[#bc0404]/10 shadow-xl space-y-6 sticky top-24">
              <h2 className="text-xl font-black uppercase tracking-wider text-gray-800 border-b border-gray-50 pb-4">
                Your Order
              </h2>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded border border-gray-100 overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 line-clamp-1">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold">{formatPrice(getTotalPrice())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600 font-bold uppercase text-xs">Free Shipping</span>
                </div>
                <div className="flex justify-between text-lg pt-4 border-t border-gray-100">
                  <span className="font-black uppercase tracking-widest">Total</span>
                  <span className="font-black text-[#bc0404]">{formatPrice(getTotalPrice())}</span>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-gray-50 p-4 rounded-xl space-y-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-[#113484]" />
                  <span className="text-sm font-bold text-gray-700">Razorpay (Cards, UPI, Netbanking)</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Pay securely via Razorpay. You will be redirected to the payment gateway to complete your purchase.
                </p>
              </div>

              <button className="w-full bg-[#bc0404] text-white py-4 rounded-lg font-black uppercase text-sm tracking-widest hover:bg-[#a00303] transition-all transform active:scale-95 shadow-lg shadow-red-200">
                Place Order
              </button>

              <div className="flex flex-col items-center gap-2 pt-4 opacity-60">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter text-gray-500">
                  <ShieldCheck className="w-4 h-4" />
                  Secure Checkout Guaranteed
                </div>
                <img src="https://cdn.razorpay.com/static/assets/badget_trust.png" alt="Trust" className="h-6" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
