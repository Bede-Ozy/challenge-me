import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Share2, Check, RefreshCw } from "lucide-react";
import { Challenge, ChallengePack } from "../types";
import { packsMap } from "../services/gameEngine";
import { PackIcon } from "./PackIcon";

interface ChallengeCardProps {
  challenge: Challenge;
  type: "daily" | "random";
  isCompleted: boolean;
  onComplete: () => void;
  onReroll?: () => void;
  onScreenshotMode: () => void;
  partnerName: string;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  challenge,
  type,
  isCompleted,
  onComplete,
  onReroll,
  onScreenshotMode,
  partnerName
}) => {
  const packInfo = packsMap[challenge.pack] || { name: "Special Pack", icon: "💕" };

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

  const getCardHeaderColor = (pack: ChallengePack) => {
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
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className={`glass-card rounded-[32px] overflow-hidden border-2 shadow-premium relative ${
        isCompleted ? "border-emerald-200 bg-emerald-50/20" : "border-white"
      }`}
    >
      {/* Pack themed color header header bar */}
      <div className={`h-3 bg-gradient-to-r ${getCardHeaderColor(challenge.pack)}`} />

      <div className="p-6 md:p-8">
        {/* Top meta data rows */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <PackIcon pack={challenge.pack} size={24} />
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              {packInfo.name}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded-full border ${getDifficultyColor(challenge.difficulty)}`}>
              {challenge.difficultyLabel}
            </span>
          </div>
        </div>

        {/* Badge of daily vs random */}
        <div className="mb-4">
          <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-md ${
            type === 'daily' 
              ? 'bg-rose-50 text-rose-500 border border-rose-100' 
              : 'bg-indigo-50 text-indigo-500 border border-indigo-100'
          }`}>
            {type === 'daily' ? "☀️ TODAY'S CHALLENGE" : "🎲 RANDOM CHALLENGE"}
          </span>
        </div>

        {/* Challenge Text Area */}
        <div className="my-6 md:my-8 text-center px-2">
          <p className="text-xl md:text-2xl font-semibold text-neutral-800 leading-snug">
            "{challenge.text}"
          </p>
        </div>

        {/* Completion status or Actions */}
        {isCompleted ? (
          <div className="flex flex-col items-center justify-center p-4 bg-emerald-500/10 border border-emerald-100 rounded-2xl text-emerald-600 font-bold text-center gap-1 animate-pop-in">
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
              <Check size={20} strokeWidth={3} />
            </div>
            <span className="text-sm mt-1">Challenge Completed!</span>
            <p className="text-[10px] text-emerald-500 font-normal">
              You both made your connection stronger today.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 mt-6">
            <button
              onClick={onComplete}
              className="iso-button-primary w-full flex items-center justify-center gap-2 py-3.5 text-base"
            >
              <Sparkles size={18} />
              Complete Challenge
            </button>

            {type === 'random' && onReroll && (
              <button
                onClick={onReroll}
                className="iso-button-secondary w-full flex items-center justify-center gap-2 py-3"
              >
                <RefreshCw size={16} />
                Generate Another
              </button>
            )}
          </div>
        )}

        {/* Share/Screenshot Action */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={onScreenshotMode}
            className="text-[11px] font-bold text-neutral-400 hover:text-romantic-love transition-colors flex items-center gap-1 py-1"
          >
            <Share2 size={13} />
            Share Challenge (Screenshot Mode)
          </button>
        </div>
      </div>
    </motion.div>
  );
};
