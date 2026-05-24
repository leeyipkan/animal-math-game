import { useState } from 'react';

export type AnimalType = 'monkey' | 'dog' | 'cat' | 'rabbit' | 'bear' | 'panda';
export type FoodType = 'banana' | 'bone' | 'fish' | 'carrot' | 'honey' | 'bamboo';

const COMBINATIONS: { animal: AnimalType; food: FoodType; label: string }[] = [
  { animal: 'monkey', food: 'banana', label: '馬騮' },
  { animal: 'dog', food: 'bone', label: '狗狗' },
  { animal: 'cat', food: 'fish', label: '貓貓' },
  { animal: 'rabbit', food: 'carrot', label: '兔仔' },
  { animal: 'bear', food: 'honey', label: '熊仔' },
  { animal: 'panda', food: 'bamboo', label: '熊貓' },
];

export const useGame = () => {
  const getRandomCombo = () => COMBINATIONS[Math.floor(Math.random() * COMBINATIONS.length)];
  
  const [combo, setCombo] = useState(getRandomCombo());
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
    setCombo(getRandomCombo());
    setTarget(Math.floor(Math.random() * 5) + 1);
    setCount(0);
    setGameState('playing');
  };

  return { target, count, gameState, feed, nextLevel, animalType: combo.animal, foodType: combo.food, animalLabel: combo.label };
};
