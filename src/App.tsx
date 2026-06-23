import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppState } from "./hooks/useAppState";
import { Welcome } from "./pages/Welcome";
import { DashboardPage } from "./pages/DashboardPage";
import { PacksPage } from "./pages/PacksPage";
import { StatsPage } from "./pages/StatsPage";
import { HistoryPage } from "./pages/HistoryPage";
import { AchievementsPage } from "./pages/AchievementsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { NavigationBar } from "./components/NavigationBar";
import { ScreenshotCard } from "./components/ScreenshotCard";
import { CelebrationOverlay } from "./components/CelebrationOverlay";
import { Challenge, ChallengePack } from "./types";
import { AIResponse } from "./data/aiResponses";

function App() {
  const {
    isLoaded,
    userName,
    partnerName,
    settings,
    dailyChallenge,
    randomChallenge,
    completedChallenges,
    streakData,
    achievements,
    statistics,
    setUserName,
    setPartnerName,
    updateSettings,
    rollRandomChallenge,
    completeChallenge,
    resetStreak,
    clearHistory,
    resetApp,
    exportData,
    importData,
    isRolling,
    rollingPack
  } = useAppState();

  const [currentTab, setCurrentTab] = useState<string>("dashboard");
  const [screenshotChallenge, setScreenshotChallenge] = useState<Challenge | null>(null);
  
  const [celebration, setCelebration] = useState<{
    isOpen: boolean;
    challengeText: string;
    isDaily: boolean;
    aiComment: AIResponse | null;
  }>({
    isOpen: false,
    challengeText: "",
    isDaily: false,
    aiComment: null
  });

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-rose-50/20 flex flex-col items-center justify-center text-rose-500 font-bold gap-3">
        <div className="w-12 h-12 border-4 border-romantic-love border-t-transparent rounded-full animate-spin" />
        <span>Loading Challenge Me...</span>
      </div>
    );
  }

  // 1. If no user name registered, launch the onboarding layout
  if (!userName) {
    return (
      <Welcome 
        onStart={(uName, pName) => {
          setUserName(uName);
          setPartnerName(pName);
        }} 
        soundEnabled={settings.soundEnabled} 
      />
    );
  }

  // 2. Main layout view tabs router
  const renderTabContent = () => {
    switch (currentTab) {
      case "dashboard":
        return (
          <DashboardPage
            userName={userName}
            partnerName={partnerName}
            dailyChallenge={dailyChallenge}
            randomChallenge={randomChallenge}
            completedChallenges={completedChallenges}
            streakData={streakData}
            statistics={statistics}
            achievementsCount={achievements.length}
            rollRandomChallenge={rollRandomChallenge}
            completeChallenge={completeChallenge}
            onScreenshotMode={(challenge) => setScreenshotChallenge(challenge)}
            onShowCelebration={(text, isDaily, comment) => {
              setCelebration({
                isOpen: true,
                challengeText: text,
                isDaily,
                aiComment: comment
              });
            }}
            isRolling={isRolling}
            rollingPack={rollingPack}
          />
        );
      case "packs":
        return (
          <PacksPage
            completedChallenges={completedChallenges}
            onRollFromPack={(pack) => rollRandomChallenge(pack)}
            setCurrentTab={setCurrentTab}
            soundEnabled={settings.soundEnabled}
          />
        );
      case "stats":
        return (
          <StatsPage
            completedChallenges={completedChallenges}
            statistics={statistics}
            streakData={streakData}
          />
        );
      case "history":
        return (
          <HistoryPage completedChallenges={completedChallenges} />
        );
      case "achievements":
        return (
          <AchievementsPage
            unlockedIds={achievements}
            completedChallenges={completedChallenges}
            streakData={streakData}
          />
        );
      case "settings":
        return (
          <SettingsPage
            userName={userName}
            partnerName={partnerName}
            settings={settings}
            setUserName={setUserName}
            setPartnerName={setPartnerName}
            updateSettings={updateSettings}
            resetStreak={resetStreak}
            clearHistory={clearHistory}
            resetApp={resetApp}
            exportData={exportData}
            importData={importData}
          />
        );
      default:
        return null;
    }
  };

  const animationVariants = {
    initial: { opacity: 0, scale: 0.98 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.98 }
  };

  return (
    <div className="min-h-screen bg-neutral-50/20 w-full relative flex flex-col md:flex-row">
      {/* Background decorations for premium aesthetics */}
      <div className="fixed inset-0 -z-10 bg-white/40 pointer-events-none" />

      {/* Navigation drawer (Left sidebar on desktop, bottom bar on mobile) */}
      <NavigationBar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        unlockedAchievementsCount={achievements.length}
        soundEnabled={settings.soundEnabled}
      />

      {/* Pages Container with clean transitions and sidebar offset on desktop */}
      <main className="flex-1 overflow-y-auto md:pl-64">
        <div className="w-full">
          <AnimatePresence mode="wait">
            {settings.animationsEnabled ? (
              <motion.div
                key={currentTab}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={animationVariants}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="w-full"
              >
                {renderTabContent()}
              </motion.div>
            ) : (
              <div key={currentTab} className="w-full">
                {renderTabContent()}
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Confetti Celebration Overlay */}
      <CelebrationOverlay
        isOpen={celebration.isOpen}
        onClose={() => setCelebration(prev => ({ ...prev, isOpen: false }))}
        streakCount={streakData.currentStreak}
        aiResponse={celebration.aiComment}
        challengeText={celebration.challengeText}
        isDaily={celebration.isDaily}
      />

      {/* Screenshot Frame Modal */}
      <ScreenshotCard
        challenge={screenshotChallenge!}
        userName={userName}
        partnerName={partnerName}
        isOpen={screenshotChallenge !== null}
        onClose={() => setScreenshotChallenge(null)}
      />
    </div>
  );
}

export default App;
