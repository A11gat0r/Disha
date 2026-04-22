import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles } from "lucide-react";
import type { UserData } from "../App";

interface SimulationProps {
  onNext: () => void;
  userData: UserData;
}

type Message = {
  id: string;
  sender: "ai" | "user";
  text: string;
};

const INITIAL_MESSAGES: Message[] = [
  { id: "msg_1", sender: "ai", text: "Welcome to the crisis scenario simulation." },
  { id: "msg_2", sender: "ai", text: "You are the newly appointed Project Lead. Tomorrow is the most important launch of the year." }
];

const QUICK_REPLIES = [
  "Call an emergency 10-minute huddle.",
  "Launch what we have; fix the rest later.",
  "Delay the launch and inform stakeholders.",
  "Dive into the code to help them debug."
];

export function Simulation({ onNext, userData }: SimulationProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [scenarioStep, setScenarioStep] = useState(0); // 0 = initial, 1 = wait for user, 2 = feedback
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    // Initial sequence
    const runSequence = async () => {
      setIsTyping(true);
      await new Promise((r) => setTimeout(r, 1200));
      setMessages([INITIAL_MESSAGES[0]]);
      
      await new Promise((r) => setTimeout(r, 1500));
      setMessages((prev) => [...prev, INITIAL_MESSAGES[1]]);
      
      await new Promise((r) => setTimeout(r, 2000));
      setMessages((prev) => [...prev, {
        id: "msg_3",
        sender: "ai",
        text: "Suddenly, your lead developer sends this message: 'The database architecture won't scale under tomorrow's expected load. We need to push the launch back by 2 weeks.'\n\nWhat is your very first move?"
      }]);
      setIsTyping(false);
      setScenarioStep(1);
    };
    runSequence();
  }, []);

  const handleSend = async (text: string) => {
    if (!text.trim() || scenarioStep !== 1) return;
    
    // User message
    const newMsg: Message = { id: Date.now().toString(), sender: "user", text };
    setMessages((prev) => [...prev, newMsg]);
    setInputValue("");
    setScenarioStep(2); // Wait for AI response
    setIsTyping(true);

    // AI feedback sequence
    await new Promise((r) => setTimeout(r, 2000));
    setMessages((prev) => [...prev, {
      id: "msg_4",
      sender: "ai",
      text: "Analyzing your decision..."
    }]);

    await new Promise((r) => setTimeout(r, 1500));
    setMessages((prev) => [...prev, {
      id: "msg_5",
      sender: "ai",
      text: "That approach shows strong situational awareness. You prioritized immediate action over panic, which is a key indicator for roles requiring high adaptability."
    }]);
    
    setIsTyping(false);
    
    await new Promise((r) => setTimeout(r, 1500));
    setScenarioStep(3); // Show continue button
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full h-[70vh] min-h-[500px] flex flex-col bg-white/90 backdrop-blur-3xl rounded-[32px] shadow-[0_24px_80px_rgba(26,35,126,0.03)] border border-[#1A237E]/5 overflow-hidden relative"
    >
      {/* Chat Header */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-[#E1E5F2]/50 bg-white/50 backdrop-blur-md">
        <div className="w-8 h-8 rounded-full bg-[#E8F3EE] flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-[#4CA173]" />
        </div>
        <div>
          <h3 className="font-semibold text-[#1A237E] leading-tight">Disha AI</h3>
          <p className="text-xs text-[#1A237E]/50 font-medium">Career Simulation Environment</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`flex w-full ${m.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div 
                className={`max-w-[85%] md:max-w-[70%] p-4 rounded-[20px] text-[15px] leading-relaxed whitespace-pre-wrap ${
                  m.sender === "user"
                    ? "bg-[#1A237E] text-white rounded-br-sm shadow-[0_8px_20px_rgba(26,35,126,0.15)]"
                    : "bg-[#F8F9FA] text-[#1A237E] rounded-bl-sm border border-[#E1E5F2]"
                }`}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex w-full justify-start"
            >
              <div className="bg-[#F8F9FA] px-5 py-4 rounded-[20px] rounded-bl-sm border border-[#E1E5F2] flex gap-1.5 items-center">
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 rounded-full bg-[#1A237E]/30" />
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 rounded-full bg-[#1A237E]/30" />
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 rounded-full bg-[#1A237E]/30" />
              </div>
            </motion.div>
          )}

          {scenarioStep === 3 && (
            <motion.div
              key="complete-btn"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center pt-4 pb-2"
            >
              <button
                onClick={onNext}
                className="bg-[#FF7F50] text-white px-8 py-3 rounded-full font-semibold shadow-[0_8px_20px_rgba(255,127,80,0.25)] hover:-translate-y-0.5 transition-all"
              >
                Generate My Results
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} className="h-4" />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-[#E1E5F2]/50 bg-white/80 backdrop-blur-xl">
        {scenarioStep === 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="flex flex-wrap gap-2 mb-4 px-2"
          >
            {QUICK_REPLIES.map((reply, i) => (
              <button
                key={i}
                onClick={() => handleSend(reply)}
                className="text-sm bg-[#F8F9FA] border border-[#E1E5F2] text-[#1A237E]/80 px-4 py-2 rounded-full hover:bg-[#E8F3EE] hover:border-[#A8D5BA] transition-colors text-left"
              >
                {reply}
              </button>
            ))}
          </motion.div>
        )}
        
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={scenarioStep !== 1}
            placeholder={scenarioStep === 1 ? "Type your response..." : scenarioStep >= 2 ? "Assessment complete." : "Wait for scenario..."}
            className="w-full bg-[#F8F9FA] text-[#1A237E] rounded-[24px] pl-6 pr-14 py-4 outline-none border-2 border-transparent focus:bg-white focus:border-[#E8F3EE] transition-all disabled:opacity-50 disabled:bg-[#F8F9FA]/50"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || scenarioStep !== 1}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1A237E] text-white flex items-center justify-center disabled:opacity-30 disabled:bg-[#1A237E]/30 transition-all hover:bg-[#FF7F50]"
          >
            <Send className="w-4 h-4 -ml-0.5" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
