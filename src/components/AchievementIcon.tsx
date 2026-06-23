import React from "react";
import { Award, Flame, Gem, Target, Dices, Heart, Laugh, Trophy, Crown, Sparkles, BookOpen } from "lucide-react";

interface AchievementIconProps {
  id: string;
  size?: number;
  className?: string;
}

export const AchievementIcon: React.FC<AchievementIconProps> = ({ id, size = 28, className = "" }) => {
  switch (id) {
    case "first_completed":
      return <Award size={size} className={className} />;
    case "streak_7":
    case "perfect_week":
      return <Flame size={size} className={className} />;
    case "streak_30":
    case "perfect_month":
      return <Gem size={size} className={className} />;
    case "completed_50":
      return <Target size={size} className={className} />;
    case "random_25":
      return <Dices size={size} className={className} />;
    case "pack_new_relationship":
      return <Heart size={size} className={className} />;
    case "pack_silly_mode":
      return <Laugh size={size} className={className} />;
    case "pack_bible_challenge":
      return <BookOpen size={size} className={className} />;
    case "completed_100":
      return <Sparkles size={size} className={className} />;
    default:
      return <Trophy size={size} className={className} />;
  }
};
