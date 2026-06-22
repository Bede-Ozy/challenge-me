import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { soundEffects } from "../utils/soundHelpers";
import logoImg from "../assets/logo.png";

interface WelcomeProps {
  onStart: (partnerName: string) => void;
  soundEnabled: boolean;
}

export const Welcome: React.FC<WelcomeProps> = ({ onStart, soundEnabled }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (soundEnabled) {
      soundEffects.playClick();
    }
    onStart(name.trim());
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
        <h1 className="text-3xl font-black text-neutral-800 tracking-tight mb-2">
          Challenge Me <span className="text-romantic-love">❤️</span>
        </h1>
        <p className="text-sm font-semibold text-neutral-500 max-w-[280px] mx-auto mb-8">
          Small challenges. Stronger relationships.
        </p>

        {/* Polaroid Input Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-premium glass-panel text-left mb-6"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="partner-name" className="block text-xs font-black text-neutral-400 uppercase tracking-widest mb-2">
                Your Partner's Name
              </label>
              <input
                id="partner-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sarah, David..."
                className="w-full bg-neutral-50 border-2 border-neutral-100 focus:border-romantic-love outline-none rounded-2xl py-3.5 px-4 text-sm font-bold text-neutral-800 placeholder-neutral-400 transition-colors focus:bg-white"
                autoComplete="off"
                maxLength={20}
                required
              />
            </div>

            <button
              type="submit"
              disabled={!name.trim()}
              className={`iso-button-primary w-full flex items-center justify-center gap-2 py-3.5 text-base ${
                !name.trim() ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              <span>Start Playing</span>
              <ArrowRight size={18} />
            </button>
          </form>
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
