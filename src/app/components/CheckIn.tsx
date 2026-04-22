import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Check } from "lucide-react";

interface CheckInProps {
  onNext: () => void;
  stressLevel: number;
  updateStress: (val: number) => void;
}

const EMOJIS = [
  { val: 1, label: "Very Calm", emoji: "🧘" },
  { val: 2, label: "Relaxed", emoji: "🙂" },
  { val: 3, label: "Okay", emoji: "😐" },
  { val: 4, label: "Tense", emoji: "😟" },
  { val: 5, label: "Stressed", emoji: "😫" },
];

const QUESTION = {
  text: "You notice a critical error in a final report just before submitting it. The deadline is in 5 minutes. What is your immediate instinct?",
  options: [
    "Tell the supervisor immediately to manage expectations.",
    "Try to silently fix it before anyone notices.",
    "Submit it anyway, and send an email correction later.",
    "Pause, breathe, and quickly outline a plan to fix the core issue."
  ]
};

export function CheckIn({ onNext, stressLevel, updateStress }: CheckInProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (isDone) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isDone]);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  const handleSelect = (idx: number) => {
    setSelectedOption(idx);
    setIsDone(true);
    // Auto advance after short delay
    setTimeout(() => {
      onNext();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
    >
      {/* Emotional Check-in */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="bg-white/90 backdrop-blur-xl rounded-[32px] p-8 md:p-10 shadow-[0_12px_40px_rgba(26,35,126,0.03)] border border-[#1A237E]/5 h-full flex flex-col justify-center"
      >
        <div className="text-center space-y-3 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A237E] tracking-tight">
            How are you feeling right now?
          </h2>
          <p className="text-[#1A237E]/60 text-lg">
            There is no right answer. Just checking in.
          </p>
        </div>

        <div className="flex justify-between items-center max-w-lg mx-auto bg-[#F8F9FA] rounded-[32px] p-3 shadow-inner border border-[#E1E5F2]/50">
          {EMOJIS.map((e) => {
            const isSelected = stressLevel === e.val;
            return (
              <button
                key={e.val}
                onClick={() => updateStress(e.val)}
                className="relative group flex flex-col items-center justify-center p-3 rounded-[24px] transition-all duration-300 outline-none"
              >
                {isSelected && (
                  <motion.div
                    layoutId="stress-indicator"
                    className={`absolute inset-0 rounded-[24px] shadow-[0_8px_16px_rgba(0,0,0,0.08)] ${
                      stressLevel <= 2 ? "bg-[#E8F3EE]" : stressLevel === 3 ? "bg-[#F3E8FF]" : "bg-[#FFF2ED]"
                    }`}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-10 text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-110 drop-shadow-sm">
                  {e.emoji}
                </span>
                <AnimatePresence>
                  {isSelected && (
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute -bottom-8 whitespace-nowrap text-sm font-semibold text-[#1A237E]"
                    >
                      {e.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Aptitude Check */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="bg-white/90 backdrop-blur-xl rounded-[32px] p-8 md:p-10 shadow-[0_12px_40px_rgba(26,35,126,0.03)] border border-[#1A237E]/5 relative overflow-hidden h-full flex flex-col justify-center"
      >
        <div className="flex justify-between items-start mb-8 gap-4">
          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-[#1A237E] tracking-tight">
              Quick Challenge
            </h3>
            <p className="text-[#1A237E]/60 text-base max-w-md">
              Read the scenario below. Go with your gut instinct.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-[#F8F9FA] px-4 py-2 rounded-full border border-[#E1E5F2]/50 text-[#1A237E]/60 font-mono text-lg font-medium shadow-sm">
            <Clock className="w-4 h-4 text-[#1A237E]/40" />
            <span>{minutes}:{seconds}</span>
          </div>
        </div>

        <div className="bg-[#F8F9FA] p-6 rounded-[24px] border border-[#E1E5F2] mb-8">
          <p className="text-lg text-[#1A237E] font-medium leading-relaxed">
            {QUESTION.text}
          </p>
        </div>

        <div className="space-y-3">
          {QUESTION.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={isDone}
                className={`w-full text-left p-5 rounded-[20px] transition-all duration-300 border-2 flex items-center justify-between ${
                  isSelected
                    ? "bg-[#F3E8FF] border-[#D4C3ED] text-[#1A237E]"
                    : "bg-white border-[#E1E5F2] hover:border-[#D4C3ED] hover:bg-[#F8F9FA] text-[#1A237E]/80"
                } ${isDone && !isSelected ? "opacity-50" : ""}`}
              >
                <span className="text-base font-medium pr-4">{opt}</span>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <Check className="w-6 h-6 text-[#7B42F6]" />
                  </motion.div>
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
