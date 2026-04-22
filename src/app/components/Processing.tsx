import { useEffect } from "react";
import { motion } from "motion/react";

interface ProcessingProps {
  onNext: () => void;
}

export function Processing({ onNext }: ProcessingProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="w-full flex flex-col items-center justify-center min-h-[60vh] text-center"
    >
      <div className="relative flex items-center justify-center mb-16">
        {/* Core circle */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [1, 0.8, 1],
          }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
          className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#E8F3EE] to-[#F3E8FF] shadow-[0_0_80px_rgba(26,35,126,0.1)] z-10 flex items-center justify-center"
        >
          <div className="w-16 h-16 rounded-full bg-white/50 backdrop-blur-sm" />
        </motion.div>

        {/* Outer expanding ring 1 */}
        <motion.div
          animate={{
            scale: [1, 2.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 3,
            ease: "easeOut",
            repeat: Infinity,
            delay: 0,
          }}
          className="absolute w-32 h-32 rounded-full border-2 border-[#A8D5BA]"
        />
        
        {/* Outer expanding ring 2 */}
        <motion.div
          animate={{
            scale: [1, 2.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 3,
            ease: "easeOut",
            repeat: Infinity,
            delay: 1.5,
          }}
          className="absolute w-32 h-32 rounded-full border-2 border-[#D4C3ED]"
        />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="space-y-4"
      >
        <h2 className="text-3xl font-bold text-[#1A237E] tracking-tight">
          Breathe in, breathe out.
        </h2>
        
        {/* Animated text crossfading */}
        <div className="h-8 relative overflow-hidden flex items-center justify-center">
          <motion.p
            animate={{
              opacity: [1, 0, 1],
            }}
            transition={{
              duration: 4,
              times: [0, 0.5, 1],
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="text-lg text-[#1A237E]/60 absolute"
          >
            Analyzing speed, accuracy, and emotional baseline...
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
