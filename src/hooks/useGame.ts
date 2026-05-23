import { useState } from 'react';

export type AnimalType = 'monkey' | 'dog' | 'cat';
export type FoodType = 'banana' | 'bone' | 'fish';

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
