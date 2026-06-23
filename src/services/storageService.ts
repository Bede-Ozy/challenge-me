import { 
  UserSettings, 
  DailyChallengeState, 
  CompletedChallenge, 
  StreakData, 
  Statistics,
  Challenge,
  AppState
} from "../types";

const KEYS = {
  USER: "challenge_me_user",
  PARTNER: "challenge_me_partner",
  SETTINGS: "challenge_me_settings",
  DAILY_CHALLENGE: "challenge_me_daily_challenge",
  COMPLETED_CHALLENGES: "challenge_me_completed",
  STREAK_DATA: "challenge_me_streaks",
  ACHIEVEMENTS: "challenge_me_achievements",
  STATISTICS: "challenge_me_statistics",
  INSTALL_DATE: "challenge_me_install_date",
  RANDOM_CURRENT: "challenge_me_random_current"
};

const DEFAULT_SETTINGS: UserSettings = {
  userName: "",
  partnerName: "",
  soundEnabled: true,
  animationsEnabled: true
};

const DEFAULT_STREAK: StreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: null,
  streakHistory: [],
  missedDays: 0,
  completionConsistency: 100
};

const DEFAULT_STATS: Statistics = {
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
  difficultyCounts: {
    easy: 0,
    medium: 0,
    hard: 0
  }
};

export const storageService = {
  getUserName(): string {
    return localStorage.getItem(KEYS.USER) || "";
  },

  setUserName(name: string): void {
    localStorage.setItem(KEYS.USER, name.trim());
  },

  getPartnerName(): string {
    return localStorage.getItem(KEYS.PARTNER) || "";
  },

  setPartnerName(name: string): void {
    localStorage.setItem(KEYS.PARTNER, name.trim());
  },

  getSettings(): UserSettings {
    const raw = localStorage.getItem(KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  setSettings(settings: UserSettings): void {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  getDailyChallengeState(): DailyChallengeState | null {
    const raw = localStorage.getItem(KEYS.DAILY_CHALLENGE);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  setDailyChallengeState(state: DailyChallengeState | null): void {
    if (state === null) {
      localStorage.removeItem(KEYS.DAILY_CHALLENGE);
    } else {
      localStorage.setItem(KEYS.DAILY_CHALLENGE, JSON.stringify(state));
    }
  },

  getRandomChallenge(): Challenge | null {
    const raw = localStorage.getItem(KEYS.RANDOM_CURRENT);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  setRandomChallenge(challenge: Challenge | null): void {
    if (challenge === null) {
      localStorage.removeItem(KEYS.RANDOM_CURRENT);
    } else {
      localStorage.setItem(KEYS.RANDOM_CURRENT, JSON.stringify(challenge));
    }
  },

  getCompletedChallenges(): CompletedChallenge[] {
    const raw = localStorage.getItem(KEYS.COMPLETED_CHALLENGES);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  },

  setCompletedChallenges(history: CompletedChallenge[]): void {
    localStorage.setItem(KEYS.COMPLETED_CHALLENGES, JSON.stringify(history));
  },

  addCompletedChallenge(challenge: CompletedChallenge): void {
    const history = this.getCompletedChallenges();
    history.push(challenge);
    this.setCompletedChallenges(history);
  },

  getStreakData(): StreakData {
    const raw = localStorage.getItem(KEYS.STREAK_DATA);
    if (!raw) return DEFAULT_STREAK;
    try {
      return { ...DEFAULT_STREAK, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STREAK;
    }
  },

  setStreakData(data: StreakData): void {
    localStorage.setItem(KEYS.STREAK_DATA, JSON.stringify(data));
  },

  getAchievements(): string[] {
    const raw = localStorage.getItem(KEYS.ACHIEVEMENTS);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  },

  setAchievements(unlockedIds: string[]): void {
    localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(unlockedIds));
  },

  getStatistics(): Statistics {
    const raw = localStorage.getItem(KEYS.STATISTICS);
    if (!raw) return DEFAULT_STATS;
    try {
      return { ...DEFAULT_STATS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STATS;
    }
  },

  setStatistics(stats: Statistics): void {
    localStorage.setItem(KEYS.STATISTICS, JSON.stringify(stats));
  },

  getInstallDate(): string {
    let date = localStorage.getItem(KEYS.INSTALL_DATE);
    if (!date) {
      date = new Date().toISOString().split('T')[0];
      localStorage.setItem(KEYS.INSTALL_DATE, date);
    }
    return date;
  },

  setInstallDate(date: string): void {
    localStorage.setItem(KEYS.INSTALL_DATE, date);
  },

  // Export full AppState to JSON string
  exportData(): string {
    const data: AppState = {
      userName: this.getUserName(),
      partnerName: this.getPartnerName(),
      settings: this.getSettings(),
      dailyChallenge: this.getDailyChallengeState(),
      randomChallenge: this.getRandomChallenge(),
      completedChallenges: this.getCompletedChallenges(),
      streakData: this.getStreakData(),
      achievements: this.getAchievements(),
      statistics: this.getStatistics(),
      installDate: this.getInstallDate()
    };
    return JSON.stringify(data, null, 2);
  },

  // Import full AppState from JSON string
  importData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString) as Partial<AppState>;
      
      if (data.userName !== undefined) this.setUserName(data.userName);
      if (data.partnerName !== undefined) this.setPartnerName(data.partnerName);
      if (data.settings !== undefined) this.setSettings(data.settings);
      if (data.dailyChallenge !== undefined) this.setDailyChallengeState(data.dailyChallenge);
      if (data.randomChallenge !== undefined) this.setRandomChallenge(data.randomChallenge);
      if (data.completedChallenges !== undefined) this.setCompletedChallenges(data.completedChallenges);
      if (data.streakData !== undefined) this.setStreakData(data.streakData);
      if (data.achievements !== undefined) this.setAchievements(data.achievements);
      if (data.statistics !== undefined) this.setStatistics(data.statistics);
      if (data.installDate !== undefined) this.setInstallDate(data.installDate);
      
      return true;
    } catch (e) {
      console.error("Failed to import app data", e);
      return false;
    }
  },

  // Reset all application data
  clearAllData(): void {
    localStorage.removeItem(KEYS.USER);
    localStorage.removeItem(KEYS.PARTNER);
    localStorage.removeItem(KEYS.SETTINGS);
    localStorage.removeItem(KEYS.DAILY_CHALLENGE);
    localStorage.removeItem(KEYS.COMPLETED_CHALLENGES);
    localStorage.removeItem(KEYS.STREAK_DATA);
    localStorage.removeItem(KEYS.ACHIEVEMENTS);
    localStorage.removeItem(KEYS.STATISTICS);
    localStorage.removeItem(KEYS.INSTALL_DATE);
    localStorage.removeItem(KEYS.RANDOM_CURRENT);
  }
};
