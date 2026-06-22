import React from "react";
import { BarChart2, Flame, Sparkles, Heart, Activity } from "lucide-react";
import { CompletedChallenge, Statistics, StreakData } from "../types";
import { packsMap } from "../services/gameEngine";

interface StatsPageProps {
  completedChallenges: CompletedChallenge[];
  statistics: Statistics;
  streakData: StreakData;
}

export const StatsPage: React.FC<StatsPageProps> = ({
  completedChallenges,
  statistics,
  streakData
}) => {
  // 1. Calculate weekly activity checkmarks (last 7 calendar days)
  const getRecent7Days = () => {
    const list = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      const label = d.toLocaleDateString(undefined, { weekday: 'short' });
      const completed = streakData.streakHistory.includes(dateStr);
      list.push({ label, completed, dateStr });
    }
    return list;
  };

  const recent7Days = getRecent7Days();

  // 2. Find most played pack
  const getMostPlayedPack = () => {
    let maxCount = -1;
    let maxPack: string | null = null;
    
    Object.entries(statistics.packCounts).forEach(([packKey, count]) => {
      if (count > maxCount) {
        maxCount = count;
        maxPack = packKey;
      }
    });

    if (maxCount === 0 || !maxPack) return "None Yet";
    return packsMap[maxPack as keyof typeof packsMap]?.name || "None Yet";
  };

  // 3. Setup bar chart heights
  const maxPackCount = Math.max(...Object.values(statistics.packCounts), 1);
  const packKeys = Object.keys(packsMap) as Array<keyof typeof packsMap>;

  const packColors: Record<string, string> = {
    new_relationship: "bg-pink-400",
    deep_conversations: "bg-sky-400",
    silly_mode: "bg-amber-400",
    long_distance: "bg-purple-400",
    married_life: "bg-teal-400",
    spicy_mode: "bg-red-400"
  };

  return (
    <div className="pb-24 pt-4 px-4 max-w-lg md:max-w-4xl md:px-0 md:py-8 mx-auto space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-black text-neutral-800 tracking-tight flex items-center gap-2">
          <BarChart2 className="text-romantic-love" size={24} />
          Your Statistics
        </h2>
        <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
          Measure consistency and relationship progress
        </p>
      </div>

      {/* Hero Stats Grid (3 columns on desktop) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* Large Counter */}
        <div className="col-span-2 md:col-span-1 bg-gradient-to-tr from-romantic-love to-pink-400 rounded-3xl p-6 text-white shadow-romantic flex flex-col justify-between min-h-[140px] relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 opacity-10 select-none">
            <Heart size={140} fill="white" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-white/80">Total Connection Sparks</span>
          <span className="text-5xl font-black">{statistics.totalCompleted}</span>
          <p className="text-xs text-white/70 font-semibold mt-2">
            You've completed {statistics.dailyCompleted} Daily and {statistics.randomCompleted} Random.
          </p>
        </div>

        {/* Small Widgets */}
        <div className="bg-white rounded-3xl p-4 border border-neutral-100 shadow-premium glass-panel flex flex-col justify-between min-h-[140px]">
          <div>
            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-wider">Consistency Score</span>
            <span className="text-3xl font-black text-neutral-800 mt-1 block">{streakData.completionConsistency}%</span>
          </div>
          <span className="text-[9px] text-neutral-400 font-medium leading-none">Days active vs installed</span>
        </div>

        <div className="bg-white rounded-3xl p-4 border border-neutral-100 shadow-premium glass-panel flex flex-col justify-between min-h-[140px] col-span-2 md:col-span-1">
          <div>
            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-wider">Most Played Pack</span>
            <span className="text-xl font-black text-neutral-800 mt-1.5 truncate leading-tight block">{getMostPlayedPack()}</span>
          </div>
          <span className="text-[9px] text-neutral-400 font-medium leading-none">Based on challenges done</span>
        </div>
      </div>

      {/* Two Columns Grid for Charts on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left Column: Weekly Tracker & Bar Charts */}
        <div className="space-y-6">
          {/* Weekly Activity Checklist (GitHub Commit style row) */}
          <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-3">
            <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <Activity size={12} className="text-romantic-love" />
              <span>Weekly Streak Tracker</span>
            </h3>
            
            <div className="flex justify-between items-center pt-2">
              {recent7Days.map((day) => (
                <div key={day.dateStr} className="flex flex-col items-center gap-1.5">
                  <span className="text-[9px] font-bold text-neutral-400 uppercase">{day.label}</span>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm shadow-sm transition-all duration-300 ${
                    day.completed 
                      ? "bg-gradient-to-tr from-amber-500 to-romantic-love text-white border-rose-100" 
                      : "bg-neutral-50 text-neutral-300 border-neutral-200"
                  }`}>
                    {day.completed ? <Flame size={14} fill="white" /> : "•"}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SVG Bar Chart: Completions by Pack */}
          <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-3">
            <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <span>Pack Comparisons</span>
            </h3>

            <div className="h-44 flex items-end justify-between pt-6 border-b border-neutral-100 pb-2">
              {packKeys.map((key) => {
                const count = statistics.packCounts[key] || 0;
                const percent = (count / maxPackCount) * 100;
                const packData = packsMap[key];

                return (
                  <div key={key} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                    {/* Count tooltip on hover */}
                    <div className="absolute bottom-[calc(100%+4px)] bg-neutral-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      {count}
                    </div>
                    
                    {/* SVG Bar */}
                    <div
                      className={`w-4 rounded-t-full transition-all duration-500 ${packColors[key]} ${
                        count === 0 ? "h-[2%] bg-neutral-100" : ""
                      }`}
                      style={{ height: count > 0 ? `${percent}%` : "4%" }}
                    />

                    {/* Emoji Label */}
                    <span className="text-base mt-2 select-none">{packData.icon}</span>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 pt-2 text-[10px] font-bold text-neutral-500">
              {packKeys.map((key) => {
                const packData = packsMap[key];
                return (
                  <div key={key} className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${packColors[key]}`} />
                    <span className="truncate">{packData.name}: {statistics.packCounts[key]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Difficulty Breakdowns */}
        <div className="space-y-6">
          {/* Horizontal Distributions: Difficulty Breakdown */}
          <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-4">
            <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest">
              Difficulty Distributions
            </h3>

            <div className="space-y-3">
              {/* Easy Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-black text-neutral-400 uppercase tracking-wider">
                  <span className="text-pink-500">Sooo Easy Baby 😘</span>
                  <span>{statistics.difficultyCounts.easy} Completed</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-pink-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${
                        statistics.totalCompleted > 0
                          ? (statistics.difficultyCounts.easy / statistics.totalCompleted) * 100
                          : 0
                      }%`
                    }}
                  />
                </div>
              </div>

              {/* Medium Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-black text-neutral-400 uppercase tracking-wider">
                  <span className="text-violet-500">I Bet You Can't Do This 😏</span>
                  <span>{statistics.difficultyCounts.medium} Completed</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${
                        statistics.totalCompleted > 0
                          ? (statistics.difficultyCounts.medium / statistics.totalCompleted) * 100
                          : 0
                      }%`
                    }}
                  />
                </div>
              </div>

              {/* Hard Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-black text-neutral-400 uppercase tracking-wider">
                  <span className="text-amber-500">I Got You 😈</span>
                  <span>{statistics.difficultyCounts.hard} Completed</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${
                        statistics.totalCompleted > 0
                          ? (statistics.difficultyCounts.hard / statistics.totalCompleted) * 100
                          : 0
                      }%`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
