import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import type { UserData } from "../App";

const ALL_INTERESTS = [
  "Technology",
  "Art & Design",
  "Writing",
  "Science",
  "Numbers & Logic",
  "Helping Others",
  "Building Things",
  "Strategy",
  "Nature",
  "Music"
];

const GRADES = ["9th Grade", "10th Grade", "11th Grade", "12th Grade", "College Freshman", "Other"];

interface OnboardingProps {
  onNext: () => void;
  data: UserData;
  updateData: (data: UserData) => void;
}

export function Onboarding({ onNext, data, updateData }: OnboardingProps) {
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!data.name.trim()) {
      setError("Please share your name so we can personalize this.");
      return;
    }
    setError("");
    onNext();
  };

  const toggleInterest = (interest: string) => {
    const current = data.interests;
    if (current.includes(interest)) {
      updateData({ ...data, interests: current.filter((i) => i !== interest) });
    } else {
      updateData({ ...data, interests: [...current, interest] });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="w-full max-w-2xl mx-auto bg-white/80 backdrop-blur-3xl rounded-[32px] p-8 md:p-12 shadow-[0_24px_80px_rgba(26,35,126,0.03)] border border-[#1A237E]/5"
    >
      <div className="flex flex-col gap-10">
        <div className="text-center md:text-left space-y-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7F50] bg-[#FFF2ED] px-4 py-2 rounded-full mb-2"
          >
            <Sparkles className="w-4 h-4" /> Space to discover
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1A237E] leading-[1.1]">
            Welcome to Disha.
          </h1>
          <p className="text-lg text-[#1A237E]/60 leading-relaxed font-medium max-w-md mx-auto md:mx-0">
            Let's find a path that fits you, at your own pace.
          </p>
        </div>

        <div className="space-y-8">
          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[#1A237E]/80 px-2 block">What should we call you?</label>
            <input
              type="text"
              placeholder="Your first name"
              value={data.name}
              onChange={(e) => updateData({ ...data, name: e.target.value })}
              className="w-full bg-[#F8F9FA] text-[#1A237E] text-lg rounded-[20px] px-6 py-4 outline-none border-2 border-transparent focus:bg-white focus:border-[#E8F3EE] focus:ring-4 focus:ring-[#E8F3EE]/50 transition-all placeholder:text-[#1A237E]/30"
            />
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#FF7F50] text-sm px-4">
                {error}
              </motion.p>
            )}
          </div>

          {/* Grade Selector */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-[#1A237E]/80 px-2 block">Where are you in your journey?</label>
            <div className="flex flex-wrap gap-3">
              {GRADES.map((g) => (
                <button
                  key={g}
                  onClick={() => updateData({ ...data, grade: g })}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border border-transparent ${
                    data.grade === g
                      ? "bg-[#1A237E] text-white shadow-[0_8px_20px_rgba(26,35,126,0.15)]"
                      : "bg-[#F8F9FA] text-[#1A237E]/70 hover:bg-[#E8F3EE] hover:text-[#1A237E]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Interests Pills */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-[#1A237E]/80 px-2 block">What feels natural to you?</label>
            <div className="flex flex-wrap gap-2.5">
              {ALL_INTERESTS.map((interest) => {
                const isSelected = data.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                      isSelected
                        ? "bg-[#E8F3EE] border-[#A8D5BA] text-[#1A237E] shadow-sm"
                        : "bg-white border-[#E1E5F2] text-[#1A237E]/60 hover:border-[#1A237E]/20"
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            onClick={handleNext}
            className="group relative inline-flex items-center gap-2 bg-[#FF7F50] text-white px-8 py-4 rounded-[20px] font-semibold text-lg overflow-hidden transition-all duration-300 hover:bg-[#FF6B35] hover:shadow-[0_12px_24px_rgba(255,127,80,0.25)] hover:-translate-y-0.5"
          >
            <span>Begin the Assessment</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
