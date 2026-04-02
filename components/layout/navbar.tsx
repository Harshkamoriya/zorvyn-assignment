"use client";
import React from "react";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

export default function Navbar() {
  const { userRole, toggleRole, theme, toggleTheme } = useAppContext();
  return (
    <nav className="w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-border/50 px-6 py-4 flex items-center justify-between shadow-sm transition-all duration-300">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white font-bold shadow-md">
          F
        </div>
        <h1 className="text-xl font-bold tracking-tight text-text">Finance <span className="text-text-secondary font-medium">Dashboard</span></h1>
      </div>

      <div className="flex items-center gap-6 text-sm">
        <Link href="/" className="text-text hover:text-primary transition-colors font-semibold">Dashboard</Link>
        <div className="h-4 w-px bg-border/50"></div>
        <Link href="/transactions" className="text-text-secondary hover:text-primary transition-colors font-medium">Transactions</Link>
        <Link href="/insights" className="text-text-secondary hover:text-primary transition-colors font-medium">Insights</Link>
        
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 mr-1 text-text-secondary hover:text-primary bg-bg border border-border/50 rounded-xl transition-all hover:scale-110 active:scale-95 shadow-sm"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.243 17.657l.707.707M7.05 7.05l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
          )}
        </button>

        {/* Role Switcher */}
        <button 
          onClick={toggleRole}
          className="flex items-center gap-2 bg-bg border border-border/50 px-3 py-1.5 rounded-full hover:border-primary transition-all group overflow-hidden relative shadow-inner"
        >
          <div className={`w-2 h-2 rounded-full ${userRole === 'Admin' ? 'bg-success shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-text-secondary'}`}></div>
          <span className="font-semibold text-xs tracking-wide uppercase">{userRole}</span>
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>

        <div className="w-9 h-9 rounded-full border-2 border-border/50 bg-bg overflow-hidden ml-2 flex-shrink-0 cursor-pointer hover:border-primary transition-colors shadow-sm group">
          <div className="w-full h-full bg-gradient-to-tr from-primary/20 to-warning/20 flex items-center justify-center text-primary font-bold group-hover:scale-110 transition-transform">
            JD
          </div>
        </div>
      </div>
    </nav>
  );
}