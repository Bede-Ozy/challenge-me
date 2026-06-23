import React from "react";
import { Compass, Play, CheckCircle } from "lucide-react";
import { ChallengePack, CompletedChallenge, Challenge } from "../types";
import { packsMap } from "../services/gameEngine";
import { soundEffects } from "../utils/soundHelpers";
import { PackIcon } from "../components/PackIcon";

interface PacksPageProps {
  completedChallenges: CompletedChallenge[];
  onRollFromPack: (pack: ChallengePack) => void;
  setCurrentTab: (tab: string) => void;
  soundEnabled: boolean;
}

interface PackCardDef {
  id: ChallengePack;
  name: string;
  description: string;
  icon: string;
  colorClass: string;
  btnShadow: string;
}

export const PacksPage: React.FC<PacksPageProps> = ({
  completedChallenges,
  onRollFromPack,
  setCurrentTab,
  soundEnabled
}) => {
  const packList: PackCardDef[] = [
    {
      id: "new_relationship",
      name: "New Relationship",
      description: "Lighthearted, beginner-friendly prompts for starting out.",
      icon: "💕",
      colorClass: "bg-gradient-to-tr from-pink-500 to-rose-400 text-white",
      btnShadow: "shadow-[0_4px_0_0_#be123c]"
    },
    {
      id: "deep_conversations",
      name: "Deep Conversations",
      description: "Discuss meaningful values, secret dreams, and explore fears.",
      icon: "🎯",
      colorClass: "bg-gradient-to-tr from-sky-500 to-indigo-400 text-white",
      btnShadow: "shadow-[0_4px_0_0_#0369a1]"
    },
    {
      id: "silly_mode",
      name: "Silly Mode",
      description: "Speak in movie quotes, draw faces, and tell goofy jokes.",
      icon: "😂",
      colorClass: "bg-gradient-to-tr from-amber-400 to-orange-400 text-white",
      btnShadow: "shadow-[0_4px_0_0_#c2410c]"
    },
    {
      id: "long_distance",
      name: "Long Distance",
      description: "Strengthen connection across miles with digital connections.",
      icon: "✈️",
      colorClass: "bg-gradient-to-tr from-purple-500 to-indigo-400 text-white",
      btnShadow: "shadow-[0_4px_0_0_#6d28d9]"
    },
    {
      id: "married_life",
      name: "Married Life",
      description: "Small appreciations, goal discussions, and chore swaps.",
      icon: "💍",
      colorClass: "bg-gradient-to-tr from-teal-500 to-emerald-400 text-white",
      btnShadow: "shadow-[0_4px_0_0_#0f766e]"
    },
    {
      id: "bible_challenge",
      name: "Bible Challenge",
      description: "Reflect on scriptures and pray together to strengthen your spiritual bond.",
      icon: "🙏",
      colorClass: "bg-gradient-to-tr from-emerald-500 to-teal-400 text-white",
      btnShadow: "shadow-[0_4px_0_0_#047857]"
    },
    {
      id: "spicy_mode",
      name: "Spicy Mode",
      description: "Flirty compliments and romantic date plans (relationship-safe).",
      icon: "🔥",
      colorClass: "bg-gradient-to-tr from-red-500 to-rose-500 text-white",
      btnShadow: "shadow-[0_4px_0_0_#9f1239]"
    }
  ];

  const handleRollFromPack = (packId: ChallengePack) => {
    if (soundEnabled) {
      soundEffects.playDiceRoll();
    }
    onRollFromPack(packId);
    setCurrentTab("dashboard");
  };

  return (
    <div className="pb-24 pt-4 px-4 w-full max-w-lg md:max-w-6xl lg:max-w-7xl xl:max-w-[1400px] md:px-8 md:py-8 mx-auto space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-black text-neutral-800 tracking-tight flex items-center gap-2">
          <Compass className="text-romantic-love" size={24} />
          Challenge Packs
        </h2>
        <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
          Pick a theme and spark matching connection
        </p>
      </div>

      {/* Responsive Grid of Packs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packList.map((pack) => {
          const packData = packsMap[pack.id];
          const totalInPack = packData.challenges.length;
          
          // Get unique completed challenge ids for this pack
          const completedInPack = new Set(
            completedChallenges
              .filter((c) => c.pack === pack.id)
              .map((c) => c.id)
          ).size;
          
          const completionPercentage = Math.round((completedInPack / totalInPack) * 100);

          return (
            <div
              key={pack.id}
              className="bg-white rounded-3xl border border-neutral-100 shadow-premium glass-panel overflow-hidden p-5 flex flex-col justify-between space-y-4 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              {/* Top Row: Title, Icon, Desc */}
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center justify-center shrink-0 shadow-sm">
                  <PackIcon pack={pack.id} size={30} />
                </div>
                <div>
                  <h3 className="font-black text-neutral-800 text-base leading-none">
                    {pack.name}
                  </h3>
                  <p className="text-xs text-neutral-500 font-medium leading-relaxed mt-1.5">
                    {pack.description}
                  </p>
                </div>
              </div>

              {/* Progress Tracker */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-black text-neutral-400 uppercase tracking-wider">
                  <span>Progress</span>
                  <span className="flex items-center gap-1">
                    {completedInPack === totalInPack && (
                      <CheckCircle size={10} className="text-emerald-500" />
                    )}
                    {completedInPack} / {totalInPack} ({completionPercentage}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${
                      pack.id === "new_relationship" ? "from-pink-400 to-rose-400" :
                      pack.id === "deep_conversations" ? "from-sky-400 to-indigo-400" :
                      pack.id === "silly_mode" ? "from-amber-400 to-orange-400" :
                      pack.id === "long_distance" ? "from-purple-400 to-indigo-400" :
                      pack.id === "married_life" ? "from-teal-400 to-emerald-400" :
                      pack.id === "bible_challenge" ? "from-emerald-400 to-teal-400" :
                      "from-red-400 to-rose-400"
                    }`}
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleRollFromPack(pack.id)}
                className="w-full relative translate-y-0 active:translate-y-[2px] transition-all bg-gradient-to-br from-neutral-800 to-neutral-900 hover:from-neutral-900 hover:to-black text-white font-bold py-2.5 px-4 rounded-2xl shadow-[0_3px_0_0_#404040] active:shadow-[0_1px_0_0_#404040] text-center text-xs flex items-center justify-center gap-1.5"
              >
                <Play size={12} fill="white" />
                <span>Roll From Pack</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
