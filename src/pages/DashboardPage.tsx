import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Trophy, Award, History, Clock, Sparkles } from "lucide-react";
import { Challenge, CompletedChallenge, StreakData, Statistics, ChallengePack } from "../types";
import { gameEngine, packsMap } from "../services/gameEngine";
import { ChallengeCard } from "../components/ChallengeCard";
import { DiceRoller } from "../components/DiceRoller";
import { ChallengeCardRolling } from "../components/ChallengeCardRolling";
import { AIResponse } from "../data/aiResponses";
import { RankIcon } from "../components/RankIcon";

interface DashboardPageProps {
  userName: string;
  partnerName: string;
  dailyChallenge: { challenge: Challenge, date: string, completed: boolean } | null;
  randomChallenge: Challenge | null;
  completedChallenges: CompletedChallenge[];
  streakData: StreakData;
  statistics: Statistics;
  achievementsCount: number;
  rollRandomChallenge: (packFilter?: ChallengePack) => void;
  completeChallenge: (challenge: Challenge, type: "daily" | "random") => { newlyUnlockedAchievements: string[], aiComment: AIResponse };
  onScreenshotMode: (challenge: Challenge) => void;
  onShowCelebration: (challengeText: string, isDaily: boolean, aiComment: AIResponse) => void;
  isRolling: boolean;
  rollingPack?: ChallengePack;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  userName,
  partnerName,
  dailyChallenge,
  randomChallenge,
  completedChallenges,
  streakData,
  statistics,
  achievementsCount,
  rollRandomChallenge,
  completeChallenge,
  onScreenshotMode,
  onShowCelebration,
  isRolling,
  rollingPack
}) => {
  const [countdown, setCountdown] = useState<string>("");
  const rank = gameEngine.getRelationshipRank(streakData.currentStreak);

  // Live countdown timer until next calendar day (midnight)
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // set to 00:00 of tomorrow
      
      const diffMs = midnight.getTime() - now.getTime();
      
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      
      return `${hours}h ${minutes}m`;
    };

    setCountdown(calculateTimeLeft());
    const interval = setInterval(() => {
      setCountdown(calculateTimeLeft());
    }, 60000); // refresh every minute

    return () => clearInterval(interval);
  }, []);

  const handleComplete = (challenge: Challenge, type: "daily" | "random") => {
    const result = completeChallenge(challenge, type);
    onShowCelebration(challenge.text, type === "daily", result.aiComment);
  };

  const lastCompleted = completedChallenges[completedChallenges.length - 1];

  return (
    <div className="pb-24 pt-4 px-4 w-full max-w-lg md:max-w-6xl lg:max-w-7xl xl:max-w-[1400px] md:px-8 md:py-8 mx-auto space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-neutral-800 tracking-tight leading-tight">
            Hello {userName || "Player"} 👋
          </h2>
          <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
            {partnerName ? `Challenging ${partnerName} today ❤️` : "Small efforts. Stronger bonds."}
          </p>
        </div>
        
        {/* Streak Quick Badge */}
        <div className="flex items-center gap-1 bg-gradient-to-r from-amber-500 to-romantic-love text-white font-extrabold text-sm px-3.5 py-1.5 rounded-2xl shadow-sm">
          <Flame size={16} fill="white" className="animate-pulse" />
          <span>{streakData.currentStreak}</span>
        </div>
      </div>

      {/* Responsive Grid Wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Column: Challenges */}
        <div className="md:col-span-7 space-y-6">
          {/* ☀️ Today's Challenge Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                <span>☀️ Today's Challenge</span>
              </h3>
              
              <span className="text-[10px] font-bold text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Clock size={10} />
                <span>Next in {countdown}</span>
              </span>
            </div>

            {dailyChallenge ? (
              <ChallengeCard
                challenge={dailyChallenge.challenge}
                type="daily"
                isCompleted={dailyChallenge.completed}
                onComplete={() => handleComplete(dailyChallenge.challenge, "daily")}
                onScreenshotMode={() => onScreenshotMode(dailyChallenge.challenge)}
                partnerName={partnerName}
              />
            ) : (
              <div className="bg-neutral-50 border border-neutral-100 rounded-3xl p-6 text-center text-xs text-neutral-500 font-semibold">
                Generating today's quest...
              </div>
            )}
          </div>

          {/* 🎲 Random Challenge Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <span>🎲 Roll Random Challenge</span>
            </h3>

            {isRolling ? (
              <ChallengeCardRolling pack={rollingPack} />
            ) : randomChallenge ? (
              <div className="space-y-3">
                <ChallengeCard
                  challenge={randomChallenge}
                  type="random"
                  isCompleted={false}
                  onComplete={() => handleComplete(randomChallenge, "random")}
                  onReroll={() => rollRandomChallenge(randomChallenge.pack)}
                  onScreenshotMode={() => onScreenshotMode(randomChallenge)}
                  partnerName={partnerName}
                />
              </div>
            ) : (
              <DiceRoller 
                onRoll={() => rollRandomChallenge()} 
                isRollingDisabled={dailyChallenge ? !dailyChallenge.completed : false}
              />
            )}
          </div>
        </div>

        {/* Right Column: Streaks & Highlights */}
        <div className="md:col-span-5 space-y-6">
          {/* Hero Stats Card */}
          <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel relative overflow-hidden">
            {/* Animated accent gradient line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-300 via-romantic-love to-violet-300" />
            
            <div className="grid grid-cols-2 gap-4">
              {/* Rank Badge */}
              <div className="col-span-2 border-b border-neutral-100 pb-3 flex items-center gap-3">
                <RankIcon label={rank.label} size={36} className="animate-float-slow select-none" />
                <div>
                  <div className="text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none">Relationship Rank</div>
                  <div className="text-base font-black text-neutral-800 mt-1 leading-none">{rank.label}</div>
                  <p className="text-[10px] text-neutral-500 font-medium mt-1 leading-tight">{rank.description}</p>
                </div>
              </div>

              {/* Quick Metrics */}
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-neutral-400 uppercase tracking-wider">Completed</span>
                <span className="text-xl font-black text-neutral-800 mt-0.5">{statistics.totalCompleted}</span>
                <span className="text-[9px] text-neutral-400 font-medium leading-none mt-0.5">Daily: {statistics.dailyCompleted} | Random: {statistics.randomCompleted}</span>
              </div>

              <div className="flex flex-col">
                <span className="text-[10px] font-black text-neutral-400 uppercase tracking-wider">Longest Streak</span>
                <span className="text-xl font-black text-neutral-800 mt-0.5 flex items-center gap-1">
                  {streakData.longestStreak} <Flame size={16} className="text-amber-500 fill-amber-500" />
                </span>
                <span className="text-[9px] text-neutral-400 font-medium leading-none mt-0.5">Consistency: {streakData.completionConsistency}%</span>
              </div>
            </div>
          </div>

          {/* Recent Highlights Feed */}
          {(lastCompleted || achievementsCount > 0) && (
            <div className="space-y-3">
              <h3 className="text-sm font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                <span>Recent Milestones</span>
              </h3>

              <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-4">
                {/* Last Completion */}
                {lastCompleted && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-rose-50 text-romantic-love flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                      <History size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none">Last Spark Done</div>
                      <p className="text-xs font-semibold text-neutral-700 mt-1 leading-snug">
                        "{lastCompleted.text}"
                      </p>
                      
                      {lastCompleted.aiComment && (
                        <div className="mt-2 text-[10px] text-neutral-500 bg-neutral-50 border border-neutral-100 rounded-lg p-2 font-medium italic">
                          <span className="font-extrabold text-romantic-love not-italic mr-1">{lastCompleted.aiComment.categoryLabel}:</span>
                          "{lastCompleted.aiComment.text}"
                        </div>
                      )}
                      
                      <span className="text-[9px] text-neutral-400 font-bold block mt-1.5">
                        {new Date(lastCompleted.completionTimestamp).toLocaleDateString()} at {new Date(lastCompleted.completionTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                )}

                {/* Recent Achievement snippet */}
                {achievementsCount > 0 && lastCompleted && (
                  <div className="border-t border-neutral-100 pt-3 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 shadow-sm mt-0.5 text-base">
                      🏆
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none">Achievements Earned</div>
                      <p className="text-xs font-bold text-neutral-800 mt-1">
                        Unlocked {achievementsCount} relationship badges!
                      </p>
                      <span className="text-[9px] text-neutral-400 font-medium">Visit the Badges tab to view your collection.</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
