"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Lock, Mail, User as UserIcon } from "lucide-react";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  
  const { login, register, isAuthenticated } = useAuthStore();
  
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      router.push(redirect);
    }
  }, [isAuthenticated, router, redirect]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      login(loginEmail);
      router.push(redirect);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (regEmail && regPassword) {
      register(regEmail);
      router.push(redirect);
    }
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-black uppercase tracking-widest text-gray-900">My Account</h1>
        <div className="h-1 w-20 bg-[#bc0404] mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Login Section */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <h2 className="text-xl font-black uppercase tracking-wider text-gray-800">Login</h2>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                Username or email address *
              </label>
              <input 
                type="email" 
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:border-[#bc0404] focus:ring-1 focus:ring-[#bc0404] outline-none transition-all"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Lock className="w-3.5 h-3.5" />
                Password *
              </label>
              <div className="relative">
                <input 
                  type={showLoginPassword ? "text" : "password"}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:border-[#bc0404] focus:ring-1 focus:ring-[#bc0404] outline-none transition-all"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#bc0404] focus:ring-[#bc0404]" />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#bc0404] font-bold hover:underline">Lost password?</a>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#bc0404] text-white py-4 rounded-lg font-black uppercase text-sm tracking-widest hover:bg-[#a00303] transition-all transform active:scale-[0.98] shadow-md shadow-red-100"
            >
              Log In
            </button>
          </form>
        </div>

        {/* Vertical Divider for Desktop */}
        <div className="hidden md:block absolute left-1/2 top-[300px] bottom-24 w-px bg-gray-100 -translate-x-1/2" />

        {/* Register Section */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <h2 className="text-xl font-black uppercase tracking-wider text-gray-800">Register</h2>
          </div>
          
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                Email address *
              </label>
              <input 
                type="email" 
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:border-[#bc0404] focus:ring-1 focus:ring-[#bc0404] outline-none transition-all"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Lock className="w-3.5 h-3.5" />
                Password *
              </label>
              <div className="relative">
                <input 
                  type={showRegPassword ? "text" : "password"}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:border-[#bc0404] focus:ring-1 focus:ring-[#bc0404] outline-none transition-all"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowRegPassword(!showRegPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showRegPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs text-gray-500 leading-relaxed italic">
              Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <span className="text-[#bc0404] hover:underline cursor-pointer">privacy policy</span>.
            </div>

            <button 
              type="submit"
              className="w-full bg-[#113484] text-white py-4 rounded-lg font-black uppercase text-sm tracking-widest hover:bg-[#0d2a6a] transition-all transform active:scale-[0.98] shadow-md shadow-blue-100"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col">
      <Header />
      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#bc0404]"></div>
        </div>
      }>
        <LoginContent />
      </Suspense>
      <Footer />
    </div>
  );
}
