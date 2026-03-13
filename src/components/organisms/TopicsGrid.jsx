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

const TopicsGrid = ({topics, onStartPractice}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {topics.map((topic, i) => (
        <motion.div
          key={i}
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: i * 0.1}}
          className="p-6 bg-brand-card border border-black/5 rounded-fame-lg hover:border-brand-primary/30 transition-all cursor-pointer group shadow-sm hover:shadow-md"
          onClick={() => onStartPractice(topic)}
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold">{topic.name}</h3>
            <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest bg-brand-primary/5 px-2 py-1 rounded">
              {topic.questionCount} Questions
            </div>
          </div>
          <p className="text-brand-muted text-xs font-medium mb-6">
            {topic.description}
          </p>
          <div className="flex items-center justify-between w-full group/btn hover:translate-x-1 transition-transform duration-300">
            <Button variant="ghost" iconLeft={Play}>
              Practice Now
            </Button>
            <ArrowRight size={14} className="text-brand-primary" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TopicsGrid;
