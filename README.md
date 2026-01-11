# Career Path: Pro Simulator

A sophisticated, modern career simulation game built with React and TypeScript. Navigate the complexities of professional life, balancing skill growth, mental health, and career advancement.

## 🚀 Features

### 1. Interactive Dashboard
- **Real-time Stats:** Monitor Salary, Job Title, Energy, Burnout, and Satisfaction.
- **Dynamic Feedback:** Daily summaries and consequence tracking for every decision.
- **Visual Indicators:** Color-coded stat cards with trending icons.

### 2. Decision Panel
- **Work Intensity:** Choose between Low, Normal, or High effort. High effort yields better reputation but risks rapid burnout.
- **Professional Development:** Target specific skills (Coding, Communication, Leadership, Problem Solving) to level up.
- **Health Management:** Utilize the "Rest" action to recover energy and mitigate burnout.
- **Job Market:** Apply for higher-tier positions. Success depends on meeting rigorous skill requirements.

### 3. Expertise Profile (Skill Tracker)
- **Visual Progress:** Progress bars indicating mastery levels.
- **Skill Decay:** Realistic decay system where unused skills slowly diminish over time.
- **Rich Tooltips:** Deep dive into growth potential and last-used timestamps.

### 4. Professional Journey (Timeline)
- **Chronological Tracking:** Automatic logging of job changes, promotions, and major milestones.
- **Visual Feedback:** Color-coded events providing a sense of career progression.

### 5. Advanced Analytics
- **Wellness Index:** Track Burnout vs. Satisfaction over time.
- **Salary Growth:** Visualize your financial trajectory across different time ranges.
- **Reputation Trends:** Monitor your standing in the professional world.

### 6. Dynamic Events
- **Random Occurrences:** Face unexpected "Crunch Time," "Market Downturns," or "Sudden Bonuses."
- **Emergent Gameplay:** Respond to changes that impact your stats outside of your direct actions.

## 🛠 Tech Stack

- **Framework:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Custom SVG & Emoji
- **State Management:** React Hooks (useState, useCallback)

## 🎮 How to Play

1. **Manage Energy:** Every action costs energy. If you run out, your effectiveness drops significantly.
2. **Balance Burnout:** Working hard increases reputation but also burnout. High burnout (80%+) triggers happiness penalties.
3. **Continuous Learning:** Skills decay if not practiced every few days. Keep your "Coding" and "Communication" sharp to qualify for top-tier roles like CTO.
4. **Strategize Job Changes:** Don't apply for senior roles too early. Rejections hurt your reputation.
5. **Monitor Analytics:** Use the Analytics tab to spot trends in your wellness before you hit a burnout collapse.

## 📁 Project Structure

```text
.
├── components/          # UI Components (StatCard, DecisionPanel, etc.)
├── services/            # Core Game Logic (Turn processing, Events)
├── App.tsx             # Main Layout and State Orchestration
├── constants.tsx       # Initial Data and Job Definitions
├── types.ts            # TypeScript Interfaces
├── index.tsx           # Entry Point
└── index.html          # Shell & Styles
```

---
*Built for the ambitious professional.*