import React from "react";
import {Flame, TrendingUp} from "lucide-react";

const DashboardHeader = ({userName, rank = "#12"}) => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3">
          Welcome back, {userName}
          <Flame className="text-brand-primary fill-brand-primary" size={28} />
        </h1>
        <p className="text-brand-muted font-medium text-base mt-1">
          Examination period begins in 45 days. Stay focused.
        </p>
      </div>

      <div className="bg-brand-card border border-white/5 px-6 py-3 rounded-fame-lg flex items-center gap-4">
        <TrendingUp className="text-brand-primary" size={20} />
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-0.5">
            Global Standing
          </div>
          <div className="text-lg font-bold text-slate-900">Rank {rank}</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
