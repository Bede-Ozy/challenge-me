import React from "react";
import { Heart, Target, Laugh, Plane, Gem, Flame, BookOpen } from "lucide-react";
import { ChallengePack } from "../types";

interface PackIconProps {
  pack?: ChallengePack;
  size?: number;
  className?: string;
}

export const PackIcon: React.FC<PackIconProps> = ({ pack, size = 24, className = "" }) => {
  if (!pack) {
    return <Heart size={size} className={`text-rose-500 fill-rose-500/10 ${className}`} />;
  }
  switch (pack) {
    case "new_relationship":
      return <Heart size={size} className={`text-pink-500 fill-pink-500/10 ${className}`} />;
    case "deep_conversations":
      return <Target size={size} className={`text-sky-500 ${className}`} />;
    case "silly_mode":
      return <Laugh size={size} className={`text-amber-500 ${className}`} />;
    case "long_distance":
      return <Plane size={size} className={`text-purple-500 ${className}`} />;
    case "married_life":
      return <Gem size={size} className={`text-teal-500 ${className}`} />;
    case "bible_challenge":
      return <BookOpen size={size} className={`text-emerald-500 ${className}`} />;
    case "spicy_mode":
      return <Flame size={size} className={`text-red-500 fill-red-500/10 ${className}`} />;
    default:
      return <Heart size={size} className={`text-rose-500 ${className}`} />;
  }
};
