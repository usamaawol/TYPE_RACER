import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Keyboard, Bot, Zap, Settings2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RaceTrack } from '@/components/RaceTrack';
import { TypingArea } from '@/components/TypingArea';
import { DifficultySelector } from '@/components/DifficultySelector';
import { SessionSettings } from '@/components/SessionSettings';
import { GameStats } from '@/components/GameStats';
import { Countdown } from '@/components/Countdown';
import { ResultModal } from '@/components/ResultModal';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LandingPage, QuickMode, TextType } from '@/components/LandingPage';
import { useTypingGame } from '@/hooks/useTypingGame';

type AppView = 'landing' | 'setup' | 'game';

const Index = () => {
  const [appView, setAppView] = useState<AppView>('landing');
  
  const {
    mode,
    difficulty,
    textType,
    sessionConfig,
    lines,
    gameState,
    countdown,
    currentLineIndex,
    currentWordIndex,
    typedChars,
    userProgress,
    aiProgress,
    userWpm,
    aiWpm,
    accuracy,
    totalErrors,
    elapsedTime,
    timeRemaining,
    userWon,
    showResult,
    finalStats,
    setMode,
    setDifficulty,
    setTextType,
    updateSessionConfig,
    startGame,
    handleType,
    resetGame,
    replay,
  } = useTypingGame();

  const isRacing = gameState === 'racing';
  const isIdle = gameState === 'idle';
  const isCompete = mode === 'compete';

  // Handle mode selection from landing page
  const handleModeSelect = (selectedMode: QuickMode, selectedTextType: TextType) => {
    setTextType(selectedTextType);
    if (selectedMode === 'quick') {
      setMode('practice');
      setAppView('game');
      setTimeout(() => startGame(), 100);
    } else {
      setMode(selectedMode);
      setAppView('setup');
    }
  };

  // Quit and return to landing
  const handleQuit = () => {
    resetGame();
    setAppView('landing');
  };

  // Start game from setup view
  const handleStartGame = () => {
    setAppView('game');
    startGame();
  };

  // Handle replay - stay in game view
  const handleReplay = () => {
    replay();
  };

  // Show landing page
  if (appView === 'landing') {
    return <LandingPage onModeSelect={handleModeSelect} />;
  }

  // Setup view - mode selection with settings
  if (appView === 'setup') {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 transition-colors">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4"
          >
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="sm" onClick={handleQuit}>
                <X className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center justify-center gap-3">
                <Keyboard className="w-8 h-8 md:w-10 md:h-10 text-primary animate-pulse-neon" />
                <h1 className="text-3xl md:text-5xl font-display font-bold text-primary text-glow-cyan">
                  TYPE RACER
                </h1>
                <Bot className="w-8 h-8 md:w-10 md:h-10 text-secondary animate-pulse-neon" />
              </div>
              <ThemeToggle />
            </div>
            <p className="text-muted-foreground font-mono text-sm md:text-base">
              {isCompete ? 'Race against AI • Type faster • Beat the bot!' : 'Practice typing • Improve your speed!'}
            </p>
          </motion.header>

          {/* Difficulty Selector */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-lg font-display text-foreground mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              Select Difficulty
            </h2>
            <DifficultySelector
              selected={difficulty}
              onSelect={setDifficulty}
              disabled={false}
              showAISpeed={isCompete}
            />
          </motion.section>

          {/* Session Settings */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="p-4 rounded-xl bg-card border border-border"
          >
            <SessionSettings
              lines={sessionConfig.lines}
              duration={sessionConfig.duration}
              onLinesChange={(lines) => updateSessionConfig({ lines })}
              onDurationChange={(duration) => updateSessionConfig({ duration })}
              disabled={false}
            />
          </motion.section>

          {/* Start Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center"
          >
            <Button
              onClick={handleStartGame}
              size="lg"
              className="px-12 py-6 text-xl font-display bg-primary hover:bg-primary/90 text-primary-foreground box-glow-cyan transition-all hover:scale-105"
            >
              <Play className="w-6 h-6 mr-3" />
              {isCompete ? 'Start Race' : 'Start Practice'}
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  // Game view
  return (
    <div className="min-h-screen bg-background p-4 md:p-8 transition-colors">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="flex items-center justify-between">
            {/* Quit button during game */}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleQuit}
              className="text-muted-foreground hover:text-destructive"
            >
              <X className="w-4 h-4 mr-2" />
              Quit
            </Button>
            <div className="flex items-center justify-center gap-3">
              <Keyboard className="w-8 h-8 md:w-10 md:h-10 text-primary animate-pulse-neon" />
              <h1 className="text-3xl md:text-5xl font-display font-bold text-primary text-glow-cyan">
                TYPE RACER
              </h1>
              <Bot className="w-8 h-8 md:w-10 md:h-10 text-secondary animate-pulse-neon" />
            </div>
            <ThemeToggle />
          </div>
          <p className="text-muted-foreground font-mono text-sm md:text-base">
            {isCompete ? 'Race against AI • Type faster • Beat the bot!' : 'Practice typing • Improve your speed!'}
          </p>
        </motion.header>

        {/* Race Track */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl bg-card border border-border"
        >
          <h2 className="text-lg font-display text-foreground mb-4">
            {isCompete ? '🏁 Race Track' : '📊 Progress'}
          </h2>
          <RaceTrack
            userProgress={userProgress}
            aiProgress={aiProgress}
            isRacing={isRacing}
            showAI={isCompete}
          />
        </motion.section>

        {/* Stats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <GameStats
            userWpm={userWpm}
            aiWpm={aiWpm}
            accuracy={accuracy}
            totalErrors={totalErrors}
            elapsedTime={elapsedTime}
            timeRemaining={timeRemaining}
            isRacing={isRacing}
            showAI={isCompete}
          />
        </motion.section>

        {/* Typing Area */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <TypingArea
            lines={lines}
            currentLineIndex={currentLineIndex}
            currentWordIndex={currentWordIndex}
            typedChars={typedChars}
            isActive={isRacing}
            onType={handleType}
            isComplete={gameState === 'finished'}
          />
        </motion.section>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-center text-sm text-muted-foreground font-mono"
        >
          <p>Type each word and press <span className="text-primary">SPACE</span> to move to the next word</p>
        </motion.footer>
      </div>

      {/* Countdown Overlay */}
      <Countdown count={countdown} />

      {/* Result Modal */}
      <ResultModal
        isOpen={showResult}
        userWon={userWon}
        finalStats={finalStats}
        aiWpm={aiWpm}
        onReplay={handleReplay}
        onQuit={handleQuit}
        isPracticeMode={!isCompete}
      />
    </div>
  );
};

export default Index;