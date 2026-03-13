import React from "react";
import {motion, AnimatePresence} from "framer-motion";

const QuestionDisplay = ({text, questionKey}) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={questionKey}
        initial={{opacity: 0, y: 30}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -30}}
        transition={{type: "spring", stiffness: 100, damping: 20}}
        className="bg-white border-x-4 border-brand-primary/10 rounded-3xl p-8 sm:p-12 mb-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-12 h-1 bg-brand-primary" />
        <p className="text-xl sm:text-2xl md:text-3xl font-black leading-snug text-slate-900 tracking-tight">
          {text}
        </p>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuestionDisplay;
