import {motion} from "framer-motion";
import {useLocation, useNavigate, Link} from "react-router-dom";
import {
  Trophy,
  ArrowLeft,
  Play,
  BookOpen,
  Clock,
  Target,
  ChevronRight,
  Calculator,
  Languages,
  Atom,
  TestTube2,
  PenTool,
} from "lucide-react";

const iconMap = {
  Calculator: Calculator,
  Languages: Languages,
  Atom: Atom,
  TestTube2: TestTube2,
  PenTool: PenTool,
};

const containerVariants = {
  hidden: {opacity: 0},
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const itemVariants = {
  hidden: {opacity: 0, y: 20},
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function SubjectOverview() {
  const location = useLocation();
  const navigate = useNavigate();
  const subject = location.state?.subject;
  const userClassLevel = location.state?.userClassLevel;

  if (!subject) {
    return (
      <div className="min-h-screen bg-brand-surface flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Subject Not Found
          </h1>
          <Link
            to="/home"
            className="text-brand-primary hover:underline font-bold"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const startQuiz = () => {
    navigate("/quiz", {state: {subject, userClassLevel}});
  };

  return (
    <div className="min-h-screen bg-brand-surface text-slate-900 font-sans selection:bg-brand-primary/30 antialiased">
      {/* Header */}
      <header className="h-16 px-6 lg:px-10 flex items-center justify-between border-b border-black/5 bg-white/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Link
            to="/home"
            className="p-2 hover:bg-black/5 rounded-full transition-all text-brand-muted hover:text-slate-900"
          >
            <ArrowLeft size={18} />
          </Link>
          <div className="flex items-center gap-3 ml-2">
            <div className="w-8 h-8 bg-brand-primary rounded-fame-sm flex items-center justify-center shadow-lg shadow-brand-primary/10">
              <Trophy className="text-white fill-white" size={16} />
            </div>
            {/* <span className="text-lg font-bold tracking-tight">FameQuiz</span> */}
          </div>
        </div>
      </header>

      <main className="p-6 lg:p-10 max-w-5xl mx-auto pt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-6 mb-8">
                <div
                  className={`w-20 h-20 ${subject.color.replace("bg-", "bg-")}/10 border border-black/5 rounded-fame-xl flex items-center justify-center text-brand-primary`}
                >
                  {(() => {
                    const Icon = iconMap[subject.icon] || Trophy;
                    return <Icon size={32} />;
                  })()}
                </div>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight mb-2">
                    {subject.name}
                  </h1>
                  <p className="text-brand-muted font-medium">
                    Unified Tertiary Matriculation Examination (UTME)
                    Preparation
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  {
                    label: "Progress",
                    val: `${subject.progress}%`,
                    icon: <Target size={14} />,
                  },
                  {
                    label: "Time Spent",
                    val: "4h 12m",
                    icon: <Clock size={14} />,
                  },
                  {
                    label: "Modules",
                    val: "12/20",
                    icon: <BookOpen size={14} />,
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-brand-card border border-black/5 p-4 rounded-fame-lg shadow-sm"
                  >
                    <div className="flex items-center gap-2 text-brand-muted text-[10px] font-bold uppercase tracking-widest mb-1.5">
                      {stat.icon} {stat.label}
                    </div>
                    <div className="text-xl font-bold">{stat.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-xl font-bold tracking-tight">
                Practice Modules
              </h2>
              <div className="space-y-3">
                {[
                  "Diagnostic Assessment",
                  "Core Concepts & Definitions",
                  "Exam-Style Practice Questions",
                  "Time Management Strategies",
                ].map((module, i) => (
                  <div
                    key={i}
                    className="group flex items-center justify-between p-5 bg-brand-card border border-black/5 rounded-fame-lg hover:border-brand-primary/30 transition-all cursor-pointer shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-xs font-bold text-brand-muted group-hover:bg-brand-primary/10 group-hover:text-brand-primary">
                        0{i + 1}
                      </div>
                      <span className="font-bold text-slate-700 group-hover:text-slate-900">
                        {module}
                      </span>
                    </div>
                    <ChevronRight
                      size={16}
                      className="text-brand-muted group-hover:text-brand-primary group-hover:translate-x-1 transition-all"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Action Sidebar */}
          <div className="lg:col-span-5">
            <motion.div
              variants={itemVariants}
              className="bg-brand-card border border-black/5 p-8 rounded-fame-xl space-y-8 sticky top-32 shadow-sm"
            >
              <div>
                <h3 className="text-lg font-bold mb-4">Practice Session</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-6 font-medium">
                  Ready to test your knowledge? This session contains 20
                  questions covering active topics in {subject.name}.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-brand-muted text-[11px] font-bold uppercase tracking-wide">
                    <Clock size={14} className="text-brand-primary" /> 30
                    Minutes Limit
                  </div>
                  <div className="flex items-center gap-3 text-brand-muted text-[11px] font-bold uppercase tracking-wide">
                    <Target size={14} className="text-brand-primary" /> 40
                    Multiple Choice Questions
                  </div>
                  <div className="flex items-center gap-3 text-brand-muted text-[11px] font-bold uppercase tracking-wide">
                    <Play size={14} className="text-brand-primary" /> Progress
                    is auto-saved
                  </div>
                </div>

                <button
                  onClick={startQuiz}
                  className="w-full py-5 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-brand-primary/20 text-lg"
                >
                  Start Quiz <Play size={20} fill="currentColor" />
                </button>
              </div>

              <div className="pt-8 border-t border-white/5">
                <h4 className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-4">
                  Engagement Rules
                </h4>
                <ul className="space-y-3">
                  {[
                    "Read each question carefully.",
                    "Ensure a stable internet connection.",
                    "Do not refresh the tab during session.",
                  ].map((rule, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-xs font-medium text-brand-muted leading-snug"
                    >
                      <span className="text-brand-primary font-bold">•</span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
