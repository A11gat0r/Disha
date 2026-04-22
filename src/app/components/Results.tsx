import { motion } from "motion/react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Sparkles, ChevronRight, BarChart, RotateCcw } from "lucide-react";
import type { UserData } from "../App";

interface ResultsProps {
  onRestart: () => void;
  userData: UserData;
}

const archetypeData = [
  { subject: "Empathy", score: 85, fullMark: 100 },
  { subject: "Logic", score: 70, fullMark: 100 },
  { subject: "Strategy", score: 95, fullMark: 100 },
  { subject: "Creativity", score: 75, fullMark: 100 },
  { subject: "Execution", score: 88, fullMark: 100 },
];

const CAREERS = [
  { title: "Product Manager", fit: 92, category: "Strategy & Tech", color: "text-[#FF7F50]" },
  { title: "UX Researcher", fit: 88, category: "Design & Empathy", color: "text-[#4CA173]" },
  { title: "Data Analyst", fit: 82, category: "Logic & Numbers", color: "text-[#1A237E]" },
  { title: "Operations Coordinator", fit: 78, category: "Execution", color: "text-[#7B42F6]" },
  { title: "Content Strategist", fit: 75, category: "Creativity & Strategy", color: "text-[#FF9E80]" },
];

const ProgressRing = ({ progress, size = 48, strokeWidth = 4, colorClass }: any) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          className="text-[#E1E5F2]/40"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={`${colorClass} transition-all duration-1000 ease-out`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-[#1A237E]">
        {progress}%
      </span>
    </div>
  );
};

export function Results({ onRestart, userData }: ResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-3xl mx-auto space-y-12"
    >
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#4CA173] bg-[#E8F3EE] px-4 py-2 rounded-full mb-2"
        >
          <Sparkles className="w-4 h-4" /> Assessment Complete
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A237E] tracking-tight">
          Your path forward, {userData.name || "Explorer"}.
        </h2>
        <p className="text-[#1A237E]/60 text-lg max-w-xl mx-auto">
          We've analyzed your responses and baseline emotional reactions to find roles that align with your natural rhythm.
        </p>
      </div>

      <div className="grid md:grid-cols-[1fr_1.2fr] gap-8">
        {/* Student Archetype Radar */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-3xl rounded-[32px] p-8 shadow-[0_24px_80px_rgba(26,35,126,0.03)] border border-[#1A237E]/5 flex flex-col items-center justify-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <BarChart className="w-32 h-32 text-[#1A237E]" />
          </div>
          <h3 className="text-xl font-bold text-[#1A237E] mb-6 w-full text-left relative z-10">
            Student Archetype
          </h3>
          <div className="w-full h-[280px] relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={archetypeData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF7F50" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#FF7F50" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <PolarGrid stroke="#E1E5F2" strokeDasharray="3 3" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: "#1A237E", fontSize: 12, fontWeight: 600, opacity: 0.8 }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#FF7F50"
                  strokeWidth={3}
                  fill="url(#colorScore)"
                  fillOpacity={1}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm font-medium text-[#1A237E]/70">
              Your profile suggests you are a <span className="text-[#FF7F50] font-bold">Strategic Executor</span>.
            </p>
          </div>
        </motion.div>

        {/* Career Fits */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold text-[#1A237E] px-2">Top Stress-Filtered Roles</h3>
          <div className="space-y-3">
            {CAREERS.map((career, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="group flex items-center justify-between bg-white/90 backdrop-blur-xl p-4 rounded-[24px] border border-[#E1E5F2] hover:border-[#1A237E]/20 hover:shadow-[0_12px_30px_rgba(26,35,126,0.06)] transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <ProgressRing progress={career.fit} colorClass={career.color} />
                  <div>
                    <h4 className="font-bold text-[#1A237E] leading-tight group-hover:text-[#FF7F50] transition-colors">
                      {career.title}
                    </h4>
                    <p className="text-xs font-medium text-[#1A237E]/50 mt-1">
                      {career.category}
                    </p>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-[#F8F9FA] text-[#1A237E]/40 group-hover:bg-[#FF7F50] group-hover:text-white transition-all duration-300">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="flex justify-center pt-8"
      >
        <button
          onClick={onRestart}
          className="flex items-center gap-2 text-[#1A237E]/60 font-semibold hover:text-[#1A237E] transition-colors px-6 py-3 rounded-full hover:bg-white border border-transparent hover:border-[#E1E5F2]"
        >
          <RotateCcw className="w-4 h-4" /> Start Over
        </button>
      </motion.div>
    </motion.div>
  );
}
