import { motion } from 'framer-motion';
import { AlignLeft, Clock } from 'lucide-react';

interface SessionSettingsProps {
  lines: number;
  duration: number;
  onLinesChange: (lines: number) => void;
  onDurationChange: (duration: number) => void;
  disabled?: boolean;
}

const lineOptions = [3, 5, 7, 10];
const durationOptions = [
  { value: 60, label: '1 min' },
  { value: 120, label: '2 min' },
  { value: 180, label: '3 min' },
  { value: 300, label: '5 min' },
  { value: 360, label: '6 min' },
];

export function SessionSettings({ 
  lines, 
  duration, 
  onLinesChange, 
  onDurationChange, 
  disabled 
}: SessionSettingsProps) {
  return (
    <div className="space-y-4">
      {/* Lines per session */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <AlignLeft className="w-4 h-4" />
          <span>Lines per session</span>
        </div>
        <div className="flex gap-2">
          {lineOptions.map((option) => (
            <motion.button
              key={option}
              onClick={() => onLinesChange(option)}
              disabled={disabled}
              whileHover={{ scale: disabled ? 1 : 1.05 }}
              whileTap={{ scale: disabled ? 1 : 0.95 }}
              className={`flex-1 py-2 px-3 rounded-lg border text-sm font-mono transition-all ${
                lines === option
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-muted-foreground/50'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {option}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Session duration</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {durationOptions.map(({ value, label }) => (
            <motion.button
              key={value}
              onClick={() => onDurationChange(value)}
              disabled={disabled}
              whileHover={{ scale: disabled ? 1 : 1.05 }}
              whileTap={{ scale: disabled ? 1 : 0.95 }}
              className={`py-2 px-4 rounded-lg border text-sm font-mono transition-all ${
                duration === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-card text-muted-foreground hover:border-muted-foreground/50'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {label}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
