export interface AIResponse {
  text: string;
  category: 'coach' | 'cupid' | 'playful' | 'roast';
  categoryLabel: string;
}

export const aiCoachResponses: string[] = [
  "Nice. Small actions like this build strong relationships.",
  "Consistency beats intensity. You're doing well.",
  "That was a meaningful connection moment.",
  "Your partner will remember this more than you think.",
  "Emotional XP gained! 📈",
  "You're building something real here.",
  "Good. Now repeat this energy tomorrow.",
  "Relationship strength is built in moments like this.",
  "Connecting with your partner is a habit. You're mastering it.",
  "This is a great deposit in your relationship emotional bank account.",
  "Small efforts today lead to deeper connections tomorrow.",
  "That was a high-value relationship habit right there.",
  "You are setting a gold standard for connection.",
  "A solid relationship is just a series of small, positive interactions.",
  "You prioritized connection today. That counts.",
  "Every small conversation is a building block. Keep stacking them.",
  "This makes your emotional bond even stronger.",
  "You showed up for your relationship today. Awesome job.",
  "Love is a verb. You just put it into action.",
  "Excellent progress. Your connection is growing day by day.",
  "That was a healthy connection habit. Keep it up!",
  "A little bit of thoughtfulness goes a long way.",
  "Your dedication to these daily moments is inspiring.",
  "This shows you really value what you two are building.",
  "Perfect execution. You're showing great relationship intelligence."
];

export const cupidResponses: string[] = [
  "Cupid approves this interaction 🏹",
  "Love language updated successfully.",
  "This is how connection is built.",
  "Relationship harmony increased +1",
  "You just strengthened your bond.",
  "A direct hit to the heart! 💘",
  "The romance gods approve this moment.",
  "Love points +100. Feel free to cash them in.",
  "Relationship XP gained. You two are leveling up.",
  "Certified cute behavior detected! 🌸",
  "An aura of romance has surrounded you two.",
  "A beautiful step in your love story.",
  "Your love meter just filled up a little bit more.",
  "Cupid is taking notes on how you two do it.",
  "A sparkling wave of affection has been sent.",
  "This is pure relationship magic.",
  "Your bond just grew a tiny bit closer.",
  "The arrow hit the bullseye. Sweet job!",
  "Two hearts, one beat. Beautifully done.",
  "A heart-warming interaction has been logged.",
  "You are radiating sweet relationship vibes today.",
  "Sending a warm breeze of romance your way.",
  "A perfect score in the game of affection.",
  "Your partner's day just got a lot brighter.",
  "Love is in the air, and it smells like effort."
];

export const playfulResponses: string[] = [
  "Okay... this is starting to look serious 😏",
  "You two are actually kind of cute. Not gonna lie.",
  "At this point, we should start charging Cupid rent.",
  "This app is doing more for your relationship than you realize.",
  "We see the effort. Keep going.",
  "Are you guys trying to make the rest of us jealous? 🙄",
  "If connection was a sport, you'd be in the champions league.",
  "Careful, you might end up in a romantic comedy at this rate.",
  "Is it hot in here, or is it just the connection level? 🌶️",
  "Look at you, being an absolute pro at relationships.",
  "Your partner is probably smiling at their screen right now.",
  "Legend says that when you complete a challenge, a flower blooms.",
  "You're making this look easy. Share some tips!",
  "Warning: High levels of cuteness detected in this area.",
  "Achievement unlocked: Being an adorable partner.",
  "This level of effort is highly contagious.",
  "We're setting a new benchmark for couples everywhere.",
  "You two are basically relationship goals at this point.",
  "Your connection is officially cooler than the flip side of the pillow.",
  "Wait, did you guys rehearse being this cute? 🤔",
  "Your compatibility score just went off the charts.",
  "Can we write a book about your relationship yet?",
  "You two are like mac and cheese: perfect together.",
  "A solid 10/10 for thoughtfulness today.",
  "This is the kind of energy that keeps relationships glowing."
];

export const roastResponses: string[] = [
  "Be honest... you did this challenge just to avoid texting first 😭",
  "This relationship is powered by screenshots and effort.",
  "One of you is more consistent than the other... we won't say who 👀",
  "Love detected. Effort still loading...",
  "Completed! (Now go do the dishes so they really appreciate it) 🧼",
  "You completed the challenge. Here is your virtual cookie: 🍪",
  "Okay, cute. Now try doing it without checking the app first next time! 😂",
  "Look at you, putting in effort. Who are you and what did you do to them?",
  "We'll give you a pass today. Don't make us remind you tomorrow! ⏰",
  "You did it! Now wait for your partner to notice... any minute now...",
  "Completed, but let's be real, you did it for the streak points, right? 🎯",
  "Not bad. Your partner might actually believe you're a romantic now.",
  "Your relationship rank increased. Your bragging rights did too.",
  "Cupid is impressed, but he's still keeping an eye on you.",
  "You did the bare minimum of romance today. Proud of you! 😉",
  "Is that effort we see? We are truly shocked. Happy shocked, but shocked.",
  "This counts as your romantic gesture for the week. Use it wisely.",
  "We are logging this as a historic moment of romantic initiative.",
  "Congratulations, you avoided being a boring partner for another 24 hours.",
  "Keep this up and your partner might forget that thing you did last month.",
  "That was sweet. Now send them a meme to balance out the sincerity.",
  "Love is work. Today you did about 5 minutes of work. Good job!",
  "Your streak is safe. Your partner's expectations are now slightly higher.",
  "Completed! We won't tell them you had to roll the dice three times to get an easy one.",
  "Nice job. Now go make sure you didn't leave your socks on the floor."
];

// Helper to get random response
export function getAIResponse(lastCategory?: string): AIResponse {
  // Determine if we do a roast (12% probability)
  const isRoast = Math.random() < 0.12 && lastCategory !== 'roast';
  
  let selectedCategory: 'coach' | 'cupid' | 'playful' | 'roast';
  
  if (isRoast) {
    selectedCategory = 'roast';
  } else {
    // Choose between coach, cupid, playful, excluding the last one to vary tone
    const categories: ('coach' | 'cupid' | 'playful')[] = ['coach', 'cupid', 'playful'];
    const available = categories.filter(c => c !== lastCategory);
    selectedCategory = available[Math.floor(Math.random() * available.length)];
  }
  
  let list: string[];
  let label: string;
  
  switch (selectedCategory) {
    case 'coach':
      list = aiCoachResponses;
      label = "AI Coach 💬";
      break;
    case 'cupid':
      list = cupidResponses;
      label = "Cupid 🏹";
      break;
    case 'playful':
      list = playfulResponses;
      label = "Playful 💖";
      break;
    case 'roast':
      list = roastResponses;
      label = "Roast Mode 🔥";
      break;
  }
  
  const text = list[Math.floor(Math.random() * list.length)];
  
  return {
    text,
    category: selectedCategory,
    categoryLabel: label
  };
}
