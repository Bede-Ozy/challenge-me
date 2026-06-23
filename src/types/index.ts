export type ChallengePack =
  | "new_relationship"
  | "deep_conversations"
  | "silly_mode"
  | "long_distance"
  | "married_life"
  | "spicy_mode"
  | "bible_challenge";

export interface Challenge {
  id: string;
  pack: ChallengePack;
  difficulty: "easy" | "medium" | "hard";
  difficultyLabel: "Sooo Easy Baby 😘" | "I Bet You Can't Do This 😏" | "I Got You 😈";
  text: string;
}

export interface CompletedChallenge {
  id: string;
  text: string;
  pack: ChallengePack;
  difficulty: "easy" | "medium" | "hard";
  type: "daily" | "random";
  completionDate: string; // YYYY-MM-DD
  completionTimestamp: number;
  aiComment?: {
    text: string;
    category: string;
    categoryLabel: string;
  };
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null; // YYYY-MM-DD
  streakHistory: string[]; // dates of completed daily challenges
  missedDays: number;
  completionConsistency: number; // percentage of days completed since installation
}

export interface Statistics {
  totalCompleted: number;
  dailyCompleted: number;
  randomCompleted: number;
  randomRolls: number;
  packCounts: Record<ChallengePack, number>;
  difficultyCounts: Record<"easy" | "medium" | "hard", number>;
}

export interface UserSettings {
  userName: string;
  partnerName: string;
  soundEnabled: boolean;
  animationsEnabled: boolean;
}

export interface DailyChallengeState {
  challenge: Challenge;
  date: string; // YYYY-MM-DD
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: number;
  progress?: number; // 0 to 100
  targetCount?: number;
  currentCount?: number;
}

export interface AppState {
  userName: string;
  partnerName: string;
  settings: UserSettings;
  dailyChallenge: DailyChallengeState | null;
  randomChallenge: Challenge | null;
  completedChallenges: CompletedChallenge[];
  streakData: StreakData;
  achievements: string[]; // list of unlocked achievement IDs
  statistics: Statistics;
  installDate: string; // YYYY-MM-DD
}
