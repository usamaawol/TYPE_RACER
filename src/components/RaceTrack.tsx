import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';

interface RaceTrackProps {
  userProgress: number;
  aiProgress: number;
  isRacing: boolean;
  showAI?: boolean;
}

function Lane({ 
  progress, 
  isRacing, 
  isUser, 
  label 
}: { 
  progress: number; 
  isRacing: boolean; 
  isUser: boolean;
  label: string;
}) {
  const Icon = isUser ? User : Bot;
  const colorClass = isUser ? 'primary' : 'secondary';
  const glowClass = isUser ? 'box-glow-cyan' : 'box-glow-magenta';
  const textGlow = isUser ? 'text-glow-cyan' : 'text-glow-magenta';
  const progressClass = isUser ? 'progress-user' : 'progress-ai';
  const racerClass = isUser ? 'racer-user' : 'racer-ai';

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 text-${colorClass}`} />
        <span className={`text-sm font-display text-${colorClass} ${textGlow}`}>{label}</span>
        <span className="ml-auto text-xs font-mono text-muted-foreground">
          {Math.round(progress)}%
        </span>
      </div>
      <div className={`relative h-14 rounded-lg bg-muted overflow-hidden border border-${colorClass}/30`}>
        {/* Track markings */}
        <div className="absolute inset-0 flex">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="flex-1 border-r border-dashed border-muted-foreground/20"
            />
          ))}
        </div>
        
        {/* Start line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
        
        {/* Finish line */}
        <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-b from-accent via-background to-accent" style={{
          backgroundSize: '100% 8px',
          backgroundImage: 'repeating-linear-gradient(0deg, hsl(var(--accent)), hsl(var(--accent)) 4px, hsl(var(--background)) 4px, hsl(var(--background)) 8px)'
        }} />
        
        {/* Progress bar */}
        <motion.div
          className={`absolute left-0 top-0 bottom-0 ${progressClass} opacity-30`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />
        
        {/* Racer */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 z-10"
          initial={{ left: '2%' }}
          animate={{ left: `${Math.min(progress, 95)}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        >
          <motion.div
            className={`w-10 h-10 rounded-full ${racerClass} flex items-center justify-center ${glowClass} ${isRacing ? 'animate-race-idle' : ''}`}
            animate={isRacing ? { scale: [1, 1.05, 1] } : {}}
            transition={{ repeat: Infinity, duration: isUser ? 0.3 : 0.25 }}
          >
            <Icon className={`w-5 h-5 text-${colorClass}-foreground`} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export function RaceTrack({ userProgress, aiProgress, isRacing, showAI = true }: RaceTrackProps) {
  return (
    <div className="w-full space-y-4">
      {/* User Lane */}
      <Lane progress={userProgress} isRacing={isRacing} isUser={true} label="YOU" />
      
      {/* AI Lane - only show in compete mode */}
      {showAI && (
        <Lane progress={aiProgress} isRacing={isRacing} isUser={false} label="AI RACER" />
      )}
      
      {/* Labels */}
      <div className="flex justify-between text-xs font-display text-muted-foreground">
        <span className="text-accent text-glow-yellow">START</span>
        <span className="text-accent text-glow-yellow">FINISH</span>
      </div>
    </div>
  );
}
