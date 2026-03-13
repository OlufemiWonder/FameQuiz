import React from "react";
import {
  Play,
  ArrowRight,
  Calculator,
  Languages,
  Atom,
  TestTube2,
  PenTool,
} from "lucide-react";
import {motion} from "framer-motion";
import Button from "../atoms/Button";
import IconBox from "../atoms/IconBox";

const iconMap = {
  Calculator: <Calculator size={20} />,
  Languages: <Languages size={20} />,
  Atom: <Atom size={20} />,
  TestTube2: <TestTube2 size={20} />,
  PenTool: <PenTool size={20} />,
};

const SubjectCard = ({subject, onStartQuiz, onViewOverview, variants}) => {
  return (
    <motion.div
      variants={variants}
      className="p-6 bg-brand-card border border-black/5 rounded-fame-lg hover:border-brand-primary/30 transition-all cursor-pointer group shadow-sm hover:shadow-md"
      onClick={onViewOverview}
    >
      <div className="flex justify-between items-start mb-8">
        <IconBox icon={iconMap[subject.icon]} colorClass={subject.color} />
        <div className="text-right">
          <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
            {subject.progress}% Mastery
          </div>
        </div>
      </div>
      <h3 className="text-xl font-bold mb-1">{subject.name}</h3>
      <p className="text-brand-muted text-xs font-medium mb-6">
        Current: {subject.topics}
      </p>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
        <motion.div
          initial={{width: 0}}
          animate={{width: `${subject.progress}%`}}
          transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
          className={`h-full ${subject.color} rounded-full shadow-[0_0_10px_rgba(0,0,0,0.1)]`}
        />
      </div>
      <div className="flex items-center justify-between w-full group/btn hover:translate-x-1 transition-transform duration-300">
        <Button
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onStartQuiz();
          }}
          iconLeft={Play}
        >
          Start Quiz
        </Button>
        <ArrowRight size={14} className="text-brand-primary" />
      </div>
    </motion.div>
  );
};

export default SubjectCard;
