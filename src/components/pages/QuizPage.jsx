import {useState, useEffect} from "react";
import {motion} from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Flag,
  ArrowRight,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import {Trophy} from "lucide-react";
import {useLocation, useNavigate} from "react-router-dom";
import {QuizSkeleton} from "../ui/Skeleton";
import {supabase} from "../../lib/supabaseClient";

export default function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
  const [userAvatar, setUserAvatar] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({data: {session}}) => {
      if (session?.user) {
        setUserAvatar(
          session.user.user_metadata?.avatar_url ||
            `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user.id}`,
        );
      }
    });
  }, []);

  useEffect(() => {
    if (isLoading || error || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isLoading, error, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Subject passed from Dashboard via navigate('/quiz', { state: { subject, userClassLevel } })
  const subject = location.state?.subject || {
    id: 1,
    name: "General Practice",
    topics: "Mixed Topics",
    icon: "📚",
    color: "bg-orange-500",
  };
  const userClassLevel = location.state?.userClassLevel || "SS1";

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setIsLoading(true);

        // Hierarchical class filtering: SS3 can see SS1, SS2, SS3 questions
        const classHierarchy = {
          SS1: ["SS1"],
          SS2: ["SS1", "SS2"],
          SS3: ["SS1", "SS2", "SS3"],
        };
        const allowedClasses = classHierarchy[userClassLevel] || ["SS1"];

        const {data, error} = await supabase
          .from("questions")
          .select("*")
          .eq("subject_id", subject.id)
          .in("class_level", allowedClasses)
          .limit(40);

        console.log("Fetching questions for:", {
          subjectId: subject.id,
          subjectName: subject.name,
          allowedClasses,
          resultCount: data?.length,
        });

        if (error) {
          console.error(
            "Error fetching questions (406 often means column mismatch):",
            {
              code: error.code,
              message: error.message,
              details: error.details,
              hint: error.hint,
              subjectId: subject.id,
              allowedClasses,
            },
          );
          throw error;
        }

        if (data && data.length > 0) {
          // Transform database structure to UI structure
          const transformedQuestions = data.map((q) => ({
            id: q.id,
            question: q.question_text,
            options: [
              {id: "a", text: q.option_a},
              {id: "b", text: q.option_b},
              {id: "c", text: q.option_c},
              {id: "d", text: q.option_d},
            ],
            correct_option: q.correct_option,
          }));
          setQuestions(transformedQuestions);
        } else {
          // Fallback if no questions found in DB
          setQuestions([
            {
              id: 1,
              question:
                "A piece of wire of resistance 4.0 Ω is drawn out to three times its original length. What is the new resistance of the wire, assuming its density remains constant?",
              options: [
                {id: "a", text: "12.0 Ω"},
                {id: "b", text: "16.0 Ω"},
                {id: "c", text: "36.0 Ω"},
                {id: "d", text: "48.0 Ω"},
              ],
              correct_option: "c",
            },
          ]);
        }
      } catch (err) {
        console.error("Error fetching questions:", err);
        setError("Failed to load questions. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
  }, [subject.id]);

  if (isLoading) return <QuizSkeleton />;
  if (error)
    return (
      <div className="min-h-screen bg-brand-surface flex flex-col items-center justify-center p-6">
        <AlertCircle className="text-red-500 mb-4" size={48} />
        <h2 className="text-2xl font-bold mb-2">Oops!</h2>
        <p className="text-brand-muted mb-6">{error}</p>
        <button
          onClick={() => navigate("/home")}
          className="px-6 py-2 bg-brand-primary text-white font-bold rounded-fame-md"
        >
          Go Back
        </button>
      </div>
    );

  const currentQuestion = questions[currentQuestionIndex];
  if (!currentQuestion) return null;

  const handleOptionSelect = (optionId) => {
    setSelectedOption(optionId);
  };

  const handleNext = async () => {
    const isCorrect = selectedOption === currentQuestion.correct_option;
    const newScore = isCorrect ? score + 1 : score;

    if (isCorrect) setScore(newScore);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      // Quiz finished - update XP in Supabase
      try {
        const {
          data: {session},
        } = await supabase.auth.getSession();
        if (session) {
          const xpEarned = newScore * 10; // 10 XP per correct answer

          // Get current XP first
          const {data: profiles} = await supabase
            .from("profiles")
            .select("xp")
            .eq("id", session.user.id);

          const currentXp =
            profiles && profiles.length > 0 ? profiles[0].xp : 0;

          const {error: updateError} = await supabase
            .from("profiles")
            .update({xp: currentXp + xpEarned})
            .eq("id", session.user.id);

          if (updateError) {
            console.error(
              "Error updating XP (406 often means column mismatch):",
              {
                code: updateError.code,
                message: updateError.message,
                details: updateError.details,
                hint: updateError.hint,
              },
            );
          }

          alert(`Quiz Finished! You earned ${xpEarned} XP!`);
        }
      } catch (err) {
        console.error("Error updating XP:", err);
      }
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface text-slate-900 font-sans selection:bg-brand-primary/30 flex flex-col antialiased">
      {/* Header */}
      <header className="h-16 bg-white/50 backdrop-blur-md border-b border-black/5 px-6 lg:px-10 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-fame-sm flex items-center justify-center shadow-lg shadow-brand-primary/10">
            <Trophy className="text-white fill-white" size={16} />
          </div>
          <span className="text-lg font-bold tracking-tight hidden sm:block">
            FameQuiz
          </span>
        </div>

        <nav className="flex items-center gap-8">
          <button
            onClick={() => navigate("/home")}
            className="text-[10px] font-bold text-brand-muted uppercase tracking-widest hover:text-slate-900 transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft size={14} /> Dashboard
          </button>
          <button className="text-[10px] font-bold text-brand-primary uppercase tracking-widest relative">
            Practice
            <div className="absolute -bottom-[22px] left-0 right-0 h-0.5 bg-brand-primary rounded-full" />
          </button>
          <button className="text-[10px] font-bold text-brand-muted uppercase tracking-widest hover:text-slate-900 transition-colors">
            Results
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
              ID: NG-882910
            </div>
          </div>
          <div className="w-8 h-8 rounded-fame-sm bg-slate-200 border border-black/5 overflow-hidden">
            <img
              src={
                userAvatar ||
                "https://api.dicebear.com/7.x/avataaars/svg?seed=Chidi&backgroundColor=0a0a0a"
              }
              alt="User"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 pt-12 pb-24">
        {/* Quiz Info */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[10px] font-bold text-brand-muted uppercase tracking-widest mb-2">
              JAMB Examination Preparation —{" "}
              <span className="text-brand-primary">{subject.name}</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Question {currentQuestionIndex + 1} of {questions.length}
            </h1>
          </div>

          <div className="bg-brand-card border border-black/5 px-5 py-3 rounded-fame-lg flex items-center gap-3 shadow-sm">
            <Clock className="text-brand-primary" size={18} />
            <div
              className={`text-xl font-bold tracking-wider tabular-nums ${timeLeft < 300 ? "text-red-500 animate-pulse" : ""}`}
            >
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-brand-card border border-black/5 rounded-full mb-12 overflow-hidden">
          <motion.div
            initial={{width: 0}}
            animate={{
              width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
            }}
            className="h-full bg-brand-primary"
          />
        </div>

        {/* Question Card */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          className="bg-brand-card border border-black/5 rounded-fame-xl p-10 md:p-12 mb-8 relative overflow-hidden shadow-sm"
        >
          <p className="text-xl md:text-2xl font-bold leading-relaxed text-slate-800">
            {currentQuestion.question}
          </p>
        </motion.div>

        {/* Answer Options */}
        <div className="grid grid-cols-1 gap-3 mb-16">
          {currentQuestion.options.map((opt, i) => (
            <motion.button
              key={opt.id}
              initial={{opacity: 0, x: -10}}
              animate={{opacity: 1, x: 0}}
              transition={{delay: i * 0.05}}
              onClick={() => handleOptionSelect(opt.id)}
              className={`flex items-center gap-5 p-6 bg-brand-card border rounded-fame-lg text-left transition-all duration-200 group ${
                selectedOption === opt.id
                  ? "border-brand-primary/50 bg-brand-primary/5 shadow-md"
                  : "border-black/5 hover:border-black/10 hover:bg-white/40 shadow-sm"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-fame-sm flex items-center justify-center text-xs font-bold transition-all ${
                  selectedOption === opt.id
                    ? "bg-brand-primary text-white"
                    : "bg-slate-200 text-brand-muted group-hover:text-slate-900"
                }`}
              >
                {opt.id}
              </div>
              <span
                className={`text-lg font-medium ${selectedOption === opt.id ? "text-slate-900" : "text-brand-muted group-hover:text-slate-900"}`}
              >
                {opt.text}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between border-t border-white/5 pt-8">
          <button
            onClick={() => {
              if (currentQuestionIndex > 0) {
                setCurrentQuestionIndex((prev) => prev - 1);
                setSelectedOption(null);
              }
            }}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 text-brand-muted font-bold text-xs uppercase tracking-widest hover:text-brand-primary transition-colors disabled:opacity-30 disabled:hover:text-brand-muted"
          >
            <ArrowLeft size={16} /> Previous
          </button>

          <button className="flex items-center gap-2 text-brand-muted font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
            <Flag size={16} /> Flag
          </button>

          <button
            onClick={handleNext}
            className="px-8 py-3 bg-brand-primary text-white font-bold rounded-fame-md hover:bg-brand-primary-light active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            {currentQuestionIndex === questions.length - 1
              ? "Finish Quiz"
              : "Next Question"}{" "}
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Shortcut bar */}
        <div className="flex items-center justify-center gap-8 mt-16 opacity-30">
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
            <kbd className="px-1.5 py-0.5 bg-white border border-black/10 rounded text-slate-900 shadow-sm">
              A-D
            </kbd>{" "}
            Select Option
          </div>
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
            <span className="w-1 h-1 bg-brand-primary rounded-full" />{" "}
            Auto-saved
          </div>
        </div>
      </main>
    </div>
  );
}
