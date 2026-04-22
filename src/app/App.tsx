import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Onboarding } from "./components/Onboarding";
import { CheckIn } from "./components/CheckIn";
import { Processing } from "./components/Processing";
import { Simulation } from "./components/Simulation";
import { Results } from "./components/Results";
import { Sparkles } from "lucide-react";

export type UserData = {
  name: string;
  grade: string;
  interests: string[];
};

export default function App() {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState<UserData>({ name: "", grade: "", interests: [] });
  const [stressLevel, setStressLevel] = useState(3);

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep((s) => Math.min(s + 1, 5));
  };
  
  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep((s) => Math.max(s - 1, 1));
  };

  return (
    <div className="w-full min-h-screen relative overflow-x-hidden bg-[#F8F9FA] text-[#1A237E] flex flex-col items-center selection:bg-[#E8F3EE] selection:text-[#1A237E]">
      {/* Sticky Header with subtle glassmorphism */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-12 bg-[#F8F9FA]/80 backdrop-blur-xl border-b border-[#1A237E]/5">
        <div className="flex items-center gap-3 font-semibold text-lg tracking-tight text-[#1A237E]">
          <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#FF7F50] to-[#FF9E80] shadow-[0_4px_12px_rgba(255,127,80,0.3)] flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          Disha
        </div>
        
        {/* Simple Progress Indicators */}
        <div className="hidden md:flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                step >= i ? "w-8 bg-[#1A237E]" : "w-2 bg-[#1A237E]/10"
              }`}
            />
          ))}
        </div>
      </header>

      {/* Main Content Area focused on 800px max-width */}
      <main className="w-full max-w-[800px] flex-1 pt-24 pb-32 px-4 sm:px-8 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <Onboarding key="step1" onNext={nextStep} data={userData} updateData={setUserData} />
          )}
          {step === 2 && (
            <CheckIn key="step2" onNext={nextStep} stressLevel={stressLevel} updateStress={setStressLevel} />
          )}
          {step === 3 && (
            <Processing key="step3" onNext={nextStep} />
          )}
          {step === 4 && (
            <Simulation key="step4" onNext={nextStep} userData={userData} />
          )}
          {step === 5 && (
            <Results key="step5" onRestart={() => setStep(1)} userData={userData} />
          )}
        </AnimatePresence>
      </main>
      
      {/* Background Ambience Layers (very subtle) */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#E8F3EE] blur-[120px] opacity-60 pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#F3E8FF] blur-[120px] opacity-60 pointer-events-none -z-10" />
    </div>
  );
}
