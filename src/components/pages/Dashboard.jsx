import {useState, useEffect} from "react";
import {motion} from "framer-motion";
import {
  Flame,
  Search,
  Trophy,
  Play,
  Users,
  CheckSquare,
  Clock,
  TrendingUp,
  Plus,
  Calculator,
  Languages,
  Atom,
  TestTube2,
  PenTool,
  ArrowRight,
} from "lucide-react";
import {useNavigate, Link} from "react-router-dom";
import {DashboardSkeleton} from "../ui/Skeleton";
import {supabase} from "../../lib/supabaseClient";
import Appheader from "../organisms/header/header";

const iconMap = {
  Calculator: <Calculator size={20} />,
  Languages: <Languages size={20} />,
  Atom: <Atom size={20} />,
  TestTube2: <TestTube2 size={20} />,
  PenTool: <PenTool size={20} />,
};

const subjects = [
  {
    id: 1,
    name: "Mathematics",
    topics: "Algebra, Geometry, Statistics",
    progress: 65,
    icon: "Calculator",
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "English Language",
    topics: "Comprehension, Grammar, Lexis",
    progress: 40,
    icon: "Languages",
    color: "bg-purple-500",
  },
  {
    id: 3,
    name: "Physics",
    topics: "Mechanics, Light, Electricity",
    progress: 12,
    icon: "Atom",
    color: "bg-orange-500",
  },
  {
    id: 5,
    name: "Chemistry",
    topics: "Organic, Stoichiometry, Bonding",
    progress: 80,
    icon: "TestTube2",
    color: "bg-teal-500",
  },
  {
    id: 4,
    name: "Technical Drawing",
    topics: "Isometric, Projection, Tools",
    progress: 5,
    icon: "PenTool",
    color: "bg-red-500",
  },
];

const containerVariants = {
  hidden: {opacity: 0},
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const itemVariants = {
  hidden: {opacity: 0, y: 20},
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Dashboard({userName = "Scholar"}) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const {
          data: {session},
        } = await supabase.auth.getSession();
        if (session) {
          const {data, error} = await supabase
            .from("profiles")
            .select("id, full_name, class_level, xp")
            .eq("id", session.user.id);

          if (error) {
            console.error("Error fetching profile:", error);
          } else if (data && data.length > 0) {
            setProfile(data[0]);
          } else {
            console.info("Profile not found for current user.");
            // Optionally: navigate to signup or show a "Create Profile" modal
          }
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (isLoading) return <DashboardSkeleton />;

  return (
    <div className="bg-brand-surface min-h-screen text-slate-900 font-sans selection:bg-brand-primary/30 antialiased">
      {/* Header */}
      <Appheader />

      <main className="p-6 lg:p-10 max-w-[1400px] mx-auto">
        {/* Welcome Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3">
              Welcome back, {profile?.full_name || userName}
              <Flame
                className="text-brand-primary fill-brand-primary"
                size={28}
              />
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
              <div className="text-lg font-bold text-slate-900">Rank #12</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            {/* Daily Challenge */}
            <section className="bg-brand-card border border-black/5 rounded-fame-xl p-8 relative overflow-hidden group">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="max-w-md">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-4">
                    <Clock size={12} /> Recommended Practice
                  </div>
                  <h2 className="text-2xl font-bold mb-3">
                    Physics: Mechanics Principles
                  </h2>
                  <p className="text-brand-muted font-medium text-sm leading-relaxed">
                    Review core concepts of Newton's Laws and Electromagnetism.
                    Complete this module to earn bonus experience.
                  </p>
                </div>
                <button
                  onClick={() =>
                    navigate("/quiz", {
                      state: {
                        subject: subjects.find((s) => s.name === "Physics"),
                        userClassLevel: profile?.class_level,
                      },
                    })
                  }
                  className="px-8 py-4 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/10"
                >
                  Begin Module <ArrowRight size={18} />
                </button>
              </div>
            </section>

            {/* Subjects Grid */}
            <section>
              <div className="flex items-center justify-between mb-6 px-2">
                <h2 className="text-xl font-bold tracking-tight">
                  Your Subjects
                </h2>
                <button className="text-brand-primary font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 hover:text-brand-primary-light transition-colors">
                  View All <Plus size={14} />
                </button>
              </div>

              <motion.div
                id="subjects"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {subjects.map((sub, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="p-6 bg-brand-card border border-black/5 rounded-fame-lg hover:border-brand-primary/30 transition-all cursor-pointer group shadow-sm hover:shadow-md"
                    onClick={() =>
                      navigate("/subject-overview", {
                        state: {
                          subject: sub,
                          userClassLevel: profile?.class_level,
                        },
                      })
                    }
                  >
                    <div className="flex justify-between items-start mb-8">
                      <div
                        className={`w-12 h-12 ${sub.color.replace("bg-", "bg-")}/10 rounded-fame-md flex items-center justify-center text-brand-primary`}
                      >
                        {iconMap[sub.icon]}
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                          {sub.progress}% Mastery
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{sub.name}</h3>
                    <p className="text-brand-muted text-xs font-medium mb-6">
                      Current: {sub.topics}
                    </p>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
                      <motion.div
                        initial={{width: 0}}
                        animate={{width: `${sub.progress}%`}}
                        transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
                        className={`h-full ${sub.color} rounded-full shadow-[0_0_10px_rgba(0,0,0,0.1)]`}
                      />
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/quiz", {
                          state: {
                            subject: sub,
                            userClassLevel: profile?.class_level,
                          },
                        });
                      }}
                      className="flex items-center justify-between w-full group/btn hover:translate-x-1 transition-transform duration-300"
                    >
                      <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest flex items-center gap-2">
                        <Play size={12} fill="currentColor" /> Start Quiz
                      </span>
                      <ArrowRight size={14} className="text-brand-primary" />
                    </button>
                  </motion.div>
                ))}

                {/* Add Subject Placeholder */}
                <div className="p-6 bg-white/20 border-2 border-dashed border-black/5 rounded-fame-lg flex flex-col items-center justify-center gap-3 hover:border-black/10 transition-all cursor-pointer group h-[250px]">
                  <div className="w-12 h-12 bg-white/50 rounded-fame-md flex items-center justify-center text-brand-muted group-hover:scale-105 group-hover:bg-white transition-all">
                    <Plus size={24} />
                  </div>
                  <span className="text-xs font-bold text-brand-muted group-hover:text-slate-900 transition-all uppercase tracking-widest">
                    Add Subject
                  </span>
                </div>
              </motion.div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Performance Sidebar */}
            <section className="bg-brand-card border border-black/5 rounded-fame-xl p-8 shadow-sm">
              <h3 className="text-lg font-bold mb-8 tracking-tight">
                Statistics
              </h3>
              <div className="space-y-6">
                {[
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
                ].map((item, i) => (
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
            </section>

            {/* Leaderboard Sidebar */}
            <section className="bg-brand-card border border-black/5 rounded-fame-xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold tracking-tight">
                  Leaderboard
                </h3>
                <Users size={18} className="text-brand-muted" />
              </div>

              <div className="space-y-4">
                {[
                  {name: "Bose A.", xp: "4,120 XP", rank: 1, avatar: "1"},
                  {name: "Umar J.", xp: "3,850 XP", rank: 2, avatar: "2"},
                  {
                    name: profile?.full_name || "Scholar",
                    xp: `${profile?.xp || 0} XP`,
                    rank: 12,
                    avatar: "Chidi",
                    active: true,
                  },
                ].map((user, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between p-3 rounded-fame-md transition-all ${user.active ? "bg-brand-primary/5 border border-brand-primary/10" : "hover:bg-black/5"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-[10px] font-bold text-brand-muted w-4">
                        {user.rank}
                      </div>
                      <div className="w-9 h-9 rounded-fame-sm bg-zinc-800 overflow-hidden">
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`}
                          alt="Avatar"
                        />
                      </div>
                      <div className="text-sm font-bold">{user.name}</div>
                    </div>
                    <div className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
                      {user.xp}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 mt-6 bg-white/5 text-brand-muted font-bold rounded-fame-md text-[10px] uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all">
                Full Standings
              </button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
