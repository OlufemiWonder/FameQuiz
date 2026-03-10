import React from "react";
import {Trophy} from "lucide-react";

const XPBadge = ({xp = 0}) => (
  <div className="bg-brand-primary/10 border border-brand-primary/20 px-4 py-1.5 rounded-full flex items-center gap-2">
    <Trophy size={14} className="text-brand-primary" />
    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900">
      {xp} XP
    </span>
  </div>
);

export default XPBadge;
