import { useState, useEffect, useCallback } from "react";
import { 
  Challenge, 
  ChallengePack, 
  CompletedChallenge, 
  StreakData, 
  Statistics, 
  UserSettings, 
  DailyChallengeState 
} from "../types";
import { storageService } from "../services/storageService";
import { gameEngine, getTodayString } from "../services/gameEngine";
import { getAIResponse, AIResponse } from "../data/aiResponses";
import { soundEffects } from "../utils/soundHelpers";

export function useAppState() {
  const [userName, setUserNameState] = useState<string>("");
  const [partnerName, setPartnerNameState] = useState<string>("");
  const [settings, setSettingsState] = useState<UserSettings>({
    userName: "",
    partnerName: "",
    soundEnabled: true,
    animationsEnabled: true
  });
  const [dailyChallenge, setDailyChallengeState] = useState<DailyChallengeState | null>(null);
  const [randomChallenge, setRandomChallengeState] = useState<Challenge | null>(null);
  const [completedChallenges, setCompletedChallengesState] = useState<CompletedChallenge[]>([]);
  const [streakData, setStreakDataState] = useState<StreakData>({
    currentStreak: 0,
    longestStreak: 0,
    lastCompletedDate: null,
    streakHistory: [],
    missedDays: 0,
    completionConsistency: 100
  });
  const [achievements, setAchievementsState] = useState<string[]>([]);
  const [statistics, setStatisticsState] = useState<Statistics>({
    totalCompleted: 0,
    dailyCompleted: 0,
    randomCompleted: 0,
    randomRolls: 0,
    packCounts: {
      new_relationship: 0,
      deep_conversations: 0,
      silly_mode: 0,
      long_distance: 0,
      married_life: 0,
      spicy_mode: 0,
      bible_challenge: 0
    },
    difficultyCounts: { easy: 0, medium: 0, hard: 0 }
  });
  const [isLoaded, setIsLoaded] = useState(false);
  const [isRolling, setIsRolling] = useState(false);
  const [rollingPack, setRollingPack] = useState<ChallengePack | undefined>(undefined);

  // Sync state with localStorage on startup
  useEffect(() => {
    const uName = storageService.getUserName();
    const pName = storageService.getPartnerName();
    const sets = storageService.getSettings();
    const streak = storageService.getStreakData();
    const history = storageService.getCompletedChallenges();
    const achs = storageService.getAchievements();
    const rand = storageService.getRandomChallenge();
    const stats = storageService.getStatistics();
    
    setUserNameState(uName);
    setPartnerNameState(pName);
    setSettingsState(sets);
    setCompletedChallengesState(history);
    setAchievementsState(achs);
    setRandomChallengeState(rand);

    // Audit and refresh streak and daily challenge for the current date
    const todayStr = getTodayString();
    
    // Check if streak is active (reset if a full calendar day was missed)
    const auditedStreak = gameEngine.auditStreak(streak, streak.lastCompletedDate);
    
    // Load daily challenge state
    let dailyState = storageService.getDailyChallengeState();
    
    const allowedDailyPacks = ["new_relationship", "deep_conversations", "silly_mode"];
    
    // If daily challenge is for a past date or is from a pack that is not allowed for daily challenges, initialize today's daily challenge
    if (!dailyState || dailyState.date !== todayStr || !allowedDailyPacks.includes(dailyState.challenge.pack)) {
      const todayChallenge = gameEngine.getDailyChallenge(todayStr);
      
      // Check if this challenge was already completed in history for today's date
      // (safety check if app state was out of sync)
      const alreadyCompleted = history.some(
        c => c.id === todayChallenge.id && c.type === 'daily' && c.completionDate === todayStr
      );

      dailyState = {
        challenge: todayChallenge,
        date: todayStr,
        completed: alreadyCompleted
      };
      
      storageService.setDailyChallengeState(dailyState);
    }
    
    // Recalculate stats and check achievements to keep local caches consistent
    const recalculatedStats = gameEngine.recalculateStatistics(history, stats.randomRolls);
    
    setStreakDataState(auditedStreak);
    setDailyChallengeState(dailyState);
    setStatisticsState(recalculatedStats);
    
    storageService.setStreakData(auditedStreak);
    storageService.setStatistics(recalculatedStats);
    
    setIsLoaded(true);
  }, []);

  // Update User Name
  const setUserName = useCallback((name: string) => {
    storageService.setUserName(name);
    setUserNameState(name);
  }, []);

  // Update Partner Name
  const setPartnerName = useCallback((name: string) => {
    storageService.setPartnerName(name);
    setPartnerNameState(name);
  }, []);

  // Update User Settings
  const updateSettings = useCallback((newSettings: Partial<UserSettings>) => {
    setSettingsState(prev => {
      const updated = { ...prev, ...newSettings };
      storageService.setSettings(updated);
      return updated;
    });
  }, []);

  // Roll a new random challenge
  const rollRandomChallenge = useCallback((packFilter?: ChallengePack) => {
    setIsRolling(true);
    setRollingPack(packFilter);
    
    if (settings.soundEnabled) {
      soundEffects.playDiceRoll();
    }

    setTimeout(() => {
      const currentId = randomChallenge?.id;
      const rolled = gameEngine.rollRandomChallenge(currentId, packFilter);
      
      // Update stats rolls count
      setStatisticsState(prev => {
        const updated = {
          ...prev,
          randomRolls: prev.randomRolls + 1
        };
        storageService.setStatistics(updated);
        return updated;
      });

      storageService.setRandomChallenge(rolled);
      setRandomChallengeState(rolled);
      setIsRolling(false);
      setRollingPack(undefined);
    }, 1200);
  }, [randomChallenge, settings.soundEnabled]);

  // Complete a challenge
  const completeChallenge = useCallback((
    challenge: Challenge, 
    type: 'daily' | 'random'
  ): { newlyUnlockedAchievements: string[], aiComment: AIResponse } => {
    const todayStr = getTodayString();
    const timestamp = Date.now();
    
    // Retrieve previous comments to avoid duplicates
    const history = storageService.getCompletedChallenges();
    const lastCommentCategory = history[history.length - 1]?.aiComment?.category;
    const aiComment = getAIResponse(lastCommentCategory);
    
    // Sound FX
    if (settings.soundEnabled) {
      soundEffects.playComplete();
    }

    // 1. Compile completed challenge object
    const completedItem: CompletedChallenge = {
      id: challenge.id,
      text: challenge.text,
      pack: challenge.pack,
      difficulty: challenge.difficulty,
      type,
      completionDate: todayStr,
      completionTimestamp: timestamp,
      aiComment
    };

    // Update completed list state & storage
    const updatedHistory = [...history, completedItem];
    storageService.setCompletedChallenges(updatedHistory);
    setCompletedChallengesState(updatedHistory);

    // 2. Daily Streak Logic
    let currentStreakData = { ...streakData };
    let streakIncremented = false;

    if (type === 'daily') {
      const result = gameEngine.completeDailyChallenge(todayStr, streakData);
      currentStreakData = result.newStreak;
      streakIncremented = result.streakIncremented;
      
      // Update Daily State
      const updatedDailyState: DailyChallengeState = {
        challenge,
        date: todayStr,
        completed: true
      };
      storageService.setDailyChallengeState(updatedDailyState);
      setDailyChallengeState(updatedDailyState);
    }
    
    setStreakDataState(currentStreakData);
    storageService.setStreakData(currentStreakData);

    // 3. Stats Recalculation
    const currentStats = storageService.getStatistics();
    const updatedStats = gameEngine.recalculateStatistics(updatedHistory, currentStats.randomRolls);
    setStatisticsState(updatedStats);
    storageService.setStatistics(updatedStats);

    // 4. Achievement Verification
    const achievementsResult = gameEngine.checkAchievements(updatedHistory, currentStreakData);
    
    if (achievementsResult.newlyUnlocked.length > 0) {
      storageService.setAchievements(achievementsResult.currentAchievements);
      setAchievementsState(achievementsResult.currentAchievements);
      
      // Play achievement sound
      if (settings.soundEnabled) {
        setTimeout(() => {
          soundEffects.playAchievement();
        }, 1200);
      }
    }

    // Clear random challenge if it was completed
    if (type === 'random' && randomChallenge?.id === challenge.id) {
      storageService.setRandomChallenge(null);
      setRandomChallengeState(null);
    }

    return {
      newlyUnlockedAchievements: achievementsResult.newlyUnlocked,
      aiComment
    };
  }, [streakData, randomChallenge, settings.soundEnabled]);

  // Reset current streak manually (settings)
  const resetStreak = useCallback(() => {
    const resetData: StreakData = {
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      streakHistory: [],
      missedDays: 0,
      completionConsistency: 100
    };
    storageService.setStreakData(resetData);
    setStreakDataState(resetData);
    
    // Also reset completed daily challenges status for today
    const dailyState = storageService.getDailyChallengeState();
    if (dailyState) {
      const resetDaily = { ...dailyState, completed: false };
      storageService.setDailyChallengeState(resetDaily);
      setDailyChallengeState(resetDaily);
    }
  }, []);

  // Clear completed history
  const clearHistory = useCallback(() => {
    storageService.setCompletedChallenges([]);
    setCompletedChallengesState([]);
    
    // Clear achievements & stats
    storageService.setAchievements([]);
    setAchievementsState([]);
    
    const resetStats: Statistics = {
      totalCompleted: 0,
      dailyCompleted: 0,
      randomCompleted: 0,
      randomRolls: 0,
      packCounts: {
        new_relationship: 0,
        deep_conversations: 0,
        silly_mode: 0,
        long_distance: 0,
        married_life: 0,
        spicy_mode: 0,
        bible_challenge: 0
      },
      difficultyCounts: { easy: 0, medium: 0, hard: 0 }
    };
    storageService.setStatistics(resetStats);
    setStatisticsState(resetStats);

    const resetStreakData: StreakData = {
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      streakHistory: [],
      missedDays: 0,
      completionConsistency: 100
    };
    storageService.setStreakData(resetStreakData);
    setStreakDataState(resetStreakData);
    
    const dailyState = storageService.getDailyChallengeState();
    if (dailyState) {
      const resetDaily = { ...dailyState, completed: false };
      storageService.setDailyChallengeState(resetDaily);
      setDailyChallengeState(resetDaily);
    }
  }, []);

  // Full reset
  const resetApp = useCallback(() => {
    storageService.clearAllData();
    setUserNameState("");
    setPartnerNameState("");
    setSettingsState({
      userName: "",
      partnerName: "",
      soundEnabled: true,
      animationsEnabled: true
    });
    setDailyChallengeState(null);
    setRandomChallengeState(null);
    setCompletedChallengesState([]);
    setStreakDataState({
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      streakHistory: [],
      missedDays: 0,
      completionConsistency: 100
    });
    setAchievementsState([]);
    setStatisticsState({
      totalCompleted: 0,
      dailyCompleted: 0,
      randomCompleted: 0,
      randomRolls: 0,
      packCounts: {
        new_relationship: 0,
        deep_conversations: 0,
        silly_mode: 0,
        long_distance: 0,
        married_life: 0,
        spicy_mode: 0,
        bible_challenge: 0
      },
      difficultyCounts: { easy: 0, medium: 0, hard: 0 }
    });
  }, []);

  // Export
  const exportData = useCallback(() => {
    return storageService.exportData();
  }, []);

  // Import
  const importData = useCallback((json: string): boolean => {
    const success = storageService.importData(json);
    if (success) {
      // Reload states
      setUserNameState(storageService.getUserName());
      setPartnerNameState(storageService.getPartnerName());
      setSettingsState(storageService.getSettings());
      setDailyChallengeState(storageService.getDailyChallengeState());
      setRandomChallengeState(storageService.getRandomChallenge());
      setCompletedChallengesState(storageService.getCompletedChallenges());
      setStreakDataState(storageService.getStreakData());
      setAchievementsState(storageService.getAchievements());
      setStatisticsState(storageService.getStatistics());
    }
    return success;
  }, []);

  return {
    isLoaded,
    userName,
    partnerName,
    settings,
    dailyChallenge,
    randomChallenge,
    completedChallenges,
    streakData,
    achievements,
    statistics,
    setUserName,
    setPartnerName,
    updateSettings,
    rollRandomChallenge,
    completeChallenge,
    resetStreak,
    clearHistory,
    resetApp,
    exportData,
    importData,
    isRolling,
    rollingPack
  };
}
