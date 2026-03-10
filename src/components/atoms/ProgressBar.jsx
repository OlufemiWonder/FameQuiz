import React from "react";
import {motion} from "framer-motion";

const ProgressBar = ({progress, color = "bg-brand-primary"}) => (
  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
    <motion.div
      initial={{width: 0}}
      animate={{width: `${progress}%`}}
      transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
      className={`h-full ${color} rounded-full shadow-[0_0_10px_rgba(0,0,0,0.1)]`}
    />
  </div>
);

export default ProgressBar;
