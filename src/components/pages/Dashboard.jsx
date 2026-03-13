import {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {supabase} from "../../lib/supabaseClient";
import {CheckSquare, Clock, TrendingUp} from "lucide-react";
import {DashboardSkeleton} from "../ui/Skeleton";

// Atomic Components
import DashboardTemplate from "../templates/DashboardTemplate";
import DashboardHeader from "../molecules/DashboardHeader";
import ChallengeCard from "../molecules/ChallengeCard";
import SubjectsGrid from "../organisms/SubjectsGrid";
import StatsSidebar from "../organisms/StatsSidebar";
import LeaderboardSidebar from "../organisms/LeaderboardSidebar";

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

export default function Dashboard({userName = "Scholar"}) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [rank, setRank] = useState("...");

  useEffect(() => {
    let subscription;

    const fetchProfile = async () => {
      try {
        const {
          data: {session},
        } = await supabase.auth.getSession();
        if (session) {
          // initial fetch
          const {data, error} = await supabase
            .from("profiles")
            .select("id, full_name, class_level, xp")
            .eq("id", session.user.id);

          if (error) {
            console.error("Error fetching profile:", error);
          } else if (data && data.length > 0) {
            setProfile(data[0]);
            calculateRank(data[0].xp);
          }

          // subscribe to changes
          subscription = supabase
            .channel(`profile-${session.user.id}`)
            .on(
              "postgres_changes",
              {
                event: "UPDATE",
                schema: "public",
                table: "profiles",
                filter: `id=eq.${session.user.id}`,
              },
              (payload) => {
                setProfile(payload.new);
                calculateRank(payload.new.xp);
              },
            )
            .subscribe();
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    const calculateRank = async (xp) => {
      const {count} = await supabase
        .from("profiles")
        .select("*", {count: "exact", head: true})
        .gt("xp", xp || 0);

      setRank(`#${(count || 0) + 1}`);
    };

    fetchProfile();

    return () => {
      if (subscription) {
        supabase.removeChannel(subscription);
      }
    };
  }, []);

  const getSubjectRoutePart = (subjectName) => {
    const firstWord = subjectName.split(" ")[0].toLowerCase();
    if (firstWord === "mathematics") return "math";
    if (firstWord === "technical") return "technical";
    return firstWord;
  };

  const handleStartQuiz = (subject) => {
    const route = `/${getSubjectRoutePart(subject.name)}-quiz`;
    navigate(route);
  };

  const handleViewOverview = (subject) => {
    const route = `/${getSubjectRoutePart(subject.name)}-dashboard`;
    navigate(route);
  };

  if (isLoading) return <DashboardSkeleton />;

  return (
    <DashboardTemplate
      welcome={
        <DashboardHeader
          userName={profile?.full_name || userName}
          rank={rank}
        />
      }
      challenge={
        <ChallengeCard
          title="Physics: Mechanics Principles"
          description="Review core concepts of Newton's Laws and Electromagnetism. Complete this module to earn bonus experience."
          onBegin={() =>
            handleStartQuiz(subjects.find((s) => s.name === "Physics"))
          }
        />
      }
      subjectsGrid={
        <SubjectsGrid
          subjects={subjects}
          onStartQuiz={handleStartQuiz}
          onViewOverview={handleViewOverview}
        />
      }
      sidebarStats={
        <StatsSidebar
          stats={[
            {
              label: "Accuracy",
              val: "78%",
              icon: <CheckSquare size={18} className="text-orange-500" />,
            },
            {
              label: "Total XP",
              val: profile?.xp?.toString() || "0",
              icon: <TrendingUp size={18} className="text-brand-primary" />,
            },
            {
              label: "Study Time",
              val: "12h 45m",
              icon: <Clock size={18} className="text-blue-500" />,
            },
          ]}
        />
      }
      sidebarLeaderboard={<LeaderboardSidebar currentUser={profile} />}
    />
  );
}
