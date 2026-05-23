# Core Game Layout & Styling Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Setup the basic React application structure with global styles and a main container.

**Architecture:** A standard Vite + React entry point with a central `App` component and global CSS for consistent styling across the game.

**Tech Stack:** React, TypeScript, CSS (Vanilla)

---

### Task 1: Setup global styles

**Files:**
- Create: `animal-math-game/src/index.css`

- [ ] **Step 1: Write global styles**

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

- [ ] **Step 2: Commit**

```bash
git add animal-math-game/src/index.css
git commit -m "style: add global css variables and basic layout"
```

### Task 2: Create App shell

**Files:**
- Create: `animal-math-game/src/App.tsx`

- [ ] **Step 1: Write App component**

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

- [ ] **Step 2: Commit**

```bash
git add animal-math-game/src/App.tsx
git commit -m "feat: add basic App component structure"
```

### Task 3: Create main.tsx

**Files:**
- Create: `animal-math-game/src/main.tsx`

- [ ] **Step 1: Write entry point**

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 2: Commit**

```bash
git add animal-math-game/src/main.tsx
git commit -m "feat: setup Vite entry point"
```

### Task 4: Verification

- [ ] **Step 1: Run build**

Run: `npm run build` from `C:\Users\user\animal-math-game`
Expected: Build succeeds without errors.
