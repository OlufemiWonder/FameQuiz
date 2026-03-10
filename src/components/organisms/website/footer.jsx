import {Trophy} from "lucide-react";
import {Link} from "react-router-dom";
import BrandLogo from "../../atoms/Logo";
export default function Footer() {
  return (
    <footer className="bg-white/30 border-t border-black/5 pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 justify-between items-center gap-10 mb-16">
          <div className="space-y-6">
            <BrandLogo />
            <p className="text-brand-muted text-sm leading-relaxed">
              The leading platform for high-quality exam preparation in Nigeria.{" "}
              <br />
              Built for students, by educators.
            </p>
          </div>

          <div className="flex items-center md:justify-end gap-8 text-sm font-semibold text-brand-muted">
            <a
              href="#"
              className="hover:text-white transition-colors duration-300"
            >
              Support
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-300"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-slate-900 transition-colors duration-300"
            >
              Terms
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-black/5 text-center">
          <p className="text-[10px] uppercase font-bold tracking-widest text-brand-muted/30">
            © 2026 FameQuiz. Built for future scholars.
          </p>
        </div>
      </div>
    </footer>
  );
}
