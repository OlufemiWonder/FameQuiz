import React from "react";
import Appheader from "../organisms/header/header";

const DashboardTemplate = ({
  welcome,
  challenge,
  subjectsGrid,
  sidebarStats,
  sidebarLeaderboard,
}) => {
  return (
    <div className="bg-brand-surface min-h-screen text-slate-900 font-sans selection:bg-brand-primary/30 antialiased">
      <Appheader />

      <main className="p-4 sm:p-6 lg:p-10 max-w-[1400px] mx-auto">
        {welcome}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            {challenge}
            {subjectsGrid}
          </div>

          <div className="space-y-8">
            {sidebarStats}
            {sidebarLeaderboard}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardTemplate;
