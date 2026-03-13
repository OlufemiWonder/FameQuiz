import React from "react";
import {CheckSquare, Clock, Play} from "lucide-react";
import Card from "../atoms/Card";
import StatItem from "../molecules/StatItem";

const StatsSidebar = ({stats}) => {
  const defaultStats = [
    {
      label: "Accuracy",
      val: "78%",
      icon: <CheckSquare size={18} className="text-orange-500" />,
    },
    {
      label: "Study Time",
      val: "12h 45m",
      icon: <Clock size={18} className="text-blue-500" />,
    },
    {
      label: "Modules",
      val: "142",
      icon: <Play size={18} className="text-green-500" />,
    },
  ];

  const displayStats = stats || defaultStats;

  return (
    <Card className="p-6 sm:p-8">
      <h3 className="text-lg font-bold mb-8 tracking-tight">Statistics</h3>
      <div className="space-y-6">
        {displayStats.map((item, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/5 rounded-fame-md flex items-center justify-center">
              {item.icon}
            </div>
            <div>
              <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest mb-0.5">
                {item.label}
              </div>
              <div className="text-base font-bold">{item.val}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default StatsSidebar;
