import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Dices, Sparkles } from "lucide-react";
import { ChallengePack } from "../types";
import { PackIcon } from "./PackIcon";

interface ChallengeCardRollingProps {
  pack?: ChallengePack;
}

export const ChallengeCardRolling: React.FC<ChallengeCardRollingProps> = ({ pack }) => {
  const getCardHeaderColor = (pack?: ChallengePack) => {
    switch (pack) {
      case "new_relationship":
        return "from-pink-500 to-rose-400";
      case "deep_conversations":
        return "from-sky-500 to-indigo-400";
      case "silly_mode":
        return "from-amber-400 to-orange-400";
      case "long_distance":
        return "from-purple-500 to-indigo-400";
      case "married_life":
        return "from-teal-500 to-emerald-400";
      case "bible_challenge":
        return "from-emerald-500 to-teal-400";
      case "spicy_mode":
        return "from-red-500 to-rose-500";
      default:
        return "from-pink-500 via-rose-500 to-violet-500";
    }
  };

  const getPackName = (pack?: ChallengePack) => {
    switch (pack) {
      case "new_relationship": return "New Relationship";
      case "deep_conversations": return "Deep Conversations";
      case "silly_mode": return "Silly Mode";
      case "long_distance": return "Long Distance";
      case "married_life": return "Married Life";
      case "bible_challenge": return "Bible Challenge";
      case "spicy_mode": return "Spicy Mode";
      default: return "Random Pack";
    }
  };

  const phrases = [
    "Shuffling challenges...",
    "Rolling the dice...",
    "Finding the perfect spark...",
    "Asking Cupid's advice...",
    "Preparing connection moments..."
  ];

  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 280);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="glass-card rounded-[32px] overflow-hidden border-2 border-white shadow-premium relative bg-white/40 backdrop-blur-md"
    >
      {/* Pack themed color header header bar */}
      <div className={`h-3 bg-gradient-to-r ${getCardHeaderColor(pack)}`} />

      <div className="p-6 md:p-8 flex flex-col items-center justify-center min-h-[300px]">
        {/* Top meta details */}
        <div className="w-full flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <PackIcon pack={pack} size={24} />
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
              {getPackName(pack)}
            </span>
          </div>
          <Sparkles className="text-romantic-love animate-pulse" size={16} />
        </div>

        {/* 3D Dice Roll Animation */}
        <div className="my-4 relative flex items-center justify-center w-24 h-24">
          <motion.div
            animate={{
              rotateX: [0, 360, 720],
              rotateY: [0, 360, 720],
              rotateZ: [0, 360, 720],
              y: [0, -15, 0, -15, 0]
            }}
            transition={{
              duration: 1.2,
              ease: "easeInOut",
              repeat: Infinity
            }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-romantic-love to-[#ff85a1] flex items-center justify-center text-white shadow-romantic border-2 border-white"
          >
            <Dices size={36} strokeWidth={1.5} />
          </motion.div>

          {/* Sparkles particle effects floating around */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3], rotate: [0, 45, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.1 }}
            className="absolute top-2 right-2 text-yellow-400 text-sm animate-float-slow"
          >
            ✨
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.7, 0.2], rotate: [0, -45, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
            className="absolute bottom-2 left-2 text-pink-400 text-sm animate-float-slow"
          >
            💖
          </motion.div>
        </div>

        {/* Dynamic shuffling text */}
        <div className="mt-6 text-center">
          <motion.p
            key={phraseIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="text-xs font-black text-neutral-400 uppercase tracking-widest min-h-[20px]"
          >
            {phrases[phraseIndex]}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};
