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
