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
