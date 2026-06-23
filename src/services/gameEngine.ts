import { Challenge, ChallengePack, StreakData, Statistics, CompletedChallenge, Achievement, DailyChallengeState } from "../types";
import { achievementList } from "../data/achievements";
import { storageService } from "./storageService";

// Import all pack files
import newRelationshipRaw from "../data/packs/new_relationship.json";
import deepConversationsRaw from "../data/packs/deep_conversations.json";
import sillyModeRaw from "../data/packs/silly_mode.json";
import longDistanceRaw from "../data/packs/long_distance.json";
import marriedLifeRaw from "../data/packs/married_life.json";
import spicyModeRaw from "../data/packs/spicy_mode.json";
import bibleChallengeRaw from "../data/packs/bible_challenge.json";

// Cast raw datasets
const newRelationship = newRelationshipRaw as Challenge[];
const deepConversations = deepConversationsRaw as Challenge[];
const sillyMode = sillyModeRaw as Challenge[];
const longDistance = longDistanceRaw as Challenge[];
const marriedLife = marriedLifeRaw as Challenge[];
const spicyMode = spicyModeRaw as Challenge[];
const bibleChallenge = bibleChallengeRaw as Challenge[];

export const allChallenges: Challenge[] = [
  ...newRelationship,
  ...deepConversations,
  ...sillyMode,
  ...longDistance,
  ...marriedLife,
  ...spicyMode,
  ...bibleChallenge
];

export const dailyChallengePool: Challenge[] = [
  ...newRelationship,
  ...deepConversations,
  ...sillyMode
];

export const packsMap: Record<ChallengePack, { name: string, icon: string, challenges: Challenge[] }> = {
  new_relationship: { name: "New Relationship", icon: "💕", challenges: newRelationship },
  deep_conversations: { name: "Deep Conversations", icon: "🎯", challenges: deepConversations },
  silly_mode: { name: "Silly Mode", icon: "😂", challenges: sillyMode },
  long_distance: { name: "Long Distance", icon: "✈️", challenges: longDistance },
  married_life: { name: "Married Life", icon: "💍", challenges: marriedLife },
  spicy_mode: { name: "Spicy Mode", icon: "🔥", challenges: spicyMode },
  bible_challenge: { name: "Bible Challenge", icon: "🙏", challenges: bibleChallenge }
};

// Date utilities
export function getTodayString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDaysDifference(d1Str: string, d2Str: string): number {
  const d1 = new Date(d1Str);
  const d2 = new Date(d2Str);
  const timeDiff = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

// Simple deterministic hash
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export const gameEngine = {
  // Deterministic daily challenge based on today's date
  getDailyChallenge(dateStr: string): Challenge {
    const hash = hashString(dateStr);
    const index = hash % dailyChallengePool.length;
    return dailyChallengePool[index];
  },

  // Generates a random challenge from a specific pack or all packs
  rollRandomChallenge(currentRandomId?: string, packFilter?: ChallengePack): Challenge {
    let pool = packFilter ? allChallenges.filter(c => c.pack === packFilter) : dailyChallengePool;
    
    // Avoid picking the same challenge if possible
    let filteredPool = pool.filter(c => c.id !== currentRandomId);
    if (filteredPool.length === 0) {
      filteredPool = pool;
    }
    
    const index = Math.floor(Math.random() * filteredPool.length);
    return filteredPool[index];
  },

  // Update streak status
  auditStreak(streak: StreakData, lastCompletedDate: string | null): StreakData {
    const today = getTodayString();
    
    if (!lastCompletedDate) {
      return {
        ...streak,
        currentStreak: 0,
        lastCompletedDate: null
      };
    }
    
    // If last completed date was today or yesterday, streak is preserved.
    // If last completed date was before yesterday, the streak resets to 0 (since they missed a calendar day)
    const diff = getDaysDifference(lastCompletedDate, today);
    if (lastCompletedDate !== today && diff > 1) {
      return {
        ...streak,
        currentStreak: 0
      };
    }
    
    return streak;
  },

  // Process a daily challenge completion
  completeDailyChallenge(todayStr: string, streak: StreakData): { newStreak: StreakData, streakIncremented: boolean } {
    let current = streak.currentStreak;
    let longest = streak.longestStreak;
    const history = [...streak.streakHistory];
    let incremented = false;

    if (streak.lastCompletedDate !== todayStr) {
      // Completed daily challenge today for the first time
      const yesterday = getYesterdayString();
      
      if (streak.lastCompletedDate === yesterday) {
        current += 1;
      } else {
        // Reset or start new streak
        current = 1;
      }
      
      if (current > longest) {
        longest = current;
      }
      
      if (!history.includes(todayStr)) {
        history.push(todayStr);
      }
      
      incremented = true;
    }

    // Calculate consistency score
    // Let's count completed days relative to total days since installation
    const installDate = storageService.getInstallDate();
    const daysSinceInstall = Math.max(1, getDaysDifference(installDate, todayStr) + 1);
    const uniqueDaysCompleted = new Set(history).size;
    const consistency = Math.round((uniqueDaysCompleted / daysSinceInstall) * 100);

    const newStreak: StreakData = {
      currentStreak: current,
      longestStreak: longest,
      lastCompletedDate: todayStr,
      streakHistory: history,
      missedDays: Math.max(0, daysSinceInstall - uniqueDaysCompleted),
      completionConsistency: Math.min(100, Math.max(0, consistency))
    };

    return {
      newStreak,
      streakIncremented: incremented
    };
  },

  // Ranks mapper
  getRelationshipRank(streak: number): { label: string, icon: string, description: string, nextMilestone: number } {
    if (streak >= 90) return { label: "Relationship Icons", icon: "🚀", description: "You are the ultimate relationship role models!", nextMilestone: 999 };
    if (streak >= 60) return { label: "Legendary Lovers", icon: "🏆", description: "Your commitment to connection is historic.", nextMilestone: 90 };
    if (streak >= 30) return { label: "Relationship Royalty", icon: "👑", description: "Bow down! A month of daily connection.", nextMilestone: 60 };
    if (streak >= 14) return { label: "Unbreakable Duo", icon: "💎", description: "Two weeks of consistency. You are lockstep.", nextMilestone: 30 };
    if (streak >= 7) return { label: "You Two Are On Fire", icon: "🔥", description: "One week streak! Keep the flame burning.", nextMilestone: 14 };
    if (streak >= 3) return { label: "Love Is Growing", icon: "🌱", description: "Three days active! The roots are settling.", nextMilestone: 7 };
    
    return { label: "Relationship Rookie", icon: "🐣", description: "Welcome! Complete challenges to grow your rank.", nextMilestone: 3 };
  },

  // Check achievements status
  checkAchievements(completed: CompletedChallenge[], streak: StreakData): { newlyUnlocked: string[], currentAchievements: string[] } {
    const currentUnlocked = storageService.getAchievements();
    const newlyUnlocked: string[] = [];
    
    const checkAndUnlock = (id: string) => {
      if (!currentUnlocked.includes(id) && !newlyUnlocked.includes(id)) {
        newlyUnlocked.push(id);
      }
    };

    const totalCount = completed.length;
    const dailyCount = completed.filter(c => c.type === 'daily').length;
    const randomCount = completed.filter(c => c.type === 'random').length;

    // 🥇 First Challenge Completed
    if (totalCount >= 1) checkAndUnlock("first_completed");

    // 🔥 7 Day Streak / Perfect Week
    if (streak.longestStreak >= 7) {
      checkAndUnlock("streak_7");
      checkAndUnlock("perfect_week");
    }

    // 💎 30 Day Streak / Perfect Month
    if (streak.longestStreak >= 30) {
      checkAndUnlock("streak_30");
      checkAndUnlock("perfect_month");
    }

    // 🎯 50 Challenges Completed
    if (totalCount >= 50) checkAndUnlock("completed_50");

    // 🎲 25 Random Challenges
    if (randomCount >= 25) checkAndUnlock("random_25");

    // 🌟 100 Total Challenges
    if (totalCount >= 100) checkAndUnlock("completed_100");

    // 💕 Completed New Relationship Pack (10 challenges)
    const nrCount = completed.filter(c => c.pack === 'new_relationship').length;
    if (nrCount >= 10) checkAndUnlock("pack_new_relationship");

    // 😂 Completed Silly Mode Pack (10 challenges)
    const smCount = completed.filter(c => c.pack === 'silly_mode').length;
    if (smCount >= 10) checkAndUnlock("pack_silly_mode");

    // 🙏 Completed Bible Challenge Pack (10 challenges)
    const bcCount = completed.filter(c => c.pack === 'bible_challenge').length;
    if (bcCount >= 10) checkAndUnlock("pack_bible_challenge");

    const currentAchievements = [...currentUnlocked, ...newlyUnlocked];
    
    return {
      newlyUnlocked,
      currentAchievements
    };
  },

  // Compiles overall statistics based on history
  recalculateStatistics(completed: CompletedChallenge[], randomRolls: number): Statistics {
    const stats: Statistics = {
      totalCompleted: completed.length,
      dailyCompleted: completed.filter(c => c.type === 'daily').length,
      randomCompleted: completed.filter(c => c.type === 'random').length,
      randomRolls,
      packCounts: {
        new_relationship: 0,
        deep_conversations: 0,
        silly_mode: 0,
        long_distance: 0,
        married_life: 0,
        spicy_mode: 0,
        bible_challenge: 0
      },
      difficultyCounts: {
        easy: 0,
        medium: 0,
        hard: 0
      }
    };

    completed.forEach(c => {
      if (stats.packCounts[c.pack] !== undefined) {
        stats.packCounts[c.pack] += 1;
      }
      if (stats.difficultyCounts[c.difficulty] !== undefined) {
        stats.difficultyCounts[c.difficulty] += 1;
      }
    });

    return stats;
  }
};
