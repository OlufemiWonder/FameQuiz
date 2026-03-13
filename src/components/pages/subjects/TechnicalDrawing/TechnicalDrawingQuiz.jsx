import React from "react";
import {ArrowLeft, Flag, BookOpen} from "lucide-react";
import QuizTemplate from "../../../templates/QuizTemplate";
import {QuizSkeleton} from "../../../ui/Skeleton";
import Button from "../../../atoms/Button";
import QuestionDisplay from "../../../molecules/QuestionDisplay";
import OptionsGrid from "../../../molecules/OptionsGrid";
import {useQuiz} from "../../../../hooks/useQuiz";
import {motion} from "framer-motion";

const TechnicalDrawingQuiz = () => {
  const {
    isLoading,
    questions,
    currentIndex,
    selectedOption,
    handleSelect,
    timeLeft,
    profile,
    handleNext,
    handlePrevious,
    formatTime,
    isRevealed,
    currentIndexNormalized,
  } = useQuiz(4, "Technical Drawing", "/technical-dashboard");

  if (isLoading || questions.length === 0) return <QuizSkeleton />;

  const q = questions[currentIndex];

  return (
    <QuizTemplate
      subjectName="Technical Drawing"
      currentQuestionNumber={currentIndexNormalized}
      totalQuestions={questions.length}
      timeLeft={timeLeft}
      formatTime={formatTime}
      progressValue={(currentIndexNormalized / questions.length) * 100}
      userAvatar={profile?.avatar_url}
      content={
        <>
          <QuestionDisplay text={q.text} questionKey={currentIndex} />
          <OptionsGrid
            options={q.options}
            selectedOption={selectedOption}
            onSelect={handleSelect}
            isRevealed={isRevealed}
            correctOption={q.correct}
          />
          {isRevealed && q.explanation && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              className="mt-12 bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden shadow-sm"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-brand-primary/20" />
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen size={12} className="text-brand-primary" />
                </div>
                <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em]">
                  Notebook Insight
                </span>
              </div>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium italic">
                "{q.explanation}"
              </p>
            </motion.div>
          )}
        </>
      }
      footerLeft={
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0 || isRevealed}
          className="flex items-center gap-2 text-brand-muted font-bold text-xs uppercase tracking-widest hover:text-brand-primary transition-colors disabled:opacity-30"
        >
          <ArrowLeft size={16} /> Previous
        </button>
      }
      footerCenter={
        <button className="flex items-center gap-2 text-brand-muted font-bold text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">
          <Flag size={16} /> Flag
        </button>
      }
      footerRight={
        <Button onClick={handleNext} disabled={!isRevealed}>
          {currentIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"}
        </Button>
      }
    />
  );
};

export default TechnicalDrawingQuiz;
