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

const chemistryTopics = [
  {
    name: "Organic Chemistry",
    description: "Hydrocarbons, alcohols, and functional groups.",
    questionCount: 150,
  },
  {
    name: "Stoichiometry",
    description: "Mole concept, balanced equations, and yielding.",
    questionCount: 130,
  },
  {
    name: "Bonding",
    description: "Ionic, covalent, and metallic bonding structures.",
    questionCount: 110,
  },
  {
    name: "Equilibrium",
    description: "Le Chatelier's principle and reaction rates.",
    questionCount: 90,
  },
];

const ChemistryDashboard = ({userName = "Scholar"}) => {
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
            .channel(`chemistry-profile-${session.user.id}`)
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
    navigate("/chemistry-quiz");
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
          title="Chemistry Challenge: Organic"
          description="Identify functional groups and name complex hydrocarbons. Earn 150 XP."
          onBegin={handleStartQuiz}
        />
      }
      subjectsGrid={
        <TopicsGrid
          topics={chemistryTopics}
          onStartPractice={handleStartQuiz}
        />
      }
      sidebarStats={
        <StatsSidebar
          stats={[
            {
              label: "Chemistry XP",
              val: profile?.xp?.toString() || "0",
              icon: <TrendingUp size={18} className="text-brand-primary" />,
            },
            {
              label: "Chem Accuracy",
              val: "79%",
              icon: <CheckSquare size={18} className="text-orange-500" />,
            },
            {
              label: "Practice Time",
              val: "6h 30m",
              icon: <Clock size={18} className="text-blue-500" />,
            },
          ]}
        />
      }
      sidebarLeaderboard={<LeaderboardSidebar currentUser={profile} />}
    />
  );
};

export default ChemistryDashboard;
