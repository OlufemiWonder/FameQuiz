import React from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {motion} from "framer-motion";
import {Trophy, ArrowLeft, RefreshCw, Star, Target, Zap} from "lucide-react";
import Button from "../atoms/Button";
import Card from "../atoms/Card";

const ResultPage = () => {
  const {state} = useLocation();
  const navigate = useNavigate();

  // Fallback defaults if state is missing
  const {
    score = 0,
    totalQuestions = 0,
    subjectName = "Quiz",
    xpEarned = 0,
    dashboardPath = "/dashboard",
  } = state || {};

  const percentage = Math.round((score / totalQuestions) * 100);

  const getPerformanceMessage = () => {
    if (percentage >= 80) return "Excellent! You're a true Scholar.";
    if (percentage >= 60) return "Great job! Keep pushing for the top.";
    if (percentage >= 40) return "Good effort! Practice makes perfect.";
    return "Keep studying! You'll get better next time.";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
      <motion.div
        initial={{opacity: 0, scale: 0.95}}
        animate={{opacity: 1, scale: 1}}
        className="max-w-4xl w-full"
      >
        <div className="text-center space-y-8 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/5 rounded-full border border-brand-primary/10 text-brand-primary font-bold text-[10px] uppercase tracking-[0.2em]">
            Performance Summary — {subjectName}
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tighter text-slate-900 leading-tight">
            Awesome Results! <br />
            <span className="bg-gradient-to-r from-brand-primary to-blue-600 bg-clip-text text-transparent">
              +{xpEarned} XP
            </span> Earned
          </h1>

          <p className="text-lg sm:text-xl text-slate-500 font-medium max-w-lg mx-auto leading-relaxed">
            {getPerformanceMessage()}
          </p>
        </div>

        {/* Focused Stats Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <Card className="p-6 border-slate-200/60 bg-white flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 border border-blue-100/50">
              <Target size={22} />
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900 leading-none mb-1">{percentage}%</div>
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Accuracy</div>
            </div>
          </Card>

          <Card className="p-6 border-slate-200/60 bg-white flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 border border-emerald-100/50">
              <Star size={22} />
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900 leading-none mb-1">{score}/{totalQuestions}</div>
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Correct Answers</div>
            </div>
          </Card>

          <Card className="p-6 border-slate-200/60 bg-white flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 border border-amber-100/50">
              <Zap size={22} />
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900 leading-none mb-1">+{xpEarned}</div>
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">XP Gained Today</div>
            </div>
          </Card>

          <Card className="p-6 border-brand-primary/20 bg-brand-primary text-white flex flex-col items-center justify-center text-center space-y-4 shadow-lg shadow-brand-primary/20">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Trophy size={22} />
            </div>
            <div>
              <div className="text-xl font-black leading-none mb-1">Level Up</div>
              <div className="text-[9px] font-black text-white/60 uppercase tracking-widest">Unlock Skills</div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button
            onClick={() => navigate(dashboardPath)}
            className="w-full sm:w-auto px-12 py-5 rounded-2xl shadow-xl shadow-brand-primary/30"
          >
            Go to Dashboard
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate(-1)}
            iconLeft={RefreshCw}
            className="w-full sm:w-auto px-12 py-5 rounded-2xl bg-white border-slate-200 hover:bg-slate-50"
          >
            Try Again
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultPage;
