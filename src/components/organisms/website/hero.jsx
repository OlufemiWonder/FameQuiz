import {motion} from "framer-motion";
import {Link} from "react-router-dom";
import {ArrowRight} from "lucide-react";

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
export default function Hero() {
  return (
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
            to="/login"
            className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Start Practicing{" "}
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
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
            <div className="w-12 h-12 rounded-full border-2 border-white bg-brand-primary flex items-center justify-center text-[10px] font-bold text-white"></div>
          </div>
          <p className="text-brand-muted text-base font-medium text-center">
            Trusted by students across Nigeria,
          </p>
        </div>
      </motion.div>
    </section>
  );
}
