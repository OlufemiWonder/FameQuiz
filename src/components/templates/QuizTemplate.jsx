import React from "react";
import {Trophy, ArrowLeft, Clock, Menu} from "lucide-react";
import {useNavigate} from "react-router-dom";
import {motion} from "framer-motion";
import MobileMenu from "../organisms/header/MobileMenu";

const QuizTemplate = ({
  subjectName,
  currentQuestionNumber,
  totalQuestions,
  timeLeft,
  formatTime,
  progressValue,
  content,
  footerLeft,
  footerCenter,
  footerRight,
  userAvatar,
}) => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-brand-primary/20 flex flex-col antialiased">
      {/* Immersive Header */}
      <header className="h-20 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-6 sm:px-10 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="sm:hidden w-10 h-10 flex items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-brand-primary transition-all active:scale-95 shadow-sm"
          >
            <Menu size={20} />
          </button>
          <div 
            onClick={() => navigate("/home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center shadow-lg shadow-brand-primary/20 group-hover:scale-105 transition-transform">
              <Trophy className="text-white fill-white" size={18} />
            </div>
            <span className="text-xl font-black tracking-tighter hidden xs:block text-slate-900">
              FameQuiz
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50">
          <button
            onClick={() => navigate("/home")}
            className="px-4 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest hover:text-slate-900 transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={14} /> Dashboard
          </button>
          <div className="w-px h-4 bg-slate-200 mx-1" />
          <button className="px-4 py-2 text-[11px] font-bold text-brand-primary uppercase tracking-widest bg-white rounded-xl shadow-sm border border-slate-200">
            Practice Mode
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 bg-white border border-slate-200 px-4 py-2 rounded-2xl shadow-sm">
            <Clock className="text-brand-primary" size={16} />
            <span className={`text-sm font-black tabular-nums tracking-tight ${timeLeft < 300 ? "text-rose-500 animate-pulse" : "text-slate-700"}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-slate-200 border border-slate-200 overflow-hidden shadow-sm">
            <img
              src={userAvatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Chidi"}
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Immersive Area */}
      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full px-6 pt-12 pb-32">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/5 rounded-full border border-brand-primary/10 text-brand-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-4">
            Study Guide — {subjectName}
          </div>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">
            Question {currentQuestionNumber} <span className="text-slate-200 mx-2">/</span> {totalQuestions}
          </h2>
          
          {/* Minimalist Progress Bar */}
          <div className="w-full max-w-md h-1.5 bg-slate-200/50 rounded-full mt-6 overflow-hidden relative">
            <motion.div
              initial={{width: 0}}
              animate={{width: `${progressValue}%`}}
              transition={{duration: 0.8, ease: "circOut"}}
              className="h-full bg-brand-primary rounded-full relative z-10"
            />
            <div className="absolute inset-0 bg-brand-primary/5 blur-sm" />
          </div>
        </div>

        <div className="w-full relative z-10">
          {content}
        </div>

        {/* Floating Action Bar (Simulator) */}
        <div className="mt-16 pt-12 border-t border-slate-200/50 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4 order-2 sm:order-1 w-full sm:w-auto">
            {footerLeft}
            <div className="hidden sm:block w-px h-6 bg-slate-200" />
            {footerCenter}
          </div>
          <div className="order-1 sm:order-2 w-full sm:w-auto">
            {footerRight}
          </div>
        </div>
      </main>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        xp={0}
      />
    </div>
  );
};

export default QuizTemplate;
