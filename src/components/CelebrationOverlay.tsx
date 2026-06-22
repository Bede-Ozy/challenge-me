import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart, Award, Flame, ChevronRight } from "lucide-react";
import { AIResponse } from "../data/aiResponses";

interface CelebrationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  streakCount: number;
  aiResponse: AIResponse | null;
  challengeText: string;
  isDaily: boolean;
}

interface Particle {
  id: number;
  emoji: string;
  left: number;
  top: number;
  delay: number;
  scale: number;
}

const CELEBRATION_EMOJIS = ["❤️", "💖", "✨", "🎉", "🔥", "🦄", "🌈", "💝"];

export const CelebrationOverlay: React.FC<CelebrationOverlayProps> = ({
  isOpen,
  onClose,
  streakCount,
  aiResponse,
  challengeText,
  isDaily
}) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  // Generate random burst particles when modal opens
  useEffect(() => {
    if (isOpen) {
      const list: Particle[] = [];
      for (let i = 0; i < 45; i++) {
        list.push({
          id: i,
          emoji: CELEBRATION_EMOJIS[Math.floor(Math.random() * CELEBRATION_EMOJIS.length)],
          left: Math.random() * 100, // percentage width
          top: Math.random() * 80 + 10, // vertical spread
          delay: Math.random() * 0.4,
          scale: 0.5 + Math.random() * 1.2
        });
      }
      setParticles(list);
    } else {
      setParticles([]);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Blur backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-romantic-dark/60 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Sparkles Confetti Layer */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ y: "100vh", x: `${p.left}vw`, scale: 0, opacity: 0 }}
                animate={{
                  y: `${p.top}vh`,
                  scale: p.scale,
                  opacity: [0, 1, 1, 0],
                  rotate: Math.random() * 360
                }}
                transition={{
                  duration: 1.5 + Math.random() * 1,
                  delay: p.delay,
                  ease: "easeOut"
                }}
                className="absolute text-2xl"
              >
                {p.emoji}
              </motion.div>
            ))}
          </div>

          {/* Celebratory Box */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 20, stiffness: 260 }}
            className="relative w-full max-w-sm bg-white rounded-[36px] shadow-2xl p-6 md:p-8 text-center border-4 border-romantic-love/10 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Sparkle icon */}
            <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-romantic-love to-pink-400 text-white flex items-center justify-center shadow-romantic mb-4 border-4 border-white animate-bounce">
              {isDaily ? <Flame size={32} fill="white" /> : <Award size={32} />}
            </div>

            <h2 className="text-2xl font-black text-neutral-800 tracking-tight mb-1">
              Challenge Completed! 🎉
            </h2>
            
            <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-4">
              {isDaily ? "Today's Daily Quest" : "Bonus Practice Completed"}
            </p>

            {/* Streak Counter display (for Daily Challenges) */}
            {isDaily && streakCount > 0 && (
              <div className="bg-rose-50 border border-rose-100 rounded-2xl py-3 px-4 flex items-center justify-center gap-2 mb-5">
                <Flame className="text-romantic-love fill-romantic-love animate-pulse" size={24} />
                <div className="text-left">
                  <div className="text-lg font-black text-romantic-love leading-none">{streakCount} Day Streak!</div>
                  <div className="text-[10px] text-rose-400 font-semibold uppercase tracking-wider">Keep the flame alive</div>
                </div>
              </div>
            )}

            {/* Completed Challenge reference */}
            <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-100 mb-5 max-h-[80px] overflow-y-auto">
              <p className="text-xs text-neutral-500 font-medium italic">
                "{challengeText}"
              </p>
            </div>

            {/* AI Coach Comment Bubble */}
            {aiResponse && (
              <div className="mb-6 relative animate-pop-in">
                <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-romantic-love bg-rose-50 border border-rose-100 px-3 py-1 rounded-full mb-2">
                  {aiResponse.categoryLabel}
                </div>
                
                {/* Speech Bubble */}
                <div className="bg-gradient-to-tr from-neutral-50 to-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm relative text-neutral-700 text-sm font-semibold leading-relaxed">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t border-l border-neutral-200/80 rotate-45" />
                  "{aiResponse.text}"
                </div>
              </div>
            )}

            {/* Sweet Action Close Button */}
            <button
              onClick={onClose}
              className="iso-button-primary w-full flex items-center justify-center gap-1.5 py-4"
            >
              <span>Sweet!</span>
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
