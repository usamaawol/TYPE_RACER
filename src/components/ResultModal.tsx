import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Frown, RotateCcw, Sparkles, Award, Target, Gauge, Clock, AlertCircle, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface GameStats {
  wpm: number;
  accuracy: number;
  errors: number;
  time: number;
}

interface ResultModalProps {
  isOpen: boolean;
  userWon: boolean;
  finalStats: GameStats;
  aiWpm: number;
  onReplay: () => void;
  onQuit: () => void;
  isPracticeMode?: boolean;
}

export function ResultModal({ 
  isOpen, 
  userWon, 
  finalStats,
  aiWpm, 
  onReplay,
  onQuit,
  isPracticeMode = false 
}: ResultModalProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getMessage = () => {
    if (isPracticeMode) {
      return "Well done! Keep practicing 💪";
    }
    if (userWon) {
      return "Congratulations! You defeated the AI 🎉";
    }
    return "I won this turn 😅 Try your best next time!";
  };

  const getTitle = () => {
    if (isPracticeMode) return 'SESSION COMPLETE!';
    return userWon ? 'YOU WIN!' : 'AI WINS!';
  };

  const showConfetti = isPracticeMode || userWon;
  const borderClass = isPracticeMode 
    ? 'border-primary box-glow-cyan'
    : userWon 
      ? 'border-accent box-glow-yellow' 
      : 'border-secondary box-glow-magenta';
  const titleClass = isPracticeMode 
    ? 'text-primary text-glow-cyan'
    : userWon 
      ? 'text-accent text-glow-yellow' 
      : 'text-secondary text-glow-magenta';

  // Accuracy color based on value
  const getAccuracyColor = () => {
    if (finalStats.accuracy >= 95) return 'text-green-500';
    if (finalStats.accuracy >= 80) return 'text-accent';
    return 'text-destructive';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md p-4"
        >
          {/* Confetti effect for wins */}
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    backgroundColor: ['#00FFFF', '#FF00FF', '#FFFF00', '#00FF00', '#FF6B6B'][i % 5],
                  }}
                  initial={{ y: -20, opacity: 1, rotate: 0 }}
                  animate={{ 
                    y: '100vh', 
                    opacity: 0, 
                    rotate: 720,
                    x: (Math.random() - 0.5) * 200
                  }}
                  transition={{ 
                    duration: 2 + Math.random() * 2, 
                    delay: Math.random() * 0.5,
                    ease: 'easeOut'
                  }}
                />
              ))}
            </div>
          )}

          <motion.div
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            transition={{ type: 'spring', damping: 15 }}
            className={`relative ${isPracticeMode ? 'p-8' : 'p-6'} rounded-2xl border-2 max-w-lg w-full text-center bg-card max-h-[85vh] overflow-y-auto ${borderClass}`}
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className={`${isPracticeMode ? 'mb-4' : 'mb-2'}`}
            >
              {isPracticeMode ? (
                <Award className="w-16 h-16 mx-auto text-primary" />
              ) : userWon ? (
                <Trophy className="w-16 h-16 mx-auto text-accent" />
              ) : (
                <Frown className="w-16 h-16 mx-auto text-secondary" />
              )}
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={`text-2xl font-display font-bold ${isPracticeMode ? 'mb-3' : 'mb-1'} ${titleClass}`}
            >
              {getTitle()}
            </motion.h2>

            {/* Message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className={`text-base text-foreground ${isPracticeMode ? 'mb-6' : 'mb-4'}`}
            >
              {getMessage()}
            </motion.p>

            {/* Final Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className={`grid grid-cols-2 gap-3 ${isPracticeMode ? 'mb-6' : 'mb-4'}`}
            >
              {/* WPM */}
              <div className={`${isPracticeMode ? 'p-4' : 'p-3'} rounded-lg bg-muted`}>
                <Gauge className="w-5 h-5 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-display text-primary">{finalStats.wpm}</div>
                <div className="text-xs text-muted-foreground">Final WPM</div>
              </div>

              {/* Accuracy */}
              <div className={`${isPracticeMode ? 'p-4' : 'p-3'} rounded-lg bg-muted`}>
                <Target className="w-5 h-5 mx-auto mb-2 text-accent" />
                <div className={`text-2xl font-display ${getAccuracyColor()}`}>{finalStats.accuracy}%</div>
                <div className="text-xs text-muted-foreground">Accuracy</div>
              </div>

              {/* Errors */}
              <div className={`${isPracticeMode ? 'p-4' : 'p-3'} rounded-lg bg-muted`}>
                <AlertCircle className="w-5 h-5 mx-auto mb-2 text-destructive" />
                <div className="text-2xl font-display text-destructive">{finalStats.errors}</div>
                <div className="text-xs text-muted-foreground">Total Errors</div>
              </div>

              {/* Time */}
              <div className={`${isPracticeMode ? 'p-4' : 'p-3'} rounded-lg bg-muted`}>
                <Clock className="w-5 h-5 mx-auto mb-2 text-foreground" />
                <div className="text-2xl font-display text-foreground">{formatTime(finalStats.time)}</div>
                <div className="text-xs text-muted-foreground">Total Time</div>
              </div>
            </motion.div>

            {/* AI WPM comparison (only in compete mode) */}
            {!isPracticeMode && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mb-4 p-3 rounded-lg bg-muted"
              >
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Your Speed</span>
                  <span className="text-primary font-display">{finalStats.wpm} WPM</span>
                </div>
                <Progress value={(finalStats.wpm / Math.max(finalStats.wpm, aiWpm)) * 100} className="h-2 my-2" />
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">AI Speed</span>
                  <span className="text-secondary font-display">{aiWpm} WPM</span>
                </div>
                <Progress value={(aiWpm / Math.max(finalStats.wpm, aiWpm)) * 100} className="h-2 mt-2" />
              </motion.div>
            )}

            {/* Accuracy Progress - Only in Practice Mode to save space in Compete Mode */}
            {isPracticeMode && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mb-6"
              >
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>Accuracy Level</span>
                  <span>{finalStats.accuracy >= 95 ? 'Excellent!' : finalStats.accuracy >= 80 ? 'Good' : 'Keep practicing'}</span>
                </div>
                <Progress value={finalStats.accuracy} className="h-3" />
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="flex gap-3"
            >
              <Button
                onClick={onQuit}
                size="lg"
                variant="outline"
                className="flex-1 font-display"
              >
                <Home className="w-5 h-5 mr-2" />
                Quit
              </Button>
              <Button
                onClick={onReplay}
                size="lg"
                className="flex-1 font-display bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Replay
              </Button>
            </motion.div>

            {/* Sparkles decoration */}
            <Sparkles className="absolute top-4 right-4 w-6 h-6 text-accent animate-pulse" />
            <Sparkles className="absolute bottom-4 left-4 w-6 h-6 text-primary animate-pulse" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}