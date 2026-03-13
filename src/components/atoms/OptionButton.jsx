import React from "react";
import {motion} from "framer-motion";

const OptionButton = ({
  id,
  text,
  isSelected,
  isCorrect,
  isWrong,
  isRevealed,
  onClick,
}) => {
  const getColors = () => {
    if (!isRevealed) {
      return isSelected
        ? "border-brand-primary bg-brand-primary/5 ring-1 ring-brand-primary/20"
        : "border-slate-200 hover:border-brand-primary/30 hover:bg-slate-50/50";
    }

    if (isCorrect) return "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500/20";
    if (isWrong && isSelected) return "border-rose-500 bg-rose-50 ring-1 ring-rose-500/20";

    return "border-slate-100 opacity-40 grayscale-[0.5]";
  };

  const getLabelColors = () => {
    if (!isRevealed) {
      return isSelected
        ? "bg-brand-primary text-white"
        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700";
    }
    if (isCorrect) return "bg-emerald-500 text-white";
    if (isWrong && isSelected) return "bg-rose-500 text-white";
    return "bg-slate-100 text-slate-400";
  };

  return (
    <motion.button
      whileHover={!isRevealed ? {scale: 1.01, x: 4} : {}}
      whileTap={!isRevealed ? {scale: 0.99} : {}}
      onClick={onClick}
      disabled={isRevealed}
      className={`group flex items-center gap-5 p-5 bg-white border rounded-2xl text-left transition-all duration-200 ${getColors()}`}
    >
      <div
        className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-xs font-black tracking-tighter transition-colors ${getLabelColors()}`}
      >
        {id.toUpperCase()}
      </div>
      <span
        className={`text-base font-semibold leading-snug transition-colors ${
          isRevealed && isCorrect
            ? "text-emerald-900"
            : isRevealed && isWrong && isSelected
              ? "text-rose-900"
              : isSelected
                ? "text-brand-primary"
                : "text-slate-600"
        }`}
      >
        {text}
      </span>
    </motion.button>
  );
};

export default OptionButton;
