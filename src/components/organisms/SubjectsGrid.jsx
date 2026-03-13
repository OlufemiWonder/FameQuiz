import React from "react";
import {Plus} from "lucide-react";
import {motion} from "framer-motion";
import SubjectCard from "../molecules/SubjectCard";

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

const SubjectsGrid = ({subjects, onStartQuiz, onViewOverview}) => {
  return (
    <section>
      <div className="flex items-center justify-between mb-6 px-2">
        <h2 className="text-xl font-bold tracking-tight">Your Subjects</h2>
        <button className="text-brand-primary font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 hover:text-brand-primary-light transition-colors">
          View All <Plus size={14} />
        </button>
      </div>

      <motion.div
        id="subjects"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {subjects.map((sub, i) => (
          <SubjectCard
            key={i}
            subject={sub}
            onStartQuiz={() => onStartQuiz(sub)}
            onViewOverview={() => onViewOverview(sub)}
            variants={itemVariants}
          />
        ))}

        {/* Add Subject Placeholder */}
        <div className="p-6 bg-white/20 border-2 border-dashed border-black/5 rounded-fame-lg flex flex-col items-center justify-center gap-3 hover:border-black/10 transition-all cursor-pointer group h-[250px]">
          <div className="w-12 h-12 bg-white/50 rounded-fame-md flex items-center justify-center text-brand-muted group-hover:scale-105 group-hover:bg-white transition-all">
            <Plus size={24} />
          </div>
          <span className="text-xs font-bold text-brand-muted group-hover:text-slate-900 transition-all uppercase tracking-widest">
            Add Subject
          </span>
        </div>
      </motion.div>
    </section>
  );
};

export default SubjectsGrid;
