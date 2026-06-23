import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Calendar, X } from "lucide-react";
import { Challenge } from "../types";
import { packsMap } from "../services/gameEngine";
import { PackIcon } from "./PackIcon";

interface ScreenshotCardProps {
  challenge: Challenge;
  userName: string;
  partnerName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const ScreenshotCard: React.FC<ScreenshotCardProps> = ({
  challenge,
  userName,
  partnerName,
  isOpen,
  onClose
}) => {
  if (!challenge) return null;

  const packInfo = packsMap[challenge.pack] || { name: "Special Pack", icon: "💕" };
  const todayStr = new Date().toLocaleDateString(undefined, { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const getDifficultyColor = (diff: "easy" | "medium" | "hard") => {
    switch (diff) {
      case "easy":
        return "bg-pink-100 text-pink-600 border-pink-200";
      case "medium":
        return "bg-violet-100 text-violet-600 border-violet-200";
      case "hard":
        return "bg-amber-100 text-amber-600 border-amber-200";
    }
  };

  const getCardHeaderColor = (pack: string) => {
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
        return "from-romantic-love to-pink-400";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-neutral-900/90 flex flex-col items-center justify-center p-4 cursor-pointer overflow-y-auto"
          onClick={onClose}
        >
          {/* Close Info Overlay Note */}
          <div className="absolute top-4 flex justify-between w-full px-6 text-white text-xs select-none">
            <span className="font-medium opacity-60">Tip: Take a screenshot now! 📸</span>
            <span className="font-bold flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full hover:bg-white/20">
              <X size={12} /> Tap anywhere to exit
            </span>
          </div>

          {/* Polaroid Frame */}
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-sm bg-white p-6 shadow-2xl rounded-[28px] border-4 border-white select-none cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Polaroid Photo Aspect Inner Area */}
            <div className={`rounded-2xl overflow-hidden bg-gradient-to-tr ${getCardHeaderColor(challenge.pack)} p-6 flex flex-col justify-between min-h-[320px] shadow-inner text-white relative`}>
              {/* Background watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                <Heart size={200} fill="white" />
              </div>

              {/* Upper Section */}
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold">
                    <PackIcon pack={challenge.pack} size={14} className="text-white" />
                    <span>{packInfo.name}</span>
                  </div>
                  
                  <span className="bg-white text-neutral-800 text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm">
                    {challenge.difficultyLabel.split(' ')[0]} {/* Emoji portion only */}
                  </span>
                </div>
              </div>

              {/* Center Message */}
              <div className="relative z-10 text-center my-6">
                <p className="text-xl md:text-2xl font-bold leading-normal tracking-wide drop-shadow-md">
                  "{challenge.text}"
                </p>
              </div>

              {/* Lower Section inside photo */}
              <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-4 text-xs font-semibold text-white/80">
                <div className="flex items-center gap-1.5">
                  <Heart size={14} className="fill-white animate-pulse" />
                  <span>Challenge Me</span>
                </div>
                <span>{challenge.difficultyLabel}</span>
              </div>
            </div>

            {/* Bottom Polaroid Label Area */}
            <div className="pt-5 pb-1 px-1 flex flex-col items-center justify-center text-center">
              <div className="text-sm font-bold text-neutral-800 flex items-center justify-center gap-1.5 flex-wrap">
                <span>Challenge for</span>
                <span className="text-romantic-love uppercase tracking-wider">{userName || "You"}</span>
                <span>&amp;</span>
                <span className="text-romantic-love uppercase tracking-wider">{partnerName || "Partner"}</span>
                <span>❤️</span>
              </div>
              
              <div className="flex items-center gap-1 text-[10px] text-neutral-400 font-bold mt-2 bg-neutral-50 px-3 py-1 rounded-full border border-neutral-100">
                <Calendar size={10} />
                <span>{todayStr}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
