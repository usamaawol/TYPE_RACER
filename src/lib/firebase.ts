import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where, limit, orderBy } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCy20AgR6phcInSILSgnk_N9ewDhnuyNCs",
  authDomain: "typing-d0e40.firebaseapp.com",
  projectId: "typing-d0e40",
  storageBucket: "typing-d0e40.firebasestorage.app",
  messagingSenderId: "110806897616",
  appId: "1:110806897616:web:19c8649b6586c59f2b1fd5",
  measurementId: "G-05T0SVZ6JD"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export type Difficulty = 'beginner' | 'medium' | 'advanced';
export type TextType = 'random' | 'quotes' | 'motivational' | 'proverbs';

export interface WordPack {
  words: string[];
  difficulty: Difficulty;
  category?: string;
}

// Text content by type and difficulty
const textContent: Record<TextType, Record<Difficulty, string[][]>> = {
  random: {
    beginner: [
      ['the', 'cat', 'sat', 'on', 'mat', 'dog', 'run', 'big', 'red', 'sun'],
      ['go', 'up', 'down', 'left', 'right', 'in', 'out', 'top', 'low', 'high'],
      ['my', 'hat', 'is', 'blue', 'and', 'your', 'bag', 'is', 'green', 'too'],
      ['we', 'like', 'to', 'play', 'ball', 'in', 'the', 'park', 'all', 'day'],
    ],
    medium: [
      ['practice', 'makes', 'perfect', 'keep', 'typing', 'every', 'day', 'improve', 'skills', 'fast'],
      ['the', 'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'sleeping', 'dog', 'now'],
      ['coding', 'requires', 'patience', 'dedication', 'and', 'lots', 'of', 'daily', 'practice', 'time'],
      ['success', 'comes', 'from', 'hard', 'work', 'and', 'never', 'giving', 'up', 'easily'],
    ],
    advanced: [
      ['const', 'x', '=', '42;', 'let', 'y', '=', '@#$%', '(100)', 'true;'],
      ['function()', '{', 'return', '!value', '&&', '||', '===', '!==', '++', '--'],
      ['email@test.com', 'user_123', 'pass#word!', '$price', '%discount', '^power', '&ref', '*star', '(group)', '+add'],
    ],
  },
  quotes: {
    beginner: [
      ['be', 'the', 'change', 'you', 'wish', 'to', 'see', 'in', 'world', 'today'],
      ['life', 'is', 'what', 'you', 'make', 'it', 'so', 'make', 'it', 'good'],
      ['love', 'all', 'trust', 'a', 'few', 'do', 'wrong', 'to', 'none', 'ever'],
    ],
    medium: [
      ['the', 'only', 'thing', 'we', 'have', 'to', 'fear', 'is', 'fear', 'itself'],
      ['in', 'the', 'middle', 'of', 'difficulty', 'lies', 'opportunity', 'for', 'growth', 'always'],
      ['innovation', 'distinguishes', 'between', 'a', 'leader', 'and', 'a', 'follower', 'always', 'remember'],
    ],
    advanced: [
      ['success', '=', '99%', 'perspiration', '+', '1%', 'inspiration!', '@work', '#goals', '$$$'],
      ['life@40:', '"balance', 'work/play"', '(focus)', '&', 'enjoy!', '#wisdom', '*priority*', '100%', 'effort'],
    ],
  },
  motivational: {
    beginner: [
      ['you', 'can', 'do', 'it', 'just', 'try', 'your', 'best', 'now', 'go'],
      ['keep', 'going', 'never', 'stop', 'you', 'are', 'doing', 'great', 'work', 'hard'],
      ['dream', 'big', 'work', 'hard', 'stay', 'focused', 'and', 'be', 'kind', 'always'],
    ],
    medium: [
      ['believe', 'in', 'yourself', 'and', 'all', 'that', 'you', 'are', 'capable', 'of'],
      ['success', 'is', 'not', 'final', 'failure', 'is', 'not', 'fatal', 'continue', 'always'],
      ['the', 'harder', 'you', 'work', 'the', 'luckier', 'you', 'will', 'become', 'eventually'],
    ],
    advanced: [
      ['hustle@100%:', 'grind!', '#neverstop', '(24/7)', 'work', '&', 'win!', '$uccess', '*motivated*', '+++'],
      ['goal#1:', 'be', '10x', 'better!', '@focus', '(discipline)', '&', 'execute!', '#winning', '>>>'],
    ],
  },
  proverbs: {
    beginner: [
      ['a', 'penny', 'saved', 'is', 'a', 'penny', 'earned', 'for', 'you', 'now'],
      ['time', 'is', 'money', 'so', 'use', 'it', 'wisely', 'every', 'single', 'day'],
      ['actions', 'speak', 'louder', 'than', 'words', 'ever', 'will', 'do', 'more', 'say'],
    ],
    medium: [
      ['a', 'journey', 'of', 'thousand', 'miles', 'begins', 'with', 'single', 'step', 'forward'],
      ['the', 'early', 'bird', 'catches', 'the', 'worm', 'every', 'single', 'morning', 'time'],
      ['where', 'there', 'is', 'a', 'will', 'there', 'is', 'always', 'a', 'way'],
    ],
    advanced: [
      ['measure', '2x,', 'cut', '1x!', '#precision', '@work', '(efficiency)', '&', 'quality!', '100%'],
      ['fortune', '=', 'preparation', '+', 'opportunity!', '@life', '#wisdom', '*truth*', '(ancient)', '>>>'],
    ],
  },
};

// Generate lines for vertical display
export function generateLines(difficulty: Difficulty, lineCount: number, textType: TextType = 'random'): string[][] {
  const lines: string[][] = [];
  const wordsPerLine = difficulty === 'beginner' ? 6 : difficulty === 'medium' ? 8 : 7;
  
  const content = textContent[textType][difficulty];
  
  for (let i = 0; i < lineCount; i++) {
    const randomPack = content[Math.floor(Math.random() * content.length)];
    
    // Shuffle and pick words
    const shuffled = [...randomPack].sort(() => Math.random() - 0.5);
    
    if (difficulty === 'advanced') {
      // For advanced, mix in random numbers and symbols
      const line: string[] = [];
      for (let j = 0; j < wordsPerLine; j++) {
        const rand = Math.random();
        if (rand < 0.3) {
          // Random number sequence
          line.push(generateRandomNumbers());
        } else if (rand < 0.5) {
          // Random symbols
          line.push(generateRandomSymbols());
        } else {
          // Use word from pack
          line.push(shuffled[j % shuffled.length]);
        }
      }
      lines.push(line);
    } else {
      lines.push(shuffled.slice(0, wordsPerLine));
    }
  }
  
  return lines;
}

function generateRandomNumbers(): string {
  const length = Math.floor(Math.random() * 4) + 2;
  let result = '';
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10).toString();
  }
  return result;
}

function generateRandomSymbols(): string {
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  const length = Math.floor(Math.random() * 3) + 2;
  let result = '';
  for (let i = 0; i < length; i++) {
    result += symbols[Math.floor(Math.random() * symbols.length)];
  }
  return result;
}

export async function getWords(difficulty: Difficulty, textType: TextType = 'random'): Promise<string[]> {
  try {
    const wordsRef = collection(db, 'wordPacks');
    const q = query(
      wordsRef,
      where('difficulty', '==', difficulty),
      limit(10)
    );
    
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      const wordPacks: string[][] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.words && Array.isArray(data.words)) {
          wordPacks.push(data.words);
        }
      });
      
      if (wordPacks.length > 0) {
        const randomIndex = Math.floor(Math.random() * wordPacks.length);
        return wordPacks[randomIndex];
      }
    }
    
    // Use fallback words from textContent
    const fallback = textContent[textType][difficulty];
    const randomIndex = Math.floor(Math.random() * fallback.length);
    return fallback[randomIndex];
  } catch (error) {
    console.log('Using fallback words due to:', error);
    const fallback = textContent[textType][difficulty];
    const randomIndex = Math.floor(Math.random() * fallback.length);
    return fallback[randomIndex];
  }
}

export function getAISpeedRange(difficulty: Difficulty): { min: number; max: number } {
  switch (difficulty) {
    case 'beginner':
      return { min: 20, max: 40 };
    case 'medium':
      return { min: 40, max: 60 };
    case 'advanced':
      return { min: 60, max: 90 };
    default:
      return { min: 30, max: 50 };
  }
}

export function getRandomAISpeed(difficulty: Difficulty): number {
  const { min, max } = getAISpeedRange(difficulty);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}