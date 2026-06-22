import React from "react";
import { Heart, Compass, BarChart2, History, Award, Settings } from "lucide-react";
import { soundEffects } from "../utils/soundHelpers";

interface NavigationBarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  unlockedAchievementsCount: number;
  soundEnabled: boolean;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  currentTab,
  setCurrentTab,
  unlockedAchievementsCount,
  soundEnabled
}) => {
  const tabs = [
    { id: "dashboard", label: "Play", icon: Heart },
    { id: "packs", label: "Packs", icon: Compass },
    { id: "stats", label: "Stats", icon: BarChart2 },
    { id: "history", label: "History", icon: History },
    { id: "achievements", label: "Badges", icon: Award, badge: unlockedAchievementsCount > 0 ? unlockedAchievementsCount : undefined },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleTabChange = (tabId: string) => {
    if (soundEnabled) {
      soundEffects.playClick();
    }
    setCurrentTab(tabId);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-neutral-100 shadow-[0_-5px_20px_rgba(0,0,0,0.03)] px-2 pb-safe-bottom md:fixed md:top-0 md:bottom-0 md:right-auto md:w-64 md:border-r md:border-t-0 md:bg-white md:shadow-[5px_0_20px_rgba(0,0,0,0.01)] md:px-4 md:py-8 md:flex md:flex-col md:h-screen md:pb-6">
      {/* Desktop Brand Logo */}
      <div className="hidden md:flex items-center gap-3 px-2 mb-8 select-none">
        <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-2xl shadow-sm border border-neutral-100 object-cover" />
        <div className="text-left">
          <h1 className="text-sm font-black text-neutral-800 leading-none">Challenge Me</h1>
          <span className="text-[9px] text-neutral-400 font-extrabold uppercase tracking-widest mt-1 block">Couples Game</span>
        </div>
      </div>

      <div className="max-w-lg mx-auto flex justify-between items-center py-2 h-16 md:flex-col md:h-auto md:w-full md:gap-2 md:items-start md:py-0 md:mx-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center relative py-1 text-center select-none btn-bounce md:flex-row md:justify-start md:items-center md:gap-3.5 md:py-3.5 md:px-4 md:w-full md:rounded-2xl md:transition-all ${
                isActive 
                  ? "md:bg-romantic-love/10 md:text-romantic-love" 
                  : "md:hover:bg-neutral-50 md:text-neutral-500"
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-all duration-300 md:p-0 md:bg-transparent md:scale-100 ${
                  isActive
                    ? "bg-romantic-love/10 text-romantic-love scale-110 md:text-romantic-love"
                    : "text-neutral-400 hover:text-neutral-600 md:text-neutral-400"
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              
              <span
                className={`text-[10px] font-bold mt-0.5 transition-colors duration-300 md:mt-0 md:text-xs md:font-extrabold ${
                  isActive ? "text-romantic-love md:text-romantic-love" : "text-neutral-400 md:text-neutral-500"
                }`}
              >
                {tab.label}
              </span>

              {tab.badge !== undefined && (
                <span className="absolute top-0 right-[22%] md:relative md:top-auto md:right-auto md:ml-auto bg-romantic-love text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white md:border-0 min-w-[16px] text-center shadow-sm">
                  {tab.badge}
                </span>
              )}

              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-romantic-love rounded-full md:left-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:w-[4px] md:h-6" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
