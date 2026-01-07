import { motion } from 'framer-motion';
import { Zap, Flame, Rocket } from 'lucide-react';
import { Difficulty, getAISpeedRange } from '@/lib/firebase';

interface DifficultySelectorProps {
  selected: Difficulty;
  onSelect: (difficulty: Difficulty) => void;
  disabled?: boolean;
  showAISpeed?: boolean;
}

const difficulties: { value: Difficulty; label: string; icon: typeof Zap; description: string }[] = [
  { 
    value: 'beginner', 
    label: 'Beginner', 
    icon: Zap,
    description: 'Simple words'
  },
  { 
    value: 'medium', 
    label: 'Medium', 
    icon: Flame,
    description: 'Longer phrases'
  },
  { 
    value: 'advanced', 
    label: 'Advanced', 
    icon: Rocket,
    description: 'Code & complex'
  },
];

export function DifficultySelector({ selected, onSelect, disabled, showAISpeed = true }: DifficultySelectorProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {difficulties.map(({ value, label, icon: Icon, description }) => {
        const isSelected = selected === value;
        const speedRange = getAISpeedRange(value);
        
        return (
          <motion.button
            key={value}
            onClick={() => onSelect(value)}
            disabled={disabled}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            className={`flex-1 p-4 rounded-lg border-2 transition-all ${
              isSelected
                ? 'border-primary bg-primary/10 box-glow-cyan'
                : 'border-border bg-card hover:border-muted-foreground/50'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex flex-col items-center gap-2">
              <Icon className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`font-display text-sm ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                {label}
              </span>
              <span className="text-xs text-muted-foreground">
                {description}
              </span>
              {showAISpeed && (
                <span className={`text-xs ${isSelected ? 'text-primary/80' : 'text-muted-foreground'}`}>
                  AI: {speedRange.min}-{speedRange.max} WPM
                </span>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
