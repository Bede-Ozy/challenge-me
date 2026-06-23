import React from "react";
import { Award, Lock, Sparkles, CheckCircle2, Trophy } from "lucide-react";
import { CompletedChallenge, StreakData } from "../types";
import { achievementList, AchievementDef } from "../data/achievements";
import { AchievementIcon } from "../components/AchievementIcon";

interface AchievementsPageProps {
  unlockedIds: string[];
  completedChallenges: CompletedChallenge[];
  streakData: StreakData;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({
  unlockedIds,
  completedChallenges,
  streakData
}) => {
  const totalCompleted = completedChallenges.length;
  const randomCompleted = completedChallenges.filter(c => c.type === 'random').length;
  const nrCount = completedChallenges.filter(c => c.pack === 'new_relationship').length;
  const smCount = completedChallenges.filter(c => c.pack === 'silly_mode').length;
  const bcCount = completedChallenges.filter(c => c.pack === 'bible_challenge').length;

  // Calculates current counts for each achievement progress metrics
  const getAchievementProgress = (ach: AchievementDef): { current: number, percentage: number } => {
    let current = 0;
    
    switch (ach.id) {
      case "first_completed":
        current = totalCompleted;
        break;
      case "streak_7":
      case "perfect_week":
        current = streakData.longestStreak;
        break;
      case "streak_30":
      case "perfect_month":
        current = streakData.longestStreak;
        break;
      case "completed_50":
        current = totalCompleted;
        break;
      case "random_25":
        current = randomCompleted;
        break;
      case "pack_new_relationship":
        current = nrCount;
        break;
      case "pack_silly_mode":
        current = smCount;
        break;
      case "pack_bible_challenge":
        current = bcCount;
        break;
      case "completed_100":
        current = totalCompleted;
        break;
      default:
        current = 0;
    }

    const target = ach.targetCount;
    const capped = Math.min(current, target);
    const percentage = Math.round((capped / target) * 100);

    return {
      current: capped,
      percentage
    };
  };

  const unlockedCount = unlockedIds.length;
  const totalAchievements = achievementList.length;
  const overallPercentage = Math.round((unlockedCount / totalAchievements) * 100);

  return (
    <div className="pb-24 pt-4 px-4 w-full max-w-lg md:max-w-6xl lg:max-w-7xl xl:max-w-[1400px] md:px-8 md:py-8 mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-neutral-800 tracking-tight flex items-center gap-2">
          <Award className="text-romantic-love" size={24} />
          Relationship Badges
        </h2>
        <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
          Unlock achievements as your connection grows
        </p>
      </div>

      <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel flex items-center gap-4">
        {/* Giant Trophy Icon */}
        <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 shadow-sm">
          <Trophy size={32} className="text-amber-500" />
        </div>
        
        <div className="flex-1 space-y-1">
          <div className="text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none">Badges Unlocked</div>
          <div className="text-lg font-black text-neutral-800 leading-none">
            {unlockedCount} / {totalAchievements} Unlocked
          </div>
          
          {/* Progress Bar */}
          <div className="pt-1">
            <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Badges List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievementList.map((ach) => {
          const isUnlocked = unlockedIds.includes(ach.id);
          const { current, percentage } = getAchievementProgress(ach);

          return (
            <div
              key={ach.id}
              className={`bg-white rounded-3xl border border-neutral-100 p-5 glass-panel flex gap-4 transition-all relative overflow-hidden ${
                isUnlocked 
                  ? "border-amber-100 bg-amber-50/5 shadow-premium" 
                  : "opacity-80"
              }`}
            >
              {/* Unlock Indicator corner flare */}
              {isUnlocked && (
                <div className="absolute top-2 right-2 text-emerald-500">
                  <CheckCircle2 size={16} className="fill-emerald-50" />
                </div>
              )}

              {/* Badge Icon Badge Circle */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-2 select-none ${
                isUnlocked 
                  ? "bg-gradient-to-tr from-amber-400 to-yellow-300 text-white border-amber-200 shadow-romantic" 
                  : "bg-neutral-50 text-neutral-300 border-neutral-200"
              }`}>
                {isUnlocked ? <AchievementIcon id={ach.id} size={28} className="text-white" /> : <Lock size={20} className="text-neutral-300" />}
              </div>

              {/* Content */}
              <div className="flex-1 space-y-1.5 min-w-0">
                <div>
                  <h3 className={`font-black text-sm leading-none flex items-center gap-1 ${
                    isUnlocked ? "text-neutral-800" : "text-neutral-500"
                  }`}>
                    {ach.title}
                  </h3>
                  
                  <p className="text-[11px] text-neutral-400 font-medium leading-tight mt-1">
                    {ach.description}
                  </p>
                </div>

                {/* Progress bar inside card */}
                {!isUnlocked && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[8px] font-black text-neutral-400 uppercase tracking-widest">
                      <span>Progress</span>
                      <span>{current} / {ach.targetCount} ({percentage}%)</span>
                    </div>
                    
                    <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-neutral-300 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )}

                {isUnlocked && (
                  <span className="inline-block text-[8px] font-black uppercase text-amber-600 bg-amber-100/50 border border-amber-200 px-2.5 py-0.5 rounded-md">
                    Unlocked Badge
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
