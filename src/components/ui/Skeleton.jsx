import {motion} from "framer-motion";

export const Skeleton = ({className}) => {
  return (
    <div
      className={`overflow-hidden relative bg-white/5 rounded-fame-sm ${className}`}
    >
      <motion.div
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent shadow-[0_0_20px_rgba(255,255,255,0.05)]"
      />
    </div>
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="min-h-screen bg-brand-surface p-6 md:p-10 space-y-10 antialiased">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Skeleton */}
        <div className="flex justify-between items-end">
          <div className="space-y-4">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-32 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content Skeleton */}
          <div className="lg:col-span-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-brand-card border border-white/5 p-6 rounded-fame-lg space-y-4"
                >
                  <div className="flex items-center gap-4">
                    <Skeleton className="w-12 h-12 rounded-fame-md" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                  <Skeleton className="h-2 w-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-brand-card border border-white/5 p-8 rounded-fame-xl space-y-6">
              <Skeleton className="h-6 w-32" />
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex justify-between items-center">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const QuizSkeleton = () => {
  return (
    <div className="min-h-screen bg-brand-surface flex flex-col antialiased">
      <header className="h-16 border-b border-white/5 bg-brand-surface/50 backdrop-blur-xl px-6 lg:px-10 flex items-center justify-between">
        <Skeleton className="h-6 w-32" />
        <div className="flex gap-6">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-8 w-8 rounded-fame-sm" />
      </header>
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 pt-12 space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-4">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-8 w-48" />
          </div>
          <Skeleton className="h-12 w-24 rounded-fame-lg" />
        </div>
        <Skeleton className="h-2 w-full" />
        <Skeleton className="h-64 w-full rounded-fame-xl" />
        <div className="grid grid-cols-1 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-fame-lg" />
          ))}
        </div>
      </main>
    </div>
  );
};
