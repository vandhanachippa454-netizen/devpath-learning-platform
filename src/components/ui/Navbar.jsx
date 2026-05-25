import React, { useState, useEffect } from "react";
import { Search, Bell, BookOpen, Menu, X, Cpu, User, LogOut, Settings } from "lucide-react";
import useStore from "../../store/useStore";

export default function Navbar() {
  const { navigate, currentPage, toggleAI, searchQuery, setSearchQuery } = useStore();
  const [scrolled,     setScrolled]     = useState(false);
  const [profileOpen,  setProfileOpen]  = useState(false);
  const [mobileMenu,   setMobileMenu]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-white/5 shadow-2xl" : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-4 h-16 flex items-center gap-4">

        {/* ── Logo ─────────────────────────────────────────── */}
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center shadow-lg group-hover:shadow-brand-500/50 transition-shadow">
            <Cpu size={18} className="text-white" />
          </div>
          <span className="font-bold text-lg hidden sm:block">
            <span className="gradient-text">Dev</span>
            <span className="text-white">Path</span>
          </span>
        </button>

        {/* ── Search bar ───────────────────────────────────── */}
        <div className="flex-1 max-w-xl relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses, topics, technologies..."
            className="search-input w-full pl-9 pr-4 py-2 rounded-xl text-sm text-slate-200 placeholder-slate-500"
          />
        </div>

        {/* ── Nav links (desktop) ──────────────────────────── */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { label: "Courses",      page: "home" },
            { label: "Practice",     page: "practice" },
            { label: "Projects",     page: "projects" },
            { label: "API Lab",      page: "apilab" },
            { label: "🏆 Certificates", page: "certificates" },
          ].map(({ label, page }) => (
            <button
              key={page}
              onClick={() => navigate(page)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                currentPage === page
                  ? "text-brand-400 bg-brand-500/10"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ── Right actions ────────────────────────────────── */}
        <div className="flex items-center gap-2 shrink-0">
          {/* AI button */}
          <button
            onClick={toggleAI}
            className="relative p-2 rounded-xl bg-gradient-brand text-white text-xs font-bold hover:shadow-lg hover:shadow-brand-500/40 transition-all hidden sm:flex items-center gap-1.5 px-3"
          >
            <span>🤖</span>
            <span>AI</span>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-green rounded-full animate-pulse-slow" />
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors text-slate-400 hover:text-white">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-accent-red rounded-full" />
          </button>

          {/* My Learning */}
          <button className="p-2 rounded-xl hover:bg-white/5 transition-colors text-slate-400 hover:text-white hidden sm:block">
            <BookOpen size={18} />
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen((v) => !v)}
              className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-bold hover:shadow-lg hover:shadow-brand-500/40 transition-all"
            >
              V
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-11 glass-strong rounded-xl p-1 min-w-44 shadow-2xl border border-white/10 animate-fade-up">
                {[
                  { icon: <User size={14} />, label: "Profile" },
                  { icon: <Settings size={14} />, label: "Settings" },
                  { icon: <LogOut size={14} />, label: "Sign Out" },
                ].map(({ icon, label }) => (
                  <button
                    key={label}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    onClick={() => setProfileOpen(false)}
                  >
                    <span className="text-slate-500">{icon}</span>
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenu((v) => !v)}
            className="p-2 rounded-xl hover:bg-white/5 transition-colors text-slate-400 hover:text-white md:hidden"
          >
            {mobileMenu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ──────────────────────────────────────── */}
      {mobileMenu && (
        <div className="md:hidden glass border-t border-white/5 px-4 py-3 flex flex-col gap-1">
          {["Courses", "Practice", "Projects", "API Lab", "AI Assistant"].map((label) => (
            <button
              key={label}
              className="text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
              onClick={() => { setMobileMenu(false); if (label === "API Lab") navigate("apilab"); }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
