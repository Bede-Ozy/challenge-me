export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'streak' | 'completed' | 'pack' | 'type';
  targetCount: number;
}

export const achievementList: AchievementDef[] = [
  {
    id: "first_completed",
    title: "First Spark completed 🥇",
    description: "Complete your very first challenge together.",
    icon: "🥇",
    category: "completed",
    targetCount: 1
  },
  {
    id: "streak_7",
    title: "On Fire 🔥",
    description: "Maintain a 7-day daily challenge streak.",
    icon: "🔥",
    category: "streak",
    targetCount: 7
  },
  {
    id: "streak_30",
    title: "Unstoppable Connection 💎",
    description: "Maintain a 30-day daily challenge streak.",
    icon: "💎",
    category: "streak",
    targetCount: 30
  },
  {
    id: "completed_50",
    title: "Relationship Builders 🎯",
    description: "Complete 50 challenges of any type.",
    icon: "🎯",
    category: "completed",
    targetCount: 50
  },
  {
    id: "random_25",
    title: "Dice Rollers 🎲",
    description: "Complete 25 random challenges.",
    icon: "🎲",
    category: "type",
    targetCount: 25
  },
  {
    id: "pack_new_relationship",
    title: "New Lovers 💕",
    description: "Complete 10 challenges from the New Relationship Pack.",
    icon: "💕",
    category: "pack",
    targetCount: 10
  },
  {
    id: "pack_silly_mode",
    title: "Goofy Duo 😂",
    description: "Complete 10 challenges from the Silly Mode Pack.",
    icon: "😂",
    category: "pack",
    targetCount: 10
  },
  {
    id: "pack_bible_challenge",
    title: "Faith Partners 🙏",
    description: "Complete 10 challenges from the Bible Challenge Pack.",
    icon: "🙏",
    category: "pack",
    targetCount: 10
  },
  {
    id: "perfect_week",
    title: "Perfect Week 🏆",
    description: "Complete daily challenges for 7 consecutive days.",
    icon: "🏆",
    category: "streak",
    targetCount: 7
  },
  {
    id: "perfect_month",
    title: "Perfect Month 👑",
    description: "Complete daily challenges for 30 consecutive days.",
    icon: "👑",
    category: "streak",
    targetCount: 30
  },
  {
    id: "completed_100",
    title: "Legendary Lovers 🌟",
    description: "Complete 100 total challenges.",
    icon: "🌟",
    category: "completed",
    targetCount: 100
  }
];
