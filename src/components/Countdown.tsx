import { motion, AnimatePresence } from 'framer-motion';

interface CountdownProps {
  count: number | null;
}

export function Countdown({ count }: CountdownProps) {
  return (
    <AnimatePresence mode="wait">
      {count !== null && (
        <motion.div
          key={count}
          initial={{ scale: 2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
        >
          <motion.div
            className={`text-8xl md:text-9xl font-display font-bold ${
              count === 0 
                ? 'text-accent text-glow-yellow' 
                : 'text-primary text-glow-cyan'
            }`}
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: count === 0 ? [0, 5, -5, 0] : 0
            }}
            transition={{ duration: 0.5 }}
          >
            {count === 0 ? 'GO!' : count}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
