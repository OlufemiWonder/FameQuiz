import {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {supabase} from "../lib/supabaseClient";

const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const useQuiz = (subjectId, subjectName, dashboardPath) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [score, setScore] = useState(0);
  const [profile, setProfile] = useState(null);

  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const {
          data: {session},
        } = await supabase.auth.getSession();
        if (session) {
          const {data: prof} = await supabase
            .from("profiles")
            .select("*")
            .eq("id", session.user.id)
            .maybeSingle();
          setProfile(prof);

          const {data: qData} = await supabase
            .from("questions")
            .select("*")
            .eq("subject_id", subjectId)
            .limit(40);

          if (qData) {
            const transformed = qData.map((q) => ({
              id: q.id,
              text: q.question_text,
              options: [
                {id: "a", text: q.option_a},
                {id: "b", text: q.option_b},
                {id: "c", text: q.option_c},
                {id: "d", text: q.option_d},
              ],
              correct: q.correct_option?.trim().toLowerCase(), // Normalize for robust comparison
              explanation: q.explanation,
            }));
            setQuestions(shuffleArray(transformed));
          }
        }
      } catch (err) {
        console.error(`Error fetching ${subjectName} questions:`, err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [subjectId, subjectName]);

  useEffect(() => {
    if (timeLeft <= 0) handleFinish();
    const timer = setInterval(
      () => setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0)),
      1000,
    );
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSelect = (optionId) => {
    if (isRevealed) return;
    const currentOptionId = optionId?.trim().toLowerCase();
    setSelectedOption(currentOptionId);
    
    // Auto-reveal and score
    if (currentOptionId === questions[currentIndex].correct) {
      setScore((prev) => prev + 1);
    }
    setIsRevealed(true);
  };

  const handleNext = () => {
    if (!isRevealed) return;

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsRevealed(false);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0 && !isRevealed) {
      setCurrentIndex((prev) => prev - 1);
      setSelectedOption(null);
    }
  };

  const handleFinish = async () => {
    const xpEarned = score * 10;
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        // Fetch absolute latest XP to prevent overwriting concurrent progress
        const { data: latestProfile } = await supabase
          .from("profiles")
          .select("xp")
          .eq("id", session.user.id)
          .maybeSingle();

        const currentXP = latestProfile?.xp || 0;
        
        const { error } = await supabase
          .from("profiles")
          .update({ xp: currentXP + xpEarned })
          .eq("id", session.user.id);

        if (error) throw error;
      }
    } catch (err) {
      console.error("Error persisting XP:", err);
    }

    navigate("/result", {
      state: {
        score,
        totalQuestions: questions.length,
        subjectName,
        xpEarned,
        dashboardPath,
      },
    });
  };

  return {
    isLoading,
    questions,
    currentIndex,
    selectedOption,
    handleSelect,
    timeLeft,
    score,
    profile,
    handleNext,
    handlePrevious,
    formatTime,
    currentIndexNormalized: currentIndex + 1,
    isRevealed,
  };
};
