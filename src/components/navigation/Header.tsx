"use client";

import { APP_NAME } from "@/lib/constants";
import { authService } from "@/services/auth.service";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

interface NavbarProps {
  isAuthenticated: boolean;
}

export default function Header({ isAuthenticated }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Toggle Sidebar
  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        closeSidebar();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSidebar();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const logout = async () => {
    try {
      setApiError(null);
      await authService.logout();
      window.location.assign("/");
    } catch (err: any) {
      setApiError(err?.response?.data?.message ?? "Logout failed.");
    }
  };

  const navLinks = [
    { name: "Home", href: "/", access: "public" },
    { name: "Dashboard", href: "/dashboard", access: "private" },
    { name: "Users", href: "/dashboard/users", access: "private" },
    { name: "Memberships", href: "/dashboard/memberships", access: "private" },
    { name: "Login", href: "/login", access: "guest" },
  ];

  const filteredLinks = navLinks.filter((link) => {
    if (link.access === "public") return true;
    if (link.access === "private") return isAuthenticated;
    if (link.access === "guest") return !isAuthenticated;
  });
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 h-16 flex items-center justify-between px-6 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800/50">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 -ml-2 rounded-lg text-neutral-400 hover:text-lime-400 hover:bg-lime-400/10 transition-all active:scale-90"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
          <Link href="/">
            <span className="text-sm font-black uppercase text-white">{APP_NAME}</span>
          </Link>
        </div>
      </header>

      {/* --- SIDEBAR OVERLAY (BACKDROP) --- */}
      <div
        className={`fixed inset-0 z-40 bg-neutral-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* --- COLLAPSIBLE SIDEBAR --- */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-neutral-900 border-r border-neutral-800/80 transform transition-transform duration-300 ease-out shadow-2xl ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Sidebar Header */}
          <div className="flex items-center justify-end mb-10">
            <button onClick={closeSidebar} className="text-neutral-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {/* Navigation Links */}
          <nav className="flex-1 space-y-2">
            {filteredLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeSidebar}
                  className={`group flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-200 active:scale-[0.98] ${
                    isActive
                      ? "bg-lime-400 text-neutral-950 shadow-[0_0_20px_rgba(163,230,53,0.15)]"
                      : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                  }`}
                >
                  {link.name}
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isActive ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              );
            })}
          </nav>

          {isAuthenticated ? (
            <button
              onClick={logout}
              className="text-xs font-bold uppercase tracking-widest bg-slate-600 rounded-md py-3 text-white hover:text-slate-300 transition-colors cursor-pointer"
            >
              Logout
            </button>
          ) : null}
          {apiError && (
            <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-[10px] uppercase font-bold text-red-400 animate-pulse">
              System Error: {apiError}
            </div>
          )}
        </div>
      </aside>

      {/* Spacer for fixed header */}
      <div className="h-16" />
    </>
  );
}
