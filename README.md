# Challenge Me ❤️ - Small challenges. Stronger relationships.

**Challenge Me** is a gamified, mobile-first web app designed for couples to stay connected through daily challenges, streaks, achievements, and playful commentary. It blends Duolingo-style habit loops with relationship-building prompts.

## 🚀 Features

*   **☀️ Daily Challenge Engine:** Deterministically synchronized daily challenge (calendar day hash) that guarantees both partners get the exact same challenge without a server backend.
*   **🎲 Random Challenge Roller:** Unlimited random prompts rolled with a 3D-feeling Framer Motion dice spin.
*   **🔥 Relationship Streaks:** Tracks consecutive daily challenge completions, calculates consistency ratios, and monitors longest streaks.
*   **🐣 Relationship Ranks:** Promotes couples automatically through 7 relationship ranks (from *Relationship Rookie* up to *Relationship Icons*).
*   **🏆 Achievements Engine:** Scans histories upon challenge completions to auto-unlock 10 achievements (like *On Fire*, *Perfect Week*, and *Goofy Duo*).
*   **💬 AI Coach Commentary:** Curated response system that gives insightful feedback, Cupid approvals, or rare playful roasts (12% chance) after completing challenges.
*   **📸 Polaroid Screenshot Mode:** Hides global navigation elements and displays clean, beautifully styled challenge share cards.
*   **🔊 Web Audio Synthesizer:** Dynamic in-app gamified click sounds, dice rolling rattles, completion chimes, and triumph chords generated synthetically (zero heavy mp3 dependencies!).
*   **💾 Centralized Local Storage:** Strict localStorage schemas with full JSON backup exports and imports.

---

## 🛠️ Tech Stack

*   **Core:** React 18, TypeScript, Vite
*   **Styles:** Tailwind CSS v4, PostCSS, Autoprefixer
*   **Animations:** Framer Motion (page transitions, card entry, dice spins, confetti explosions)
*   **Icons:** Lucide React

---

## 📂 Project Architecture

```
challenge Me/
├── src/
│   ├── assets/            # Static media placeholders
│   ├── components/        # Shared components
│   │   ├── NavigationBar.tsx       # Bottom navigation drawer
│   │   ├── DiceRoller.tsx          # Shake/Spin dice controller
│   │   ├── ChallengeCard.tsx       # Interactive quest layout
│   │   ├── ScreenshotCard.tsx      # Sharing template (Polaroid)
│   │   └── CelebrationOverlay.tsx  # Confetti & AI comment popups
│   ├── data/              # Static databases
│   │   ├── packs/                  # 30 challenges per theme
│   │   │   ├── new_relationship.json
│   │   │   ├── deep_conversations.json
│   │   │   ├── silly_mode.json
│   │   │   ├── long_distance.json
│   │   │   ├── married_life.json
│   │   │   └── spicy_mode.json
│   │   ├── achievements.ts         # Badge definitions
│   │   └── aiResponses.ts          # 100+ coach feedback comments
│   ├── hooks/             # Custom state hooks
│   │   └── useAppState.ts          # Core state & LocalStorage sync
│   ├── pages/             # View routers
│   │   ├── Welcome.tsx             # Onboarding flow
│   │   ├── DashboardPage.tsx       # Active play area
│   │   ├── PacksPage.tsx           # Category deck selector
│   │   ├── StatsPage.tsx           # Activity logs & SVG charts
│   │   ├── HistoryPage.tsx         # Searchable completed logs
│   │   └── AchievementsPage.tsx    # Locked/Unlocked badges
│   ├── services/          # Business logic wrappers
│   │   ├── storageService.ts       # Central storage getters/setners
│   │   └── gameEngine.ts           # Streak audits & Rank assigner
│   ├── types/             # TS Interfaces
│   │   └── index.ts                # AppState models
│   ├── utils/             # Helpers
│   │   └── soundHelpers.ts         # Web Audio API synthesizers
│   ├── App.tsx            # Main layout orchestration
│   ├── main.tsx           # Dom entry
│   └── index.css          # Tailwind CSS v4 root stylesheet
├── index.html             # HTML shell
├── package.json           # Scripts & modules
├── postcss.config.js      # PostCSS configs
├── tsconfig.json          # TS config compiler
└── tailwind.config.js     # Tailwind configurations (legacy fallbacks)
```

---

## ⚙️ Data Schemas

### Challenge Schema
```typescript
interface Challenge {
  id: string;
  pack: ChallengePack;
  difficulty: "easy" | "medium" | "hard";
  difficultyLabel: "Sooo Easy Baby 😘" | "I Bet You Can't Do This 😏" | "I Got You 😈";
  text: string;
}

type ChallengePack =
  | "new_relationship"
  | "deep_conversations"
  | "silly_mode"
  | "long_distance"
  | "married_life"
  | "spicy_mode";
```

### Local Storage Structure
All keys are prefixed with `challenge_me_` to maintain separation:
*   `challenge_me_partner`: Partner name (string)
*   `challenge_me_settings`: Sound and animation configurations
*   `challenge_me_daily_challenge`: Active daily challenge details & status
*   `challenge_me_completed`: Complete history array
*   `challenge_me_streaks`: Active streak values, history arrays, and consistency counts
*   `challenge_me_achievements`: Array of unlocked achievement IDs
*   `challenge_me_statistics`: Recalculated total and pack counts

---

## 🏃 Run Locally

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start development server:**
    ```bash
    npm run dev
    ```

3.  **Build production assets:**
    ```bash
    npm run build
    ```
