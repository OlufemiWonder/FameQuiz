import React from "react";
import {motion, AnimatePresence} from "framer-motion";
import {X, Search, Home, BookOpen, Trophy, Info, LogOut} from "lucide-react";
import {Link} from "react-router-dom";

const MobileMenu = ({isOpen, onClose, xp}) => {
  const menuVariants = {
    closed: {x: "100%", transition: {type: "spring", stiffness: 300, damping: 30}},
    open: {x: 0, transition: {type: "spring", stiffness: 300, damping: 30}},
  };

  const overlayVariants = {
    closed: {opacity: 0},
    open: {opacity: 1},
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />

          {/* Menu Sidebar */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed top-0 right-0 bottom-0 w-[280px] bg-white shadow-2xl z-[70] flex flex-col"
          >
            <div className="h-16 px-6 flex items-center justify-between border-b border-black/5">
              <span className="text-sm font-bold uppercase tracking-widest text-brand-primary">
                Menu
              </span>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
              >
                <X size={20} className="text-brand-muted" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Profile Shortcut */}
              <div className="flex items-center gap-4 p-4 bg-brand-surface rounded-fame-lg border border-black/5">
                <div className="w-12 h-12 rounded-fame-sm bg-gradient-to-tr from-brand-primary to-brand-primary-light p-0.5">
                  <div className="w-full h-full bg-white rounded-[7px] overflow-hidden">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Chidi"
                      alt="Avatar"
                    />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Scholar</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Trophy size={12} className="text-brand-primary" />
                    <span className="text-[10px] font-bold text-brand-primary uppercase">
                      {xp} XP
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-2">
                <MobileLink to="/home" icon={<Home size={18} />} label="Home" onClick={onClose} />
                <MobileLink to="/home#subjects" icon={<BookOpen size={18} />} label="Practice" onClick={onClose} />
                <MobileLink to="#" icon={<Trophy size={18} />} label="Leaderboard" onClick={onClose} />
                <MobileLink to="/about" icon={<Info size={18} />} label="About" onClick={onClose} />
              </div>

              {/* Search Shortcut */}
              <div className="mt-auto pt-6 border-t border-black/5">
                <div className="relative group">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
                    size={16}
                  />
                  <input
                    type="text"
                    placeholder="Search topics..."
                    className="w-full bg-brand-surface border border-black/5 rounded-fame-md py-2.5 pl-10 pr-4 text-sm font-medium focus:outline-none focus:border-brand-primary/30 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-black/5">
              <button className="w-full py-3 flex items-center justify-center gap-2 text-red-500 font-bold text-xs uppercase tracking-widest hover:bg-red-50 rounded-fame-md transition-colors border border-transparent hover:border-red-100">
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const MobileLink = ({to, icon, label, onClick}) => (
  <Link
    to={to}
    onClick={onClick}
    className="flex items-center gap-4 py-3 px-4 rounded-fame-md hover:bg-brand-surface text-slate-600 hover:text-brand-primary transition-all font-medium text-sm"
  >
    <span className="text-brand-muted group-hover:text-brand-primary">{icon}</span>
    {label}
  </Link>
);

export default MobileMenu;
