import React, {useState, useEffect} from "react";
import {Users} from "lucide-react";
import Card from "../atoms/Card";
import Button from "../atoms/Button";
import LeaderboardEntry from "../molecules/LeaderboardEntry";
import {supabase} from "../../lib/supabaseClient";

const LeaderboardSidebar = ({currentUser}) => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let subscription;

    const fetchLeaderboard = async () => {
      try {
        const {data, error} = await supabase
          .from("profiles")
          .select("id, full_name, xp, avatar_url")
          .order("xp", {ascending: false})
          .limit(5);

        if (data) {
          setUsers(data);
        }
      } catch (err) {
        console.error("Error fetching leaderboard:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboard();

    // Subscribe to any profile updates to refresh leaderboard
    subscription = supabase
      .channel("global-leaderboard")
      .on(
        "postgres_changes",
        {event: "*", schema: "public", table: "profiles"},
        () => {
          fetchLeaderboard();
        },
      )
      .subscribe();

    return () => {
      if (subscription) supabase.removeChannel(subscription);
    };
  }, []);

  if (isLoading)
    return <Card className="p-6 sm:p-8 animate-pulse text-center">Loading...</Card>;

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold tracking-tight">Leaderboard</h3>
        <Users size={18} className="text-brand-muted" />
      </div>

      <div className="space-y-4">
        {users.map((user, i) => (
          <LeaderboardEntry
            key={user.id}
            name={user.full_name || "Scholar"}
            xp={`${user.xp || 0} XP`}
            rank={i + 1}
            avatar={user.avatar_url || (i + 1).toString()}
            active={user.id === currentUser?.id}
          />
        ))}
      </div>

      <Button
        variant="secondary"
        className="w-full mt-6 text-[10px] uppercase tracking-widest py-3"
      >
        Full Standings
      </Button>
    </Card>
  );
};

export default LeaderboardSidebar;
