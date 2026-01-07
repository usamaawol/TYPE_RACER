import { motion } from 'framer-motion';
import { Gauge, Target, Clock, Timer, AlertCircle } from 'lucide-react';
import { Progress } from './ui/progress';

interface GameStatsProps {
  userWpm: number;
  aiWpm: number;
  accuracy: number;
  totalErrors: number;
  elapsedTime: number;
  timeRemaining: number | null;
  isRacing: boolean;
  showAI?: boolean;
}

export function GameStats({ 
  userWpm, 
  aiWpm, 
  accuracy,
  totalErrors,
  elapsedTime, 
  timeRemaining,
  isRacing,
  showAI = true 
}: GameStatsProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(Math.abs(seconds) / 60);
    const secs = Math.abs(seconds) % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isTimeWarning = timeRemaining !== null && timeRemaining <= 30;
  const isTimeCritical = timeRemaining !== null && timeRemaining <= 10;

  // Accuracy color based on value
  const getAccuracyColor = () => {
    if (accuracy >= 95) return 'text-green-500';
    if (accuracy >= 80) return 'text-accent';
    return 'text-destructive';
  };

  return (
    <div className="p-4 rounded-xl bg-card border border-border">
      <div className={`grid gap-4 ${showAI ? 'grid-cols-2 md:grid-cols-6' : 'grid-cols-2 md:grid-cols-5'}`}>
        {/* Your WPM */}
        <motion.div
          className="p-3 rounded-lg bg-muted border border-primary/30 text-center"
          animate={isRacing ? { borderColor: ['hsl(var(--primary) / 0.3)', 'hsl(var(--primary) / 0.6)', 'hsl(var(--primary) / 0.3)'] } : {}}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Gauge className="w-4 h-4 mx-auto mb-1 text-primary" />
          <div className="text-2xl font-display text-primary text-glow-cyan">
            {userWpm}
          </div>
          <div className="text-xs text-muted-foreground">WPM</div>
        </motion.div>

        {/* AI WPM - only show in compete mode */}
        {showAI && (
          <motion.div
            className="p-3 rounded-lg bg-muted border border-secondary/30 text-center"
            animate={isRacing ? { borderColor: ['hsl(var(--secondary) / 0.3)', 'hsl(var(--secondary) / 0.6)', 'hsl(var(--secondary) / 0.3)'] } : {}}
            transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
          >
            <Gauge className="w-4 h-4 mx-auto mb-1 text-secondary" />
            <div className="text-2xl font-display text-secondary text-glow-magenta">
              {aiWpm}
            </div>
            <div className="text-xs text-muted-foreground">AI WPM</div>
          </motion.div>
        )}

        {/* Accuracy */}
        <div className="p-3 rounded-lg bg-muted border border-accent/30 text-center">
          <Target className="w-4 h-4 mx-auto mb-1 text-accent" />
          <div className={`text-2xl font-display ${getAccuracyColor()}`}>
            {accuracy}%
          </div>
          <div className="text-xs text-muted-foreground">Accuracy</div>
        </div>

        {/* Errors */}
        <div className="p-3 rounded-lg bg-muted border border-destructive/30 text-center">
          <AlertCircle className="w-4 h-4 mx-auto mb-1 text-destructive" />
          <div className="text-2xl font-display text-destructive">
            {totalErrors}
          </div>
          <div className="text-xs text-muted-foreground">Errors</div>
        </div>

        {/* Time Elapsed */}
        <div className="p-3 rounded-lg bg-muted border border-border text-center">
          <Clock className="w-4 h-4 mx-auto mb-1 text-foreground" />
          <div className="text-2xl font-display text-foreground">
            {formatTime(elapsedTime)}
          </div>
          <div className="text-xs text-muted-foreground">Elapsed</div>
        </div>

        {/* Time Remaining */}
        <motion.div 
          className={`p-3 rounded-lg bg-muted border text-center ${
            isTimeCritical 
              ? 'border-destructive/50' 
              : isTimeWarning 
                ? 'border-accent/50' 
                : 'border-border'
          }`}
          animate={isTimeCritical && isRacing ? { 
            scale: [1, 1.02, 1],
            borderColor: ['hsl(var(--destructive) / 0.5)', 'hsl(var(--destructive) / 0.8)', 'hsl(var(--destructive) / 0.5)']
          } : {}}
          transition={{ repeat: Infinity, duration: 0.5 }}
        >
          <Timer className={`w-4 h-4 mx-auto mb-1 ${
            isTimeCritical ? 'text-destructive' : isTimeWarning ? 'text-accent' : 'text-foreground'
          }`} />
          <div className={`text-2xl font-display ${
            isTimeCritical ? 'text-destructive' : isTimeWarning ? 'text-accent text-glow-yellow' : 'text-foreground'
          }`}>
            {timeRemaining !== null ? formatTime(timeRemaining) : '--:--'}
          </div>
          <div className="text-xs text-muted-foreground">Remaining</div>
        </motion.div>
      </div>

      {/* Visual Progress Bars */}
      {isRacing && (
        <div className="mt-4 space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Accuracy</span>
              <span>{accuracy}%</span>
            </div>
            <Progress value={accuracy} className="h-2" />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Speed Progress</span>
              <span>{userWpm} WPM</span>
            </div>
            <Progress value={Math.min((userWpm / 100) * 100, 100)} className="h-2" />
          </div>
        </div>
      )}
    </div>
  );
}