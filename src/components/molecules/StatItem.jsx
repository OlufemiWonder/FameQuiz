import React from "react";

const StatItem = ({label, value, icon}) => (
  <div className="flex items-center gap-4">
    <div className="w-10 h-10 bg-white/5 rounded-fame-md flex items-center justify-center">
      {icon}
    </div>
    <div>
      <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest mb-0.5">
        {label}
      </div>
      <div className="text-base font-bold">{value}</div>
    </div>
  </div>
);

export default StatItem;
