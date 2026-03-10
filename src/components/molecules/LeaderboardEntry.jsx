import React from "react";
import Avatar from "../atoms/Avatar";

const LeaderboardEntry = ({name, xp, rank, avatar, active = false}) => (
  <div
    className={`flex items-center justify-between p-3 rounded-fame-md transition-all ${
      active
        ? "bg-brand-primary/5 border border-brand-primary/10"
        : "hover:bg-black/5"
    }`}
  >
    <div className="flex items-center gap-3">
      <div className="text-[10px] font-bold text-brand-muted w-4">{rank}</div>
      <Avatar seed={avatar} size="w-9 h-9" />
      <div className="text-sm font-bold">{name}</div>
    </div>
    <div className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
      {xp}
    </div>
  </div>
);

export default LeaderboardEntry;
