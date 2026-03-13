import React, {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {supabase} from "../../../../lib/supabaseClient";
import {CheckSquare, Clock, TrendingUp} from "lucide-react";
import DashboardTemplate from "../../../templates/DashboardTemplate";
import DashboardHeader from "../../../molecules/DashboardHeader";
import ChallengeCard from "../../../molecules/ChallengeCard";
import TopicsGrid from "../../../organisms/TopicsGrid";
import StatsSidebar from "../../../organisms/StatsSidebar";
import LeaderboardSidebar from "../../../organisms/LeaderboardSidebar";
import {DashboardSkeleton} from "../../../ui/Skeleton";

const technicalTopics = [
  {
    name: "Isometric Projection",
    description: "3D representation and spatial visualization.",
    questionCount: 120,
  },
  {
    name: "Orthographic Projection",
    description: "First and third angle projections.",
    questionCount: 150,
  },
  {
    name: "Geometry",
    description: "Loci, scales, and geometric constructions.",
    questionCount: 100,
  },
  {
    name: "Drawing Tools",
    description: "Usage and maintenance of drafting equipment.",
    questionCount: 80,
  },
];

const TechnicalDrawingDashboard = ({userName = "Scholar"}) => {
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
          const {data, error} = await supabase
            .from("profiles")
            .select("id, full_name, class_level, xp")
            .eq("id", session.user.id);

          if (data && data.length > 0) {
            setProfile(data[0]);
            calculateRank(data[0].xp);
          }

          subscription = supabase
            .channel(`technical-profile-${session.user.id}`)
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
      if (subscription) supabase.removeChannel(subscription);
    };
  }, []);

  const handleStartQuiz = () => {
    navigate("/technical-quiz");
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
          title="Drawing Mastery: Projection"
          description="Test your skills on Isometric and Orthographic projections. Precision is key."
          onBegin={handleStartQuiz}
        />
      }
      subjectsGrid={
        <TopicsGrid topics={technicalTopics} onStartPractice={handleStartQuiz} />
      }
      sidebarStats={
        <StatsSidebar
          stats={[
            {
              label: "Drawing XP",
              val: profile?.xp?.toString() || "0",
              icon: <TrendingUp size={18} className="text-brand-primary" />,
            },
            {
              label: "Accuracy",
              val: "72%",
              icon: <CheckSquare size={18} className="text-orange-500" />,
            },
            {
              label: "Practice Time",
              val: "3h 45m",
              icon: <Clock size={18} className="text-blue-500" />,
            },
          ]}
        />
      }
      sidebarLeaderboard={<LeaderboardSidebar currentUser={profile} />}
    />
  );
};

export default TechnicalDrawingDashboard;
