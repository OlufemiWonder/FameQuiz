import {useState} from "react";
import {Search, Trophy, Menu} from "lucide-react";
import {Link} from "react-router-dom";
import BrandLogo from "../../atoms/Logo";
import MobileMenu from "./MobileMenu";

export default function Appheader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const profile = {xp: 0}; // In a real app, this would come from a Context or Hook

  return (
    <header className="h-16 px-6 lg:px-10 flex items-center justify-between border-b border-black/5 bg-white/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-fame-sm bg-brand-surface border border-black/5 text-brand-muted hover:text-brand-primary transition-colors"
        >
          <Menu size={20} />
        </button>
        <BrandLogo />
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-muted">
        <Link
          to="/home"
          className="text-slate-900 border-b-2 border-brand-primary/20 pb-0.5"
        >
          Home
        </Link>
        <a href="#subjects" className="hover:text-slate-900 transition-colors">
          Practice
        </a>
        <a href="#" className="hover:text-slate-900 transition-colors">
          Leaderboard
        </a>
        <Link to="/about" className="hover:text-slate-900 transition-colors">
          About
        </Link>
      </div>

      <div className="flex-1 max-w-md mx-8 relative group hidden md:block">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
          size={16}
        />
        <input
          type="text"
          placeholder="Search subjects or topics..."
          className="w-full bg-white/50 border border-black/5 rounded-fame-md py-2.5 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-brand-primary/30 transition-all text-slate-900"
        />
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        <div className="bg-brand-primary/10 border border-brand-primary/20 px-3 sm:px-4 py-1.5 rounded-full flex items-center gap-2">
          <Trophy size={14} className="text-brand-primary" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900">
            {profile?.xp || 0} <span className="hidden xs:inline">XP</span>
          </span>
        </div>
        <div className="w-8 h-8 rounded-fame-sm bg-gradient-to-tr from-brand-primary to-brand-primary-light p-0.5 select-none hover:scale-105 transition-transform active:scale-95 cursor-pointer">
          <div className="w-full h-full bg-brand-card rounded-[7px] flex items-center justify-center overflow-hidden">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Chidi"
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        xp={profile?.xp || 0}
      />
    </header>
  );
}
