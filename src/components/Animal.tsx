import { motion } from 'framer-motion';

export type AnimalType = 'monkey' | 'dog' | 'cat';

interface AnimalProps {
  type: AnimalType;
  isHappy: boolean;
}

export const Animal = ({ type, isHappy }: AnimalProps) => {
  const emojiData = {
    monkey: { char: '🐒', label: '猴子' },
    dog: { char: '🐶', label: '小狗' },
    cat: { char: '🐱', label: '小猫' },
  };

  const { char, label } = emojiData[type] || emojiData.monkey;

  return (
    <motion.div 
      animate={isHappy ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
      transition={{ duration: 0.5 }}
      style={{ fontSize: '120px', display: 'flex', justifyContent: 'center' }}
      role="img"
      aria-label={label}
    >
      {char}
    </motion.div>
  );
};
