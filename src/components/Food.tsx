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
