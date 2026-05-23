# Game Logic Hook & State Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the `useGame` hook to manage game state and integrate it with `Animal` and `Food` components in `App.tsx`.

**Architecture:** The `useGame` hook will manage `target` count, current `count`, and `gameState`. `App.tsx` will be the main entry point coordinating the hook and components.

**Tech Stack:** React (TypeScript), Framer Motion.

---

### Task 1: Create useGame Hook

**Files:**
- Create: `animal-math-game/src/hooks/useGame.ts`

- [ ] **Step 1: Implement useGame hook**
Create the hook with state for `target`, `count`, and `gameState`. Include `feed` and `nextLevel` functions.

```ts
import { useState } from 'react';
import { AnimalType } from '../components/Animal';
import { FoodType } from '../components/Food';

export const useGame = () => {
  const [target, setTarget] = useState(Math.floor(Math.random() * 5) + 1);
  const [count, setCount] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'success'>('playing');

  const feed = () => {
    if (count < target) {
      const newCount = count + 1;
      setCount(newCount);
      if (newCount === target) {
        setGameState('success');
      }
    }
  };

  const nextLevel = () => {
    setTarget(Math.floor(Math.random() * 5) + 1);
    setCount(0);
    setGameState('playing');
  };

  return { target, count, gameState, feed, nextLevel };
};
```

- [ ] **Step 2: Commit**

```bash
git add animal-math-game/src/hooks/useGame.ts
git commit -m "feat: implement useGame hook"
```

### Task 2: Integrate into App

**Files:**
- Modify: `animal-math-game/src/App.tsx`

- [ ] **Step 1: Update App.tsx**
Import components and hook. Use `useGame` to manage state. Render `Animal` and `Food` based on state.

```tsx
import { useGame } from './hooks/useGame';
import { Animal } from './components/Animal';
import { Food } from './components/Food';
import './App.css';

function App() {
  const { target, count, gameState, feed, nextLevel } = useGame();

  const animalType = 'monkey';
  const foodType = 'banana';

  return (
    <div className="game-container">
      <h1>给小动物喂食</h1>
      <p>目标: {target} | 已喂: {count}</p>
      
      <div className="animal-area">
        <Animal type={animalType} isHappy={gameState === 'success'} />
      </div>

      <div className="food-area">
        {gameState === 'playing' ? (
          <Food type={foodType} onFeed={feed} />
        ) : (
          <button onClick={nextLevel}>下一关</button>
        )}
      </div>

      {gameState === 'success' && <div className="success-message">太棒了！你完成了！</div>}
    </div>
  );
}

export default App;
```

- [ ] **Step 2: Verify Build**

Run: `npm run build`
Expected: Build success.

- [ ] **Step 3: Commit**

```bash
git add animal-math-game/src/App.tsx
git commit -m "feat: integrate useGame hook and components into App"
```
