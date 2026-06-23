import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Heart, Sun, Dices, Flame } from "lucide-react";
import { soundEffects } from "../utils/soundHelpers";
import logoImg from "../assets/logo.png";

interface WelcomeProps {
  onStart: (userName: string, partnerName: string) => void;
  soundEnabled: boolean;
}

export const Welcome: React.FC<WelcomeProps> = ({ onStart, soundEnabled }) => {
  const [userName, setUserName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [showInput, setShowInput] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;

    if (soundEnabled) {
      soundEffects.playClick();
    }
    onStart(userName.trim(), partnerName.trim());
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-gradient-to-b from-rose-50 via-white to-rose-50">
      {/* Sparkles background */}
      <div className="absolute top-10 left-10 opacity-20 text-romantic-love text-2xl animate-pulse">✨</div>
      <div className="absolute bottom-20 right-10 opacity-20 text-romantic-love text-2xl animate-pulse">✨</div>

      <div className="w-full max-w-sm text-center">
        {/* Animated Brand Logo */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="mx-auto w-24 h-24 rounded-3xl overflow-hidden shadow-romantic mb-6 border-4 border-white"
        >
          <img src={logoImg} alt="Challenge Me Logo" className="w-full h-full object-cover" />
        </motion.div>

        {/* Text Headers */}
        <h1 className="text-3xl font-black text-neutral-800 tracking-tight mb-2 flex items-center justify-center gap-1.5">
          Challenge Me <Heart size={28} className="text-romantic-love fill-romantic-love" />
        </h1>
        <p className="text-sm font-semibold text-neutral-500 max-w-[280px] mx-auto mb-8">
          Small challenges. Stronger relationships.
        </p>

        {/* Polaroid Input Container */}
        {/* Polaroid Input Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-premium glass-panel text-left mb-6 min-h-[290px] flex flex-col justify-center"
        >
          <AnimatePresence mode="wait">
            {!showInput ? (
              <motion.div
                key="desc"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-3">
                  <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest text-center border-b border-neutral-50 pb-2">
                    How To Play
                  </h3>
                  <ul className="text-xs font-semibold text-neutral-600 space-y-3.5 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <Sun size={15} className="text-amber-500 fill-amber-500/10 shrink-0 mt-0.5" />
                      <span><strong>Daily Quest:</strong> Complete one special shared challenge together each calendar day.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Dices size={15} className="text-indigo-500 shrink-0 mt-0.5" />
                      <span><strong>Roll Random:</strong> Pick any theme (Silly, Spicy, Deep, etc.) and roll the dice for a prompt.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Flame size={15} className="text-orange-500 fill-orange-500/10 shrink-0 mt-0.5" />
                      <span><strong>Streak &amp; Badges:</strong> Build consistency streaks, unlock achievements, and level up your Rank.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Sparkles size={15} className="text-rose-500 shrink-0 mt-0.5" />
                      <span><strong>AI Coach:</strong> Get supportive, coaching, or playful comments back after every completion.</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) {
                      soundEffects.playClick();
                    }
                    setShowInput(true);
                  }}
                  className="iso-button-primary w-full flex items-center justify-center gap-2 py-3.5 text-sm"
                >
                  <span>Play Game</span>
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="user-name" className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1 text-center">
                        Enter Your Name
                      </label>
                      <input
                        id="user-name"
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="e.g. Sarah..."
                        className="w-full bg-neutral-50 border-2 border-neutral-100 focus:border-romantic-love outline-none rounded-2xl py-3 px-4 text-xs font-bold text-neutral-800 placeholder-neutral-400 transition-colors focus:bg-white text-center"
                        autoComplete="off"
                        maxLength={20}
                        required
                        autoFocus
                      />
                    </div>

                    <div>
                      <label htmlFor="partner-name" className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1 text-center">
                        Enter Partner's Name <span className="text-[9px] font-normal text-neutral-400 lowercase">(optional)</span>
                      </label>
                      <input
                        id="partner-name"
                        type="text"
                        value={partnerName}
                        onChange={(e) => setPartnerName(e.target.value)}
                        placeholder="e.g. David..."
                        className="w-full bg-neutral-50 border-2 border-neutral-100 focus:border-romantic-love outline-none rounded-2xl py-3 px-4 text-xs font-bold text-neutral-800 placeholder-neutral-400 transition-colors focus:bg-white text-center"
                        autoComplete="off"
                        maxLength={20}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!userName.trim()}
                    className={`iso-button-primary w-full flex items-center justify-center gap-2 py-3.5 text-sm ${
                      !userName.trim() ? "opacity-50 pointer-events-none" : ""
                    }`}
                  >
                    <span>Start Playing</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer Credit */}
        <div className="flex items-center justify-center gap-1 text-[11px] text-neutral-400 font-semibold mt-4">
          <Sparkles size={12} className="text-romantic-love" />
          <span>No accounts. 100% private &amp; local data.</span>
        </div>
      </div>
    </div>
  );
};
