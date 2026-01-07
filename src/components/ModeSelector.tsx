import { motion } from 'framer-motion';
import { User, Bot, Swords } from 'lucide-react';

export type GameMode = 'practice' | 'compete';

interface ModeSelectorProps {
  selected: GameMode;
  onSelect: (mode: GameMode) => void;
  disabled?: boolean;
}

const modes: { value: GameMode; label: string; icon: typeof User; description: string }[] = [
  { 
    value: 'practice', 
    label: 'Practice Alone', 
    icon: User,
    description: 'Improve at your own pace'
  },
  { 
    value: 'compete', 
    label: 'Compete with AI', 
    icon: Swords,
    description: 'Race against the bot!'
  },
];

export function ModeSelector({ selected, onSelect, disabled }: ModeSelectorProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {modes.map(({ value, label, icon: Icon, description }) => {
        const isSelected = selected === value;
        const isPractice = value === 'practice';
        
        return (
          <motion.button
            key={value}
            onClick={() => onSelect(value)}
            disabled={disabled}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            className={`flex-1 p-5 rounded-xl border-2 transition-all ${
              isSelected
                ? isPractice 
                  ? 'border-primary bg-primary/10 box-glow-cyan'
                  : 'border-secondary bg-secondary/10 box-glow-magenta'
                : 'border-border bg-card hover:border-muted-foreground/50'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex flex-col items-center gap-3">
              <div className={`p-3 rounded-full ${
                isSelected 
                  ? isPractice ? 'bg-primary/20' : 'bg-secondary/20'
                  : 'bg-muted'
              }`}>
                <Icon className={`w-8 h-8 ${
                  isSelected 
                    ? isPractice ? 'text-primary' : 'text-secondary'
                    : 'text-muted-foreground'
                }`} />
              </div>
              <span className={`font-display text-base ${
                isSelected 
                  ? isPractice ? 'text-primary text-glow-cyan' : 'text-secondary text-glow-magenta'
                  : 'text-foreground'
              }`}>
                {label}
              </span>
              <span className="text-xs text-muted-foreground text-center">
                {description}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
