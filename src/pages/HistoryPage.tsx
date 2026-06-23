import React, { useState } from "react";
import { History, Search, SlidersHorizontal, Trash2 } from "lucide-react";
import { CompletedChallenge, ChallengePack } from "../types";
import { packsMap } from "../services/gameEngine";
import { PackIcon } from "../components/PackIcon";

interface HistoryPageProps {
  completedChallenges: CompletedChallenge[];
}

type SortOrder = "newest" | "oldest";

export const HistoryPage: React.FC<HistoryPageProps> = ({ completedChallenges }) => {
  const [search, setSearch] = useState("");
  const [packFilter, setPackFilter] = useState<string>("all");
  const [diffFilter, setDiffFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [showFilters, setShowFilters] = useState(false);

  // Filter & Sort completed history
  const filteredHistory = completedChallenges
    .filter((c) => {
      const matchSearch = c.text.toLowerCase().includes(search.toLowerCase());
      const matchPack = packFilter === "all" || c.pack === packFilter;
      const matchDiff = diffFilter === "all" || c.difficulty === diffFilter;
      return matchSearch && matchPack && matchDiff;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return b.completionTimestamp - a.completionTimestamp;
      } else {
        return a.completionTimestamp - b.completionTimestamp;
      }
    });

  const getDifficultyColor = (diff: "easy" | "medium" | "hard") => {
    switch (diff) {
      case "easy":
        return "bg-pink-100 text-pink-600 border-pink-200";
      case "medium":
        return "bg-violet-100 text-violet-600 border-violet-200";
      case "hard":
        return "bg-amber-100 text-amber-600 border-amber-200";
    }
  };

  return (
    <div className="pb-24 pt-4 px-4 w-full max-w-lg md:max-w-6xl lg:max-w-7xl xl:max-w-[1400px] md:px-8 md:py-8 mx-auto space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-black text-neutral-800 tracking-tight flex items-center gap-2">
          <History className="text-romantic-love" size={24} />
          Challenge History
        </h2>
        <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
          View all completed connection moments
        </p>
      </div>

      {/* Search & Toggle Filters */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search challenges..."
            className="w-full bg-white border-2 border-neutral-100 focus:border-romantic-love outline-none rounded-2xl py-3 pl-11 pr-4 text-xs font-bold text-neutral-800 placeholder-neutral-400 transition-colors shadow-sm"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`p-3 rounded-2xl border-2 transition-all shadow-sm ${
            showFilters || packFilter !== "all" || diffFilter !== "all" || sortOrder !== "newest"
              ? "bg-rose-50 border-romantic-love/30 text-romantic-love"
              : "bg-white border-neutral-100 text-neutral-400"
          }`}
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* Advanced Filters Drawer */}
      {showFilters && (
        <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-4 animate-pop-in">
          <div className="grid grid-cols-2 gap-4">
            {/* Pack Filter */}
            <div>
              <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">
                Pack Category
              </label>
              <select
                value={packFilter}
                onChange={(e) => setPackFilter(e.target.value)}
                className="w-full bg-neutral-50 border-2 border-neutral-100 rounded-xl py-2 px-3 text-xs font-bold text-neutral-700 outline-none focus:border-romantic-love"
              >
                <option value="all">All Packs</option>
                <option value="new_relationship">New Relationship</option>
                <option value="deep_conversations">Deep Conversations</option>
                <option value="silly_mode">Silly Mode</option>
                <option value="long_distance">Long Distance</option>
                <option value="married_life">Married Life</option>
                <option value="bible_challenge">Bible Challenge</option>
                <option value="spicy_mode">Spicy Mode</option>
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">
                Difficulty
              </label>
              <select
                value={diffFilter}
                onChange={(e) => setDiffFilter(e.target.value)}
                className="w-full bg-neutral-50 border-2 border-neutral-100 rounded-xl py-2 px-3 text-xs font-bold text-neutral-700 outline-none focus:border-romantic-love"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            {/* Sort Order */}
            <div className="col-span-2">
              <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">
                Sort Order
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSortOrder("newest")}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl border-2 transition-all ${
                    sortOrder === "newest"
                      ? "bg-romantic-love/10 border-romantic-love text-romantic-love"
                      : "bg-neutral-50 border-neutral-100 text-neutral-500"
                  }`}
                >
                  Newest Completed
                </button>
                <button
                  onClick={() => setSortOrder("oldest")}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl border-2 transition-all ${
                    sortOrder === "oldest"
                      ? "bg-romantic-love/10 border-romantic-love text-romantic-love"
                      : "bg-neutral-50 border-neutral-100 text-neutral-500"
                  }`}
                >
                  Oldest Completed
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* History Items list (Grid on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((item) => {
            const packData = packsMap[item.pack] || { name: "Special Pack", icon: "💕" };
            return (
              <div
                key={`${item.id}-${item.completionTimestamp}`}
                className="bg-white rounded-3xl border border-neutral-100 shadow-premium p-5 glass-panel relative overflow-hidden flex flex-col gap-3"
              >
                {/* Meta details */}
                <div className="flex justify-between items-center text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    <PackIcon pack={item.pack} size={12} />
                    <span className="truncate max-w-[120px]">{packData.name}</span>
                    <span>•</span>
                    <span className={item.type === 'daily' ? 'text-rose-500 font-extrabold' : 'text-indigo-500 font-extrabold'}>
                      {item.type === 'daily' ? 'Daily' : 'Random'}
                    </span>
                  </div>
                  <span>
                    {new Date(item.completionTimestamp).toLocaleDateString(undefined, { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>

                {/* Challenge Text */}
                <p className="text-sm font-bold text-neutral-800 leading-snug">
                  "{item.text}"
                </p>

                {/* AI Coach Response Bubble (if exist) */}
                {item.aiComment && (
                  <div className="text-[11px] text-neutral-600 bg-neutral-50 border border-neutral-100/50 rounded-2xl p-3 leading-relaxed relative">
                    <span className="font-extrabold text-romantic-love block mb-1 uppercase tracking-wide text-[9px]">
                      {item.aiComment.categoryLabel} Feedback:
                    </span>
                    "{item.aiComment.text}"
                  </div>
                )}

                {/* Badges footer row */}
                <div className="flex justify-between items-center border-t border-neutral-100 pt-2.5 mt-1">
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${getDifficultyColor(item.difficulty)}`}>
                    {item.difficulty === 'easy' ? 'Easy' : item.difficulty === 'medium' ? 'Medium' : 'Hard'}
                  </span>
                  
                  <span className="text-[9px] text-neutral-400 font-bold">
                    {new Date(item.completionTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-3xl border border-neutral-100 shadow-premium p-8 text-center text-xs text-neutral-500 font-semibold glass-panel">
            No matching completed challenges found. Completed challenges will appear here!
          </div>
        )}
      </div>
    </div>
  );
};
