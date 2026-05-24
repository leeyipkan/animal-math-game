# Polishing & Visual Feedback Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enhance the game with visual count indicators, speech synthesis for numbers/success, and a more celebratory success state.

**Architecture:** 
- Add a `VisualCount` component to display stars representing the current count.
- Integrate `window.speechSynthesis` into the `feed` and `success` logic via `useEffect` in `App.tsx`.
- Enhance the `Animal` component and `App` success message with more animations using `framer-motion`.

**Tech Stack:** React, Framer Motion, Web Speech API

---

### Task 1: Add Visual Count Display (Stars)

**Files:**
- Create: `src/components/VisualCount.tsx`
- Modify: `src/App.tsx`
- Modify: `src/App.css`

- [ ] **Step 1: Create the VisualCount component**

```tsx
import { motion, AnimatePresence } from 'framer-motion';

interface VisualCountProps {
  count: number;
}

export const VisualCount = ({ count }: VisualCountProps) => {
  return (
    <div className="visual-count">
      <AnimatePresence>
        {Array.from({ length: count }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 0, rotate: -180 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            style={{ fontSize: '30px', display: 'inline-block', margin: '0 5px' }}
          >
            ⭐
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};
```

- [ ] **Step 2: Add styles for VisualCount**

```css
/* In App.css */
.visual-count {
  min-height: 40px;
  margin: 1rem 0;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}
```

- [ ] **Step 3: Update App.tsx to include VisualCount**

```tsx
// In App.tsx
import { VisualCount } from './components/VisualCount';

// ... inside App component ...
      <p>目标: {target} | 已喂: {count}</p>
      <VisualCount count={count} />
// ...
```

### Task 2: Add Speech Synthesis

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Create a speech utility function in App.tsx**

```tsx
const speak = (text: string) => {
  if (!window.speechSynthesis) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
};
```

- [ ] **Step 2: Use speech in the feed logic via useEffect**

```tsx
// In App.tsx
import { useEffect } from 'react';

// ... inside App component ...
  useEffect(() => {
    if (count > 0 && gameState === 'playing') {
      speak(count.toString());
    }
  }, [count]);

  useEffect(() => {
    if (gameState === 'success') {
      speak("太棒了！你完成了！");
    }
  }, [gameState]);
```

### Task 3: Enhance Success Celebration

**Files:**
- Modify: `src/components/Animal.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Make Animal bigger and more animated on success**

```tsx
// In Animal.tsx
// Update the motion.div animate and transition props
    <motion.div 
      animate={isHappy ? { 
        scale: [1, 1.5, 1.2], 
        rotate: [0, 10, -10, 10, -10, 0],
        y: [0, -20, 0, -20, 0] 
      } : {}}
      transition={{ 
        duration: 0.8,
        repeat: isHappy ? Infinity : 0,
        repeatType: "reverse" as const
      }}
// ...
```

- [ ] **Step 2: Update success message in App.tsx**

```tsx
// In App.tsx
      {gameState === 'success' && (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="success-message"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            style={{ fontSize: '2rem', marginBottom: '1rem' }}
          >
            🎉 太棒了！你完成了！ 🎊
          </motion.div>
          <button onClick={nextLevel}>下一关</button>
        </motion.div>
      )}
```

### Task 4: Final Cleanup and Commit

- [ ] **Step 1: Verify everything works**
- [ ] **Step 2: Commit changes**

```bash
git add .
git commit -m "feat: add visual feedback, sounds, and polishing"
```
