import { useState } from 'react';
import { motion } from 'framer-motion';
import { Keyboard, Bot, Zap, Target, Eye, Hand, Gauge, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';

export type QuickMode = 'practice' | 'compete' | 'quick';
export type TextType = 'random' | 'quotes' | 'motivational' | 'proverbs';

interface LandingPageProps {
  onModeSelect: (mode: QuickMode, textType: TextType) => void;
}

export function LandingPage({ onModeSelect }: LandingPageProps) {
  const [selectedMode, setSelectedMode] = useState<QuickMode | null>(null);
  const [selectedTextType, setSelectedTextType] = useState<TextType>('random');
  const [showError, setShowError] = useState(false);

  const tips = [
    { icon: Eye, text: "Look at the screen, not the keyboard" },
    { icon: Hand, text: "Maintain correct finger position" },
    { icon: Target, text: "Focus on accuracy before speed" },
    { icon: Gauge, text: "Keep a steady typing rhythm" },
  ];

  const textTypes: { value: TextType; label: string }[] = [
    { value: 'random', label: 'Random Text' },
    { value: 'quotes', label: 'Quotes' },
    { value: 'motivational', label: 'Motivational' },
    { value: 'proverbs', label: 'Proverbs' },
  ];

  const handleStart = () => {
    if (!selectedMode) {
      setShowError(true);
      return;
    }
    setShowError(false);
    onModeSelect(selectedMode, selectedTextType);
  };

  const handleModeClick = (mode: 'practice' | 'compete') => {
    setSelectedMode(mode);
    setShowError(false);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 transition-colors">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="w-10" />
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
            Master your typing skills • Challenge yourself or the AI
          </p>
        </motion.header>

        {/* Mode Selection */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2"
        >
          <Button
            onClick={() => handleModeClick('practice')}
            variant="outline"
            className={`h-auto py-8 flex flex-col gap-3 border-2 transition-all hover:scale-[1.02] ${
              selectedMode === 'practice' 
                ? 'border-primary bg-primary/10' 
                : 'border-primary/50 hover:border-primary hover:bg-primary/10'
            }`}
          >
            <Keyboard className="w-10 h-10 text-primary" />
            <span className="text-lg font-display text-foreground">Practice Alone</span>
            <span className="text-xs text-muted-foreground font-mono">Improve at your own pace</span>
          </Button>

          <Button
            onClick={() => handleModeClick('compete')}
            variant="outline"
            className={`h-auto py-8 flex flex-col gap-3 border-2 transition-all hover:scale-[1.02] ${
              selectedMode === 'compete' 
                ? 'border-secondary bg-secondary/10' 
                : 'border-secondary/50 hover:border-secondary hover:bg-secondary/10'
            }`}
          >
            <Bot className="w-10 h-10 text-secondary" />
            <span className="text-lg font-display text-foreground">Compete With AI</span>
            <span className="text-xs text-muted-foreground font-mono">Race against the bot</span>
          </Button>
        </motion.section>

        {/* Text Type Selection */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-6 rounded-2xl bg-card border border-border"
        >
          <h2 className="text-lg font-display text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            Select Text Type
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {textTypes.map((type) => (
              <Button
                key={type.value}
                onClick={() => setSelectedTextType(type.value)}
                variant="outline"
                className={`py-3 transition-all ${
                  selectedTextType === type.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <span className="text-sm font-mono">{type.label}</span>
              </Button>
            ))}
          </div>
        </motion.section>

        {/* Error Message */}
        {showError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 p-4 rounded-lg bg-destructive/10 border border-destructive text-destructive"
          >
            <AlertCircle className="w-5 h-5" />
            <span className="font-mono text-sm">Please select a mode before starting.</span>
          </motion.div>
        )}

        {/* Start Button - Always visible */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center"
        >
          <Button
            onClick={handleStart}
            size="lg"
            disabled={!selectedMode}
            className={`px-12 py-6 text-xl font-display transition-all ${
              selectedMode 
                ? 'bg-primary hover:bg-primary/90 text-primary-foreground box-glow-cyan hover:scale-105' 
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            }`}
          >
            <Zap className="w-6 h-6 mr-3" />
            {selectedMode ? 'Continue to Setup' : 'Select a Mode to Start'}
          </Button>
        </motion.div>

        {/* Game Rules */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl bg-card border border-border"
        >
          <h2 className="text-lg font-display text-foreground mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Game Rules
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground font-mono">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Type each word accurately and press <span className="text-primary font-bold">SPACE</span> to continue
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Avoid mistakes to maintain high accuracy
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Manage your time wisely in timed sessions
            </li>
          </ul>
        </motion.section>

        {/* Typing Tips */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-card border border-border"
        >
          <h2 className="text-lg font-display text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            Typing Tips
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + index * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted"
              >
                <tip.icon className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-foreground font-mono">{tip.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Motivational Message */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-border"
        >
          <p className="text-lg font-display text-foreground">
            "Practice a little every day, and watch your speed soar!"
          </p>
          <p className="text-sm text-muted-foreground mt-2 font-mono">
            Consistent practice builds muscle memory 💪
          </p>
        </motion.section>
      </div>
    </div>
  );
}