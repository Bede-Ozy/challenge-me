import React from "react";
import { Egg, Leaf, Flame, Gem, Crown, Trophy, Rocket } from "lucide-react";

interface RankIconProps {
  label: string;
  size?: number;
  className?: string;
}

export const RankIcon: React.FC<RankIconProps> = ({ label, size = 32, className = "" }) => {
  switch (label) {
    case "Relationship Rookie":
      return <Egg size={size} className={`text-neutral-400 fill-neutral-100 ${className}`} />;
    case "Love Is Growing":
      return <Leaf size={size} className={`text-emerald-500 fill-emerald-100 ${className}`} />;
    case "You Two Are On Fire":
      return <Flame size={size} className={`text-orange-500 fill-orange-100 ${className}`} />;
    case "Unbreakable Duo":
      return <Gem size={size} className={`text-sky-500 fill-sky-100 ${className}`} />;
    case "Relationship Royalty":
      return <Crown size={size} className={`text-amber-500 fill-amber-100 ${className}`} />;
    case "Legendary Lovers":
      return <Trophy size={size} className={`text-yellow-500 fill-yellow-100 ${className}`} />;
    case "Relationship Icons":
      return <Rocket size={size} className={`text-romantic-love fill-rose-100 ${className}`} />;
    default:
      return <Egg size={size} className={`text-neutral-400 ${className}`} />;
  }
};
