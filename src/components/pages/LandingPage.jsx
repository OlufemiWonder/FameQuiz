import {motion} from "framer-motion";
import {ArrowRight} from "lucide-react";
import {Link} from "react-router-dom";
import Header from "../organisms/website/header";
import Features from "../organisms/website/Features";
import Footer from "../organisms/website/footer";
import Hero from "../organisms/website/hero";
import AboutPage from "../organisms/website/About";

export default function LandingPage() {
  return (
    <div className="bg-brand-surface text-slate-900 min-h-screen font-sans selection:bg-brand-primary/30 antialiased">
      <Header />
      <Hero />
      <Features />
      <AboutPage />
      <Footer />
    </div>
  );
}
