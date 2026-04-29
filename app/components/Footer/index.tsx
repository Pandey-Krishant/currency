import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Trust badges */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <svg className="w-8 h-8 text-[#113484]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"/></svg>
            <span className="text-sm font-semibold text-gray-800">100% Genuine</span>
            <span className="text-xs text-gray-500">Lifetime Guarantee</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <svg className="w-8 h-8 text-[#113484]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"/></svg>
            <span className="text-sm font-semibold text-gray-800">Free Shipping</span>
            <span className="text-xs text-gray-500">On eligible orders</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <svg className="w-8 h-8 text-[#113484]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/></svg>
            <span className="text-sm font-semibold text-gray-800">24/7 Support</span>
            <span className="text-xs text-gray-500">Call us anytime</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <svg className="w-8 h-8 text-[#113484]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"/></svg>
            <span className="text-sm font-semibold text-gray-800">Secure Payment</span>
            <span className="text-xs text-gray-500">100% secure checkout</span>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">About Coinbazzar</h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            India&apos;s Best Numismatic App. We deal in Coins, Notes, Stamps, Books, Medals, and more. Everything available at the lowest price with a lifetime guarantee.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/shop" className="hover:text-[#bc0404] transition-colors">Shop</Link></li>
            <li><Link href="/categories" className="hover:text-[#bc0404] transition-colors">Categories</Link></li>
            <li><Link href="/sell" className="hover:text-[#bc0404] transition-colors">Sell</Link></li>
            <li><Link href="/support" className="hover:text-[#bc0404] transition-colors">Support</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">Customer Service</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/my-account" className="hover:text-[#bc0404] transition-colors">My Account</Link></li>
            <li><Link href="/wishlist" className="hover:text-[#bc0404] transition-colors">Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-[#bc0404] transition-colors">Cart</Link></li>
            <li><Link href="/contact" className="hover:text-[#bc0404] transition-colors">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#bc0404]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>
              officecoinbazzar@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#bc0404]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/></svg>
              +91 92586 33969
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#113484] text-white text-xs py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Coinbazzar. All rights reserved.</span>
          <span>India&apos;s Best Numismatic App</span>
        </div>
      </div>
    </footer>
  );
}

