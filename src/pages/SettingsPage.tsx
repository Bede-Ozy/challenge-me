import React, { useState } from "react";
import { Settings, User, Sliders, Database, EyeOff, Save, Trash2, RotateCcw, Copy, Check, Upload } from "lucide-react";
import { UserSettings } from "../types";
import { soundEffects } from "../utils/soundHelpers";

interface SettingsPageProps {
  userName: string;
  partnerName: string;
  settings: UserSettings;
  setUserName: (name: string) => void;
  setPartnerName: (name: string) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  resetStreak: () => void;
  clearHistory: () => void;
  resetApp: () => void;
  exportData: () => string;
  importData: (json: string) => boolean;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  userName,
  partnerName,
  settings,
  setUserName,
  setPartnerName,
  updateSettings,
  resetStreak,
  clearHistory,
  resetApp,
  exportData,
  importData
}) => {
  const [userInput, setUserInput] = useState(userName);
  const [partnerInput, setPartnerInput] = useState(partnerName);
  const [copied, setCopied] = useState(false);
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    
    setUserName(userInput.trim());
    setPartnerName(partnerInput.trim());
    setSaveSuccess(true);
    if (settings.soundEnabled) soundEffects.playComplete();
    
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2000);
  };

  const handleExport = () => {
    const data = exportData();
    
    // Download backup file
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `challenge_me_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);

    setCopied(true);
    if (settings.soundEnabled) soundEffects.playComplete();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      if (typeof text === "string") {
        const success = importData(text.trim());
        if (success) {
          setImportStatus("success");
          if (settings.soundEnabled) soundEffects.playComplete();
          setTimeout(() => {
            setImportStatus("idle");
            window.location.reload();
          }, 1500);
        } else {
          setImportStatus("error");
          if (settings.soundEnabled) soundEffects.playDiceRoll();
          setTimeout(() => setImportStatus("idle"), 2500);
        }
      }
    };
    reader.onerror = () => {
      setImportStatus("error");
      if (settings.soundEnabled) soundEffects.playDiceRoll();
      setTimeout(() => setImportStatus("idle"), 2500);
    };
    reader.readAsText(file);
  };

  const confirmResetStreak = () => {
    if (window.confirm("Are you sure you want to reset your current and longest streak to 0? This cannot be undone.")) {
      resetStreak();
      if (settings.soundEnabled) soundEffects.playDiceRoll();
      alert("Streak reset successfully.");
    }
  };

  const confirmClearHistory = () => {
    if (window.confirm("Are you sure you want to wipe all challenge completion history and unlocked achievements? This will reset statistics.")) {
      clearHistory();
      if (settings.soundEnabled) soundEffects.playDiceRoll();
      alert("History wiped successfully.");
    }
  };

  const confirmResetApp = () => {
    if (window.confirm("WARNING: Are you sure you want to reset all app data including your partner's name, preferences, streaks, and history? This resets the entire app to onboarding.")) {
      resetApp();
      if (settings.soundEnabled) soundEffects.playDiceRoll();
      window.location.reload();
    }
  };

  return (
    <div className="pb-24 pt-4 px-4 w-full max-w-lg md:max-w-6xl lg:max-w-7xl xl:max-w-[1400px] md:px-8 md:py-8 mx-auto space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-black text-neutral-800 tracking-tight flex items-center gap-2">
          <Settings className="text-romantic-love" size={24} />
          Settings
        </h2>
        <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
          Manage your profile, sounds, and local databases
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left Column: Couple Identity & Preferences */}
        <div className="space-y-6">
          {/* 1. Profile Section */}
          <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-4">
        <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
          <User size={12} className="text-romantic-love" />
          <span>Couple Identity</span>
        </h3>
        
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1">
              Your Name
            </label>
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              maxLength={20}
              className="w-full bg-neutral-50 border-2 border-neutral-100 focus:border-romantic-love outline-none rounded-xl py-2 px-3 text-xs font-bold text-neutral-700 placeholder-neutral-400 focus:bg-white"
              required
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1">
              Partner's Name
            </label>
            <input
              type="text"
              value={partnerInput}
              onChange={(e) => setPartnerInput(e.target.value)}
              maxLength={20}
              placeholder="e.g. David (optional)"
              className="w-full bg-neutral-50 border-2 border-neutral-100 focus:border-romantic-love outline-none rounded-xl py-2 px-3 text-xs font-bold text-neutral-700 placeholder-neutral-400 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={!userInput.trim()}
            className="w-full bg-neutral-800 hover:bg-neutral-900 text-white rounded-xl py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-premium"
          >
            <Save size={12} />
            <span>{saveSuccess ? "Saved Successfully!" : "Save Profile"}</span>
          </button>
        </form>
      </div>

      {/* 2. Preferences Preferences */}
      <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-4">
        <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
          <Sliders size={12} className="text-romantic-love" />
          <span>App Preferences</span>
        </h3>

        <div className="space-y-3">
          {/* Sounds switch */}
          <div className="flex items-center justify-between py-1">
            <div>
              <div className="text-xs font-black text-neutral-700">Sound Effects</div>
              <p className="text-[10px] text-neutral-400 font-semibold">Play blips, chimes, and rolls</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => updateSettings({ soundEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-romantic-love"></div>
            </label>
          </div>

          {/* Animations switch */}
          <div className="flex items-center justify-between py-1 border-t border-neutral-50 pt-3">
            <div>
              <div className="text-xs font-black text-neutral-700">Visual Animations</div>
              <p className="text-[10px] text-neutral-400 font-semibold">Enable smooth card flips and rolls</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.animationsEnabled}
                onChange={(e) => updateSettings({ animationsEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-romantic-love"></div>
            </label>
          </div>
        </div>
          </div>
        </div>

        {/* Right Column: Data Operations & Actions */}
        <div className="space-y-6">
          {/* 3. Export / Import Backup */}
          <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-premium glass-panel space-y-4">
        <h3 className="text-xs font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
          <Database size={12} className="text-romantic-love" />
          <span>Data Import &amp; Export</span>
        </h3>

        <div className="space-y-4">
          <div>
            <p className="text-[10px] text-neutral-400 font-semibold mb-2">
              Download your app data as a backup file to keep a safe copy of your streaks, achievements, and history.
            </p>
            <button
              onClick={handleExport}
              className="w-full bg-neutral-800 hover:bg-neutral-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-premium"
            >
              {copied ? <Check size={12} className="text-emerald-500" /> : <Database size={12} />}
              <span>{copied ? "Downloaded successfully!" : "Download Backup File"}</span>
            </button>
          </div>

          <div className="border-t border-neutral-100 pt-3">
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1.5">
              Restore App Data
            </label>
            <div className="space-y-2">
              <p className="text-[10px] text-neutral-400 font-semibold mb-2">
                Upload a previously downloaded backup file to restore your progress.
              </p>
              <label className="w-full bg-neutral-800 hover:bg-neutral-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer text-center shadow-premium">
                <Upload size={12} />
                <span>Choose Backup File</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileImport}
                  className="hidden"
                />
              </label>
            </div>

            {importStatus === "success" && (
              <p className="text-[10px] text-emerald-600 font-bold mt-1.5">✓ Backup imported successfully! Refreshing...</p>
            )}
            {importStatus === "error" && (
              <p className="text-[10px] text-red-500 font-bold mt-1.5">✗ Invalid backup file format. Try selecting a different file.</p>
            )}
          </div>
        </div>
      </div>

      {/* 4. Danger Zone */}
      <div className="bg-white rounded-3xl p-5 border border-red-100/50 shadow-premium bg-red-50/5 space-y-4">
        <h3 className="text-xs font-black text-red-500 uppercase tracking-widest flex items-center gap-1.5">
          <Trash2 size={12} />
          <span>Danger Zone</span>
        </h3>

        <div className="flex flex-col gap-2.5">
          {/* Reset Streak */}
          <button
            onClick={confirmResetStreak}
            className="w-full bg-white hover:bg-red-50/30 text-red-500 border-2 border-red-100/50 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
          >
            <RotateCcw size={12} />
            <span>Reset Active Streak</span>
          </button>

          {/* Reset History */}
          <button
            onClick={confirmClearHistory}
            className="w-full bg-white hover:bg-red-50/30 text-red-500 border-2 border-red-100/50 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
          >
            <Trash2 size={12} />
            <span>Clear Completed History</span>
          </button>

          {/* Full Wipe */}
          <button
            onClick={confirmResetApp}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-[0_3px_0_0_#b91c1c] active:translate-y-[1px] active:shadow-[0_1px_0_0_#b91c1c]"
          >
            <Trash2 size={12} />
            <span>Full Reset Application</span>
          </button>
        </div>
          </div>
        </div>
      </div>

      {/* Version Footer */}
      <div className="text-center text-[10px] text-neutral-400 font-semibold uppercase tracking-wider pt-2">
        Challenge Me v1.0.0 (Beta) ❤️
      </div>
    </div>
  );
};
