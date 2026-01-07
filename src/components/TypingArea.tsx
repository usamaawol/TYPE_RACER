import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypingAreaProps {
  lines: string[][];
  currentLineIndex: number;
  currentWordIndex: number;
  typedChars: string;
  isActive: boolean;
  onType: (value: string) => void;
  isComplete: boolean;
}

export function TypingArea({
  lines,
  currentLineIndex,
  currentWordIndex,
  typedChars,
  isActive,
  onType,
  isComplete,
}: TypingAreaProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive]);

  const currentLine = lines[currentLineIndex] || [];
  const currentWord = currentLine[currentWordIndex] || '';

  const renderWord = (word: string, wordIdx: number, isCurrentLine: boolean) => {
    const isCurrentWord = isCurrentLine && wordIdx === currentWordIndex;
    const isPastWord = isCurrentLine && wordIdx < currentWordIndex;

    if (!isCurrentLine || isPastWord) {
      return (
        <span key={wordIdx} className={`mr-2 ${isPastWord ? 'text-primary/60' : 'text-muted-foreground/60'}`}>
          {word}
        </span>
      );
    }

    if (!isCurrentWord) {
      return (
        <span key={wordIdx} className="text-foreground mr-2">
          {word}
        </span>
      );
    }

    // Current word - show character-by-character highlighting
    return (
      <span key={wordIdx} className="mr-2 relative">
        {word.split('').map((char, charIndex) => {
          const typedChar = typedChars[charIndex];
          const isTyped = charIndex < typedChars.length;
          const isCorrect = typedChar === char;
          const isCursor = charIndex === typedChars.length;

          return (
            <span
              key={charIndex}
              className={`relative ${
                isTyped
                  ? isCorrect
                    ? 'text-primary text-glow-cyan'
                    : 'text-destructive bg-destructive/20'
                  : 'text-foreground'
              }`}
            >
              {isCursor && isActive && (
                <motion.span
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent"
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                />
              )}
              {char}
            </span>
          );
        })}
        {typedChars.length >= word.length && isActive && (
          <motion.span
            className="absolute right-0 top-0 bottom-0 w-0.5 bg-accent"
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.7 }}
          />
        )}
      </span>
    );
  };

  const renderLine = (line: string[], lineIdx: number) => {
    const isCurrentLine = lineIdx === currentLineIndex;
    const isPastLine = lineIdx < currentLineIndex;
    const isFutureLine = lineIdx > currentLineIndex;
    const isNearbyLine = Math.abs(lineIdx - currentLineIndex) <= 2;

    // Only show nearby lines for performance
    if (!isNearbyLine && lines.length > 5) {
      return null;
    }

    return (
      <motion.div
        key={lineIdx}
        initial={{ opacity: 0, x: -10 }}
        animate={{ 
          opacity: isPastLine ? 0.4 : isFutureLine ? 0.6 : 1,
          x: 0,
          scale: isCurrentLine ? 1 : 0.95,
        }}
        transition={{ duration: 0.2 }}
        className={`py-3 px-4 rounded-lg transition-all ${
          isCurrentLine 
            ? 'bg-primary/10 border border-primary/30' 
            : isPastLine 
              ? 'opacity-40' 
              : 'opacity-60'
        }`}
      >
        <div className="flex flex-wrap text-lg md:text-xl font-mono tracking-wide leading-relaxed">
          {line.map((word, wordIdx) => renderWord(word, wordIdx, isCurrentLine))}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Lines Display - Vertical Layout */}
      <div 
        className="p-4 rounded-xl bg-card border border-border min-h-[200px] space-y-2 cursor-text overflow-y-auto max-h-[400px]"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.length === 0 ? (
          <div className="text-muted-foreground text-center py-8">
            Loading content...
          </div>
        ) : (
          lines.map((line, lineIdx) => renderLine(line, lineIdx))
        )}
      </div>

      {/* Input Field */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={typedChars}
          onChange={(e) => onType(e.target.value)}
          disabled={!isActive || isComplete}
          className="w-full p-4 text-xl font-mono bg-muted border-2 border-primary/50 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 text-foreground placeholder-muted-foreground transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          placeholder={isActive ? "Type here..." : isComplete ? "Session complete!" : "Press Start to begin..."}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        {isActive && !isComplete && (
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${(currentLineIndex / lines.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 100 }}
          />
        )}
      </div>

      {/* Progress hint */}
      {isActive && !isComplete && (
        <div className="text-center">
          <span className="text-sm text-muted-foreground">
            Line {currentLineIndex + 1} of {lines.length} • Word {currentWordIndex + 1} of {currentLine.length}
          </span>
        </div>
      )}
    </div>
  );
}