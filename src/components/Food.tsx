import { motion } from 'framer-motion';

export type FoodType = 'banana' | 'bone' | 'fish' | 'carrot' | 'honey' | 'bamboo';

interface FoodProps {
  type: FoodType;
  onFeed: () => void;
}

const COLLISION_THRESHOLD_Y = 150;

export const Food = ({ type, onFeed }: FoodProps) => {
  const emojiData = {
    banana: { char: '🍌', label: '香蕉' },
    bone: { char: '🦴', label: '骨頭' },
    fish: { char: '🐟', label: '魚仔' },
    carrot: { char: '🥕', label: '紅蘿蔔' },
    honey: { char: '🍯', label: '蜜糖' },
    bamboo: { char: '🎋', label: '竹' },
  };

  const { char, label } = emojiData[type] || emojiData.banana;

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={1}
      onDragEnd={(_, info) => {
        // Simple hit detection logic: if dragged near center (where animal is)
        // We use window.innerHeight / 2 as the assumed vertical center of the animal.
        const animalY = window.innerHeight / 2;
        if (Math.abs(info.point.y - animalY) < COLLISION_THRESHOLD_Y) {
           onFeed();
        }
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9, cursor: 'grabbing' }}
      style={{ fontSize: '60px', cursor: 'grab', display: 'inline-block' }}
      role="img"
      aria-label={label}
    >
      {char}
    </motion.div>
  );
};
