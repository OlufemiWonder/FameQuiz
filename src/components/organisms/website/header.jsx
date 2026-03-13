import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import BrandLogo from "../../atoms/Logo";
import {Menu} from "lucide-react";
import MobileMenu from "../header/MobileMenu";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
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
          <a
            href="#"
            className="hover:text-brand-primary transition-colors duration-300"
          >
            Home
          </a>
          <a
            href="#features"
            className="hover:text-brand-primary transition-colors duration-300"
          >
            Features
          </a>
          <a
            href="#about"
            className="hover:text-brand-primary transition-colors duration-300"
          >
            About
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/signup"
            className="px-5 py-2 bg-brand-primary text-white text-sm font-bold rounded-full hover:bg-brand-primary-light active:scale-95 transition-all duration-300 shadow-lg shadow-brand-primary/10"
          >
            Get Started
          </Link>
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        xp={0}
      />
    </nav>
  );
}
