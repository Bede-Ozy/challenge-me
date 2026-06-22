import React, { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Dices } from "lucide-react";

interface DiceRollerProps {
  onRoll: () => void;
  isRollingDisabled?: boolean;
}

export const DiceRoller: React.FC<DiceRollerProps> = ({ onRoll, isRollingDisabled }) => {
  const [isRolling, setIsRolling] = useState(false);
  const controls = useAnimation();

  const handleRoll = async () => {
    if (isRolling || isRollingDisabled) return;
    setIsRolling(true);

    // Run the shake and spin animation chain
    await controls.start({
      rotate: [0, -20, 360, 720, 1080],
      scale: [1, 0.85, 1.2, 0.9, 1],
      transition: { duration: 0.9, ease: "easeInOut" }
    });

    onRoll();
    setIsRolling(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl border border-neutral-100 shadow-premium glass-panel text-center relative overflow-hidden">
      {/* Decorative Hearts backgrounds */}
      <div className="absolute top-2 left-2 opacity-5 text-romantic-love text-2xl select-none">❤️</div>
      <div className="absolute bottom-2 right-2 opacity-5 text-romantic-love text-2xl select-none">❤️</div>

      <motion.div
        animate={controls}
        className="w-20 h-20 rounded-2xl bg-gradient-to-br from-romantic-love to-[#ff85a1] flex items-center justify-center text-white cursor-pointer shadow-romantic btn-bounce mb-4 border-2 border-white"
        onClick={handleRoll}
        whileTap={{ scale: 0.95 }}
      >
        <Dices size={42} strokeWidth={1.5} className={isRolling ? "animate-pulse" : ""} />
      </motion.div>

      <h3 className="text-lg font-bold text-neutral-800 mb-1">Feeling Playful?</h3>
      <p className="text-xs text-neutral-500 max-w-[200px] mb-4">
        Roll the relationship dice for an instant random challenge!
      </p>

      <button
        onClick={handleRoll}
        disabled={isRolling || isRollingDisabled}
        className="iso-button-primary w-full text-sm font-bold flex items-center justify-center gap-2"
      >
        {isRolling ? "Rolling..." : "Roll Dice 🎲"}
      </button>
    </div>
  );
};
