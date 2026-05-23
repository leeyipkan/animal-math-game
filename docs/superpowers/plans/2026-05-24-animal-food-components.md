# Animal & Food Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create the core interactive components (`Animal` and `Food`) using Framer Motion for animations and drag-and-drop interactions.

**Architecture:** Two React components in the `src/components` directory. `Animal` handles display and celebration animations, while `Food` handles drag-and-drop and collision detection with the animal.

**Tech Stack:** React, TypeScript, Framer Motion.

---

### Task 1: Create Components Directory

**Files:**
- Create: `src/components/`

- [ ] **Step 1: Create the directory**

Run: `mkdir -p C:\Users\user\animal-math-game\src\components`

- [ ] **Step 2: Verify directory exists**

Run: `ls C:\Users\user\animal-math-game\src\components`

- [ ] **Step 3: Commit**

```bash
git add src/components
git commit -m "chore: create components directory"
```

---

### Task 2: Implement Animal Component

**Files:**
- Create: `src/components/Animal.tsx`

- [ ] **Step 1: Create Animal.tsx with Framer Motion**

```tsx
import { motion } from 'framer-motion';

export const Animal = ({ type, isHappy }: { type: string, isHappy: boolean }) => {
  const emoji = type === 'monkey' ? '🐒' : type === 'dog' ? '🐶' : '🐱';
  return (
    <motion.div 
      animate={isHappy ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
      transition={{ duration: 0.5 }}
      style={{ fontSize: '120px', display: 'flex', justifyContent: 'center' }}
    >
      {emoji}
    </motion.div>
  );
};
```

- [ ] **Step 2: Verify file creation**

Run: `cat C:\Users\user\animal-math-game\src\components\Animal.tsx`

- [ ] **Step 3: Commit**

```bash
git add src/components/Animal.tsx
git commit -m "feat: implement Animal component"
```

---

### Task 3: Implement Food Component

**Files:**
- Create: `src/components/Food.tsx`

- [ ] **Step 1: Create Food.tsx with draggable Framer Motion**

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
        // Adjust these numbers based on layout
        const animalY = window.innerHeight / 2;
        if (Math.abs(info.point.y - animalY) < 150) {
           onFeed();
        }
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9, cursor: 'grabbing' }}
      style={{ fontSize: '60px', cursor: 'grab', display: 'inline-block' }}
    >
      {emoji}
    </motion.div>
  );
};
```

- [ ] **Step 2: Verify file creation**

Run: `cat C:\Users\user\animal-math-game\src\components\Food.tsx`

- [ ] **Step 3: Commit**

```bash
git add src/components/Food.tsx
git commit -m "feat: implement Food component"
```

---

### Task 4: Final Verification

- [ ] **Step 1: Run TypeScript check**

Run: `npm run build` (which runs `tsc && vite build`)

- [ ] **Step 2: Commit any fixes if needed**

```bash
git commit -m "fix: resolve TS issues in components"
```
