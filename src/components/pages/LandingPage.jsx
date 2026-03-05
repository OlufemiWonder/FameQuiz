import {motion} from "framer-motion";
import {
  Trophy,
  ArrowRight,
  BarChart3,
  Medal,
  BookText,
  ExternalLink,
} from "lucide-react";
import {Link} from "react-router-dom";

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
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function LandingPage() {
  return (
    <div className="bg-brand-surface text-slate-900 min-h-screen font-sans selection:bg-brand-primary/30 antialiased">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-primary rounded-fame-sm flex items-center justify-center shadow-lg shadow-brand-primary/10">
              <Trophy className="text-white fill-white" size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight">FameQuiz</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-muted">
            <a
              href="#"
              className="hover:text-white transition-colors duration-300"
            >
              Home
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-300"
            >
              Practice
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-300"
            >
              Leaderboard
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-300"
            >
              About
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-semibold text-brand-muted hover:text-slate-900 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2 bg-brand-primary text-white text-sm font-bold rounded-full hover:bg-brand-primary-light active:scale-95 transition-all duration-300 shadow-lg shadow-brand-primary/10"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden flex flex-col items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-4xl"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-balance"
          >
            Master Your Exams with{" "}
            <span className="text-brand-primary">FameQuiz</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-brand-muted text-lg md:text-xl font-medium max-w-2xl leading-relaxed mb-10 text-balance"
          >
            The comprehensive practice platform for JAMB and WAEC preparation.
            Join thousands of Nigerian students achieving academic excellence.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mb-20"
          >
            <Link
              to="/signup"
              className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Start Practicing{" "}
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-fame-md hover:bg-white/10 active:scale-95 transition-all duration-300"
            >
              Sign In
            </Link>
          </motion.div>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
          className="w-full max-w-5xl bg-white/40 backdrop-blur-xl border border-black/5 rounded-fame-xl p-10 md:p-16 relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center">
            <div className="flex -space-x-3 mb-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                >
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 40}`}
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-white bg-brand-primary flex items-center justify-center text-[10px] font-bold text-white">
                +2k
              </div>
            </div>
            <p className="text-brand-muted text-base font-medium text-center">
              Trusted by students across Nigeria, from Lagos to Port Harcourt.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Performance Tracking",
              desc: "Monitor your progress with detailed analytics. Compare your scores with national benchmarks and identify areas for improvement.",
              icon: <BarChart3 className="text-brand-primary" size={24} />,
              link: "View Rankings",
            },
            {
              title: "Achievement Rewards",
              desc: "Stay motivated with milestones and digital awards. Track your study streaks and earn recognition for your dedication.",
              icon: <Medal className="text-brand-primary" size={24} />,
              link: "Explore Rewards",
            },
            {
              title: "Verified Past Questions",
              desc: "Access a decade of authentic JAMB and WAEC questions. Each answer is verified with comprehensive explanations from educators.",
              icon: <BookText className="text-brand-primary" size={24} />,
              link: "Start Practicing",
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{
                delay: i * 0.1,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="p-8 bg-brand-card border border-black/5 rounded-fame-lg hover:border-brand-primary/30 transition-all duration-500 flex flex-col items-start"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-fame-md flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-8">
                {feature.desc}
              </p>
              <button className="text-brand-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform duration-300">
                {feature.link} <ExternalLink size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/30 border-t border-black/5 pt-20 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 justify-between items-center gap-10 mb-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-primary rounded-fame-sm flex items-center justify-center">
                <Trophy className="text-white fill-white" size={16} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                FameQuiz
              </span>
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
    </div>
  );
}
