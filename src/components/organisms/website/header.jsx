import {useNavigate, Link} from "react-router-dom";
import BrandLogo from "../../atoms/Logo";
import {Link2Off} from "lucide-react";
import Features from "./Features";
import LandingPage from "../../pages/LandingPage";

export default function Header() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <BrandLogo />

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-muted">
          <a
            href="#"
            className="hover:text-orange transition-colors duration-300"
          >
            Home
          </a>
          <a
            href="#features"
            className="hover:text-orange transition-colors duration-300"
          >
            Features
          </a>
          <a
            href="#about"
            className="hover:text-orange transition-colors duration-300"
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
    </nav>
  );
}
