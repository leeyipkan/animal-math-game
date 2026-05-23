# Design Spec: Task 3 - Animal & Food Components

## 1. Overview
This task involves creating the core interactive components for the Animal Math Game: the `Animal` component which reacts to feeding, and the `Food` component which the user can drag and drop.

## 2. Components

### 2.1 Animal Component
- **Path**: `src/components/Animal.tsx`
- **Props**:
    - `type: string`: The type of animal ('monkey', 'dog', 'cat').
    - `isHappy: boolean`: Controls the celebration animation.
- **Visuals**: Displays a large emoji representing the animal.
- **Animation**: 
    - Uses `framer-motion` for a happy dance (scale and rotate) when `isHappy` is true.

### 2.2 Food Component
- **Path**: `src/components/Food.tsx`
- **Props**:
    - `type: string`: The type of food ('banana', 'bone', 'fish').
    - `onFeed: () => void`: Callback function triggered when the food is successfully "fed" to the animal.
- **Visuals**: Displays an emoji representing the food.
- **Interaction**:
    - Draggable using `framer-motion`.
    - Returns to original position if not dropped on the animal (`dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}`, `dragElastic={1}`).
- **Hit Detection**:
    - A simple hit detection logic in `onDragEnd`: if the drop point's Y coordinate is near the center of the screen (where the animal is positioned), trigger `onFeed`.

## 3. Technical Implementation
- Use `framer-motion` for all animations and drag interactions.
- Ensure TypeScript safety for props.
- Follow the provided code snippets for consistency with the overall game plan.

## 4. Self-Review
- **Placeholder scan**: No placeholders.
- **Internal consistency**: Consistent with the main design doc.
- **Scope check**: Focused solely on Task 3.
- **Ambiguity check**: Hit detection logic is clearly defined as a vertical proximity check.
