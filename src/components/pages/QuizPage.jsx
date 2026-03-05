import {useState, useEffect} from "react";
import {motion} from "framer-motion";
import {ArrowLeft, Clock, Flag, ArrowRight, TrendingUp} from "lucide-react";
import {Trophy} from "lucide-react";
import {useLocation, useNavigate} from "react-router-dom";
import {QuizSkeleton} from "../ui/Skeleton";

export default function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Subject passed from Dashboard via navigate('/quiz', { state: { subject } })
  const subject = location.state?.subject || {
    name: "General Practice",
    topics: "Mixed Topics",
    icon: "📚",
    color: "bg-orange-500",
  };

  if (isLoading) return <QuizSkeleton />;
  const options = [
    {id: "A", text: "12.0 Ω"},
    {id: "B", text: "16.0 Ω"},
    {id: "C", text: "36.0 Ω"},
    {id: "D", text: "48.0 Ω"},
  ];

  return (
    <div className="min-h-screen bg-brand-surface text-slate-900 font-sans selection:bg-brand-primary/30 flex flex-col antialiased">
      {/* Header */}
      <header className="h-16 bg-white/50 backdrop-blur-md border-b border-black/5 px-6 lg:px-10 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-fame-sm flex items-center justify-center shadow-lg shadow-brand-primary/10">
            <Trophy className="text-white fill-white" size={16} />
          </div>
          <span className="text-lg font-bold tracking-tight hidden sm:block">
            FameQuiz
          </span>
        </div>

        <nav className="flex items-center gap-8">
          <button
            onClick={() => navigate("/home")}
            className="text-[10px] font-bold text-brand-muted uppercase tracking-widest hover:text-slate-900 transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft size={14} /> Dashboard
          </button>
          <button className="text-[10px] font-bold text-brand-primary uppercase tracking-widest relative">
            Practice
            <div className="absolute -bottom-[22px] left-0 right-0 h-0.5 bg-brand-primary rounded-full" />
          </button>
          <button className="text-[10px] font-bold text-brand-muted uppercase tracking-widest hover:text-slate-900 transition-colors">
            Results
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
              ID: NG-882910
            </div>
          </div>
          <div className="w-8 h-8 rounded-fame-sm bg-slate-200 border border-black/5 overflow-hidden">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Chidi&backgroundColor=0a0a0a"
              alt="User"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 pt-12 pb-24">
        {/* Quiz Info */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest mb-2">
              JAMB Examination Preparation —{" "}
              <span className="text-brand-primary">{subject.name}</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Question 4 of 20
            </h1>
          </div>

          <div className="bg-brand-card border border-black/5 px-5 py-3 rounded-fame-lg flex items-center gap-3 shadow-sm">
            <Clock className="text-brand-primary" size={18} />
            <div className="text-xl font-bold tracking-wider tabular-nums">
              42:15
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-brand-card border border-black/5 rounded-full mb-12 overflow-hidden">
          <motion.div
            initial={{width: 0}}
            animate={{width: "20%"}}
            className="h-full bg-brand-primary"
          />
        </div>

        {/* Question Card */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          className="bg-brand-card border border-black/5 rounded-fame-xl p-10 md:p-12 mb-8 relative overflow-hidden shadow-sm"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-8">
            <TrendingUp size={12} /> {subject.topics}
          </div>
          <p className="text-xl md:text-2xl font-bold leading-relaxed text-slate-800">
            A piece of wire of resistance 4.0 Ω is drawn out to three times its
            original length. What is the new resistance of the wire, assuming
            its density remains constant?
          </p>
        </motion.div>

        {/* Answer Options */}
        <div className="grid grid-cols-1 gap-3 mb-16">
          {options.map((opt, i) => (
            <motion.button
              key={opt.id}
              initial={{opacity: 0, x: -10}}
              animate={{opacity: 1, x: 0}}
              transition={{delay: i * 0.05}}
              className={`flex items-center gap-5 p-6 bg-brand-card border rounded-fame-lg text-left transition-all duration-200 group ${
                opt.id === "A"
                  ? "border-brand-primary/50 bg-brand-primary/5 shadow-md"
                  : "border-black/5 hover:border-black/10 hover:bg-white/40 shadow-sm"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-fame-sm flex items-center justify-center text-xs font-bold transition-all ${
                  opt.id === "A"
                    ? "bg-brand-primary text-white"
                    : "bg-slate-200 text-brand-muted group-hover:text-slate-900"
                }`}
              >
                {opt.id}
              </div>
              <span
                className={`text-lg font-medium ${opt.id === "A" ? "text-slate-900" : "text-brand-muted group-hover:text-slate-900"}`}
              >
                {opt.text}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between border-t border-white/5 pt-8">
          <button className="flex items-center gap-2 text-brand-muted font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
            <ArrowLeft size={16} /> Previous
          </button>

          <button className="flex items-center gap-2 text-brand-muted font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
            <Flag size={16} /> Flag
          </button>

          <button className="px-8 py-3 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-95 transition-all flex items-center justify-center gap-2">
            Next Question <ArrowRight size={18} />
          </button>
        </div>

        {/* Shortcut bar */}
        <div className="flex items-center justify-center gap-8 mt-16 opacity-30">
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
            <kbd className="px-1.5 py-0.5 bg-white border border-black/10 rounded text-slate-900 shadow-sm">
              A-D
            </kbd>{" "}
            Select Option
          </div>
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
            <span className="w-1 h-1 bg-brand-primary rounded-full" />{" "}
            Auto-saved
          </div>
        </div>
      </main>
    </div>
  );
}
