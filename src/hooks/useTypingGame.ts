import { useState, useEffect, useCallback, useRef } from 'react';
import { Difficulty, TextType, generateLines, getRandomAISpeed } from '@/lib/firebase';
import { GameMode } from '@/components/ModeSelector';

type GameState = 'idle' | 'countdown' | 'racing' | 'finished';

interface SessionConfig {
  lines: number;
  duration: number;
}

interface GameStats {
  wpm: number;
  accuracy: number;
  errors: number;
  time: number;
}

export function useTypingGame() {
  const [mode, setMode] = useState<GameMode>('compete');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [textType, setTextType] = useState<TextType>('random');
  const [sessionConfig, setSessionConfig] = useState<SessionConfig>({ lines: 5, duration: 180 });
  const [lines, setLines] = useState<string[][]>([]);
  const [gameState, setGameState] = useState<GameState>('idle');
  const [countdown, setCountdown] = useState<number | null>(null);
  
  // User state
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [typedChars, setTypedChars] = useState('');
  const [userProgress, setUserProgress] = useState(0);
  const [userWpm, setUserWpm] = useState(0);
  const [totalTypedChars, setTotalTypedChars] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalErrors, setTotalErrors] = useState(0);
  
  // AI state
  const [aiProgress, setAiProgress] = useState(0);
  const [aiWpm, setAiWpm] = useState(0);
  const [aiTargetSpeed, setAiTargetSpeed] = useState(0);
  
  // Timing
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  
  // Result
  const [userWon, setUserWon] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [finalStats, setFinalStats] = useState<GameStats>({ wpm: 0, accuracy: 100, errors: 0, time: 0 });
  
  const aiIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Flatten lines to get all words
  const words = lines.flat();
  const totalWordsCount = words.length;

  // Calculate global word index
  const globalWordIndex = lines.slice(0, currentLineIndex).reduce((sum, line) => sum + line.length, 0) + currentWordIndex;

  // Load lines when difficulty, line count, or text type changes
  useEffect(() => {
    const newLines = generateLines(difficulty, sessionConfig.lines, textType);
    setLines(newLines);
  }, [difficulty, sessionConfig.lines, textType]);

  // Calculate accuracy
  const accuracy = totalTypedChars > 0 
    ? Math.round((correctChars / totalTypedChars) * 100) 
    : 100;

  // Start the game
  const startGame = useCallback(async () => {
    // Reset all state
    setCurrentLineIndex(0);
    setCurrentWordIndex(0);
    setTypedChars('');
    setUserProgress(0);
    setUserWpm(0);
    setTotalTypedChars(0);
    setCorrectChars(0);
    setTotalErrors(0);
    setAiProgress(0);
    setAiWpm(0);
    setElapsedTime(0);
    setStartTime(null);
    setShowResult(false);
    setTimeRemaining(sessionConfig.duration);
    
    // Load fresh lines with current text type
    const newLines = generateLines(difficulty, sessionConfig.lines, textType);
    setLines(newLines);
    
    // Set AI speed with some randomness (only in compete mode)
    if (mode === 'compete') {
      const baseSpeed = getRandomAISpeed(difficulty);
      setAiTargetSpeed(baseSpeed);
    }
    
    // Start countdown
    setGameState('countdown');
    setCountdown(3);
    
    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev === null) return null;
        if (prev <= 1) {
          clearInterval(countdownInterval);
          setGameState('racing');
          setStartTime(Date.now());
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Clear countdown after "GO!"
    setTimeout(() => {
      setCountdown(null);
    }, 3500);
  }, [difficulty, mode, sessionConfig, textType]);

  // Replay function - resets and starts immediately
  const replay = useCallback(() => {
    // Clear any running intervals
    if (aiIntervalRef.current) clearInterval(aiIntervalRef.current);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    
    // Reset and start
    setShowResult(false);
    setGameState('idle');
    
    // Small delay then start
    setTimeout(() => {
      startGame();
    }, 100);
  }, [startGame]);

  // AI typing simulation (only in compete mode)
  useEffect(() => {
    if (gameState !== 'racing' || mode !== 'compete') return;
    
    const totalChars = words.join(' ').length;
    
    let currentSpeed = aiTargetSpeed;
    let pauseCounter = 0;
    
    aiIntervalRef.current = setInterval(() => {
      setAiProgress(prev => {
        if (prev >= 100) {
          if (aiIntervalRef.current) {
            clearInterval(aiIntervalRef.current);
          }
          return 100;
        }
        
        pauseCounter++;
        if (pauseCounter % 50 === 0 && Math.random() > 0.7) {
          return prev;
        }
        
        const speedVariation = 0.8 + Math.random() * 0.4;
        currentSpeed = aiTargetSpeed * speedVariation;
        
        const progressPerSecond = (currentSpeed * 5 / totalChars) * 100 / 60;
        const increment = progressPerSecond / 10;
        
        return Math.min(prev + increment, 100);
      });
      
      setAiWpm(Math.round(currentSpeed));
    }, 100);
    
    return () => {
      if (aiIntervalRef.current) {
        clearInterval(aiIntervalRef.current);
      }
    };
  }, [gameState, aiTargetSpeed, words, mode]);

  // Timer with countdown
  useEffect(() => {
    if (gameState !== 'racing') return;
    
    timerIntervalRef.current = setInterval(() => {
      if (startTime) {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setElapsedTime(elapsed);
        
        const remaining = sessionConfig.duration - elapsed;
        setTimeRemaining(remaining);
        
        // Time's up!
        if (remaining <= 0) {
          setGameState('finished');
          setUserWon(userProgress >= (mode === 'compete' ? aiProgress : 100));
          setFinalStats({
            wpm: userWpm,
            accuracy,
            errors: totalErrors,
            time: elapsed
          });
          setShowResult(true);
          if (aiIntervalRef.current) clearInterval(aiIntervalRef.current);
          if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        }
      }
    }, 1000);
    
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [gameState, startTime, sessionConfig.duration, userProgress, aiProgress, mode, userWpm, accuracy, totalErrors]);

  // Calculate user WPM
  useEffect(() => {
    if (!startTime || gameState !== 'racing') return;
    
    const elapsedMinutes = (Date.now() - startTime) / 1000 / 60;
    if (elapsedMinutes > 0) {
      const wordsTyped = globalWordIndex + (typedChars.length > 0 ? typedChars.length / 5 : 0);
      setUserWpm(Math.round(wordsTyped / elapsedMinutes) || 0);
    }
  }, [globalWordIndex, typedChars, startTime, gameState]);

  // Update user progress
  useEffect(() => {
    if (totalWordsCount === 0) return;
    const progress = (globalWordIndex / totalWordsCount) * 100;
    setUserProgress(progress);
  }, [globalWordIndex, totalWordsCount]);

  // Check for game end
  useEffect(() => {
    if (gameState !== 'racing') return;
    
    // User finished all words
    if (userProgress >= 100) {
      const elapsed = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
      setGameState('finished');
      setUserWon(true);
      setFinalStats({
        wpm: userWpm,
        accuracy,
        errors: totalErrors,
        time: elapsed
      });
      setShowResult(true);
      if (aiIntervalRef.current) clearInterval(aiIntervalRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      return;
    }
    
    // AI finished (only in compete mode)
    if (mode === 'compete' && aiProgress >= 99.9) {
      const elapsed = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
      setGameState('finished');
      setUserWon(false);
      setFinalStats({
        wpm: userWpm,
        accuracy,
        errors: totalErrors,
        time: elapsed
      });
      setShowResult(true);
      if (aiIntervalRef.current) clearInterval(aiIntervalRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
  }, [userProgress, aiProgress, gameState, mode, userWpm, accuracy, totalErrors, startTime]);

  // Handle typing
  const handleType = useCallback((value: string) => {
    if (gameState !== 'racing') return;
    
    const currentLine = lines[currentLineIndex];
    if (!currentLine) return;
    
    const currentWord = currentLine[currentWordIndex];
    if (!currentWord) return;
    
    if (value.endsWith(' ')) {
      const typedWord = value.trim();
      
      let correct = 0;
      let errors = 0;
      for (let i = 0; i < Math.max(typedWord.length, currentWord.length); i++) {
        if (i < typedWord.length && i < currentWord.length && typedWord[i] === currentWord[i]) {
          correct++;
        } else {
          errors++;
        }
      }
      
      setTotalTypedChars(prev => prev + typedWord.length);
      setCorrectChars(prev => prev + correct);
      setTotalErrors(prev => prev + errors);
      
      // Move to next word
      if (currentWordIndex < currentLine.length - 1) {
        setCurrentWordIndex(prev => prev + 1);
      } else if (currentLineIndex < lines.length - 1) {
        // Move to next line
        setCurrentLineIndex(prev => prev + 1);
        setCurrentWordIndex(0);
      } else {
        // All done - this will trigger the game end check
        setCurrentLineIndex(lines.length);
        setCurrentWordIndex(0);
      }
      
      setTypedChars('');
      return;
    }
    
    setTypedChars(value);
    
    if (value.length > typedChars.length) {
      const newChar = value[value.length - 1];
      const expectedChar = currentWord[value.length - 1];
      setTotalTypedChars(prev => prev + 1);
      if (newChar === expectedChar) {
        setCorrectChars(prev => prev + 1);
      } else {
        setTotalErrors(prev => prev + 1);
      }
    }
  }, [gameState, lines, currentLineIndex, currentWordIndex, typedChars]);

  const resetGame = useCallback(() => {
    setGameState('idle');
    setShowResult(false);
    setCurrentLineIndex(0);
    setCurrentWordIndex(0);
    setTypedChars('');
    setUserProgress(0);
    setAiProgress(0);
    setUserWpm(0);
    setAiWpm(0);
    setElapsedTime(0);
    setTimeRemaining(null);
    setTotalTypedChars(0);
    setCorrectChars(0);
    setTotalErrors(0);
    if (aiIntervalRef.current) clearInterval(aiIntervalRef.current);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
  }, []);

  const updateSessionConfig = useCallback((config: Partial<SessionConfig>) => {
    setSessionConfig(prev => ({ ...prev, ...config }));
  }, []);

  return {
    // State
    mode,
    difficulty,
    textType,
    sessionConfig,
    lines,
    words,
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
    
    // Actions
    setMode,
    setDifficulty,
    setTextType,
    updateSessionConfig,
    startGame,
    handleType,
    resetGame,
    replay,
  };
}