# Animal Math Game Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a "Feed the Animals" math game for 4-year-olds where they drag food items to animals based on a target number (1-10).

**Architecture:** A React SPA using Framer Motion for drag-and-drop physics and animations. The game state manages current level, animal/food types, and counting logic.

**Tech Stack:** React 18, TypeScript, Vite, Framer Motion, Vanilla CSS.

---

### Task 1: Project Scaffolding

**Files:**
- Create: `animal-math-game/package.json`
- Create: `animal-math-game/tsconfig.json`
- Create: `animal-math-game/vite.config.ts`
- Create: `animal-math-game/index.html`

- [ ] **Step 1: Initialize package.json**
```json
{
  "name": "animal-math-game",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "framer-motion": "^11.11.11",
    "lucide-react": "^0.454.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "typescript": "^5.6.3",
    "vite": "^5.4.10"
  }
}
```

- [ ] **Step 2: Install dependencies**
Run: `cd animal-math-game && npm install`

- [ ] **Step 3: Create Vite & TS configs** (standard React-TS setup)

- [ ] **Step 4: Commit**
```bash
git add animal-math-game/
git commit -m "chore: scaffold project"
```

### Task 2: Core Game Layout & Styling

**Files:**
- Create: `animal-math-game/src/main.tsx`
- Create: `animal-math-game/src/App.tsx`
- Create: `animal-math-game/src/index.css`

- [ ] **Step 1: Setup global styles**
```css
:root {
  --bg-color: #e0f7fa;
  --text-color: #333;
}
body {
  margin: 0;
  font-family: 'Comic Sans MS', cursive, sans-serif;
  background-color: var(--bg-color);
  overflow: hidden;
  touch-action: none;
}
#root {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```

- [ ] **Step 2: Create App shell**
```tsx
import React from 'react';
import './index.css';

export default function App() {
  return (
    <div className="game-container">
      <h1>小小动物喂养员</h1>
      {/* Game components will go here */}
    </div>
  );
}
```

- [ ] **Step 3: Commit**
```bash
git add animal-math-game/src
git commit -m "feat: initial game layout"
```

### Task 3: Animal & Food Components

**Files:**
- Create: `animal-math-game/src/components/Animal.tsx`
- Create: `animal-math-game/src/components/Food.tsx`

- [ ] **Step 1: Create Animal component with Framer Motion**
```tsx
import { motion } from 'framer-motion';

export const Animal = ({ type, isHappy }: { type: string, isHappy: boolean }) => {
  const emoji = type === 'monkey' ? '🐒' : type === 'dog' ? '🐶' : '🐱';
  return (
    <motion.div 
      animate={isHappy ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
      style={{ fontSize: '120px' }}
    >
      {emoji}
    </motion.div>
  );
};
```

- [ ] **Step 2: Create draggable Food component**
```tsx
import { motion } from 'framer-motion';

export const Food = ({ type, onFeed }: { type: string, onFeed: () => void }) => {
  const emoji = type === 'banana' ? '🍌' : type === 'bone' ? '🦴' : '🐟';
  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={1}
      onDragEnd={(_, info) => {
        // Simple hit detection logic: if dragged near center (where animal is)
        if (Math.abs(info.point.y - window.innerHeight/2) < 100) {
           onFeed();
        }
      }}
      style={{ fontSize: '60px', cursor: 'grab' }}
    >
      {emoji}
    </motion.div>
  );
};
```

- [ ] **Step 3: Commit**
```bash
git add animal-math-game/src/components
git commit -m "feat: add animal and food components"
```

### Task 4: Game Logic Hook & State

**Files:**
- Create: `animal-math-game/src/hooks/useGame.ts`
- Modify: `animal-math-game/src/App.tsx`

- [ ] **Step 1: Implement useGame hook**
```ts
import { useState } from 'react';

export const useGame = () => {
  const [target, setTarget] = useState(Math.floor(Math.random() * 5) + 1);
  const [count, setCount] = useState(0);
  const [animal] = useState('monkey');

  const feed = () => {
    if (count < target) {
      setCount(c => c + 1);
    }
  };

  const nextLevel = () => {
    setTarget(Math.floor(Math.random() * 5) + 1);
    setCount(0);
  };

  return { target, count, animal, feed, nextLevel };
};
```

- [ ] **Step 2: Integrate into App**

- [ ] **Step 3: Commit**
```bash
git commit -m "feat: implement game logic"
```

### Task 5: Polishing & Visual Feedback

- [ ] **Step 1: Add "Count" display (stars or circles)**
- [ ] **Step 2: Add Success Celebration (Level Up)**
- [ ] **Step 3: Final Sound Effects (Mock with simple Beeps or browser speech synthesis)**

- [ ] **Step 4: Final Commit**
```bash
git commit -m "feat: final polish and game flow"
```
