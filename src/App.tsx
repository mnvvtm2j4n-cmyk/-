import { useState, useEffect } from 'react';
import { CHESTS_DATA } from './data/chestsData';
import { StartScreen } from './components/StartScreen';
import { AdventureMap } from './components/AdventureMap';
import { ChestQuestModal } from './components/ChestQuestModal';
import { FinalTreasureScreen } from './components/FinalTreasureScreen';
import { soundEngine } from './utils/soundEngine';

type ScreenView = 'START' | 'MAP' | 'FINAL';

interface GameProgressState {
  screen: ScreenView;
  studentName: string;
  unlockedChestId: number;
  completedChests: number[];
  solvedQuestions: Record<string, boolean>;
}

const SESSION_STORAGE_KEY = 'isra_lost_treasure_session_v1';

const DEFAULT_STATE: GameProgressState = {
  screen: 'START',
  studentName: '',
  unlockedChestId: 1,
  completedChests: [],
  solvedQuestions: {},
};

function loadInitialState(): GameProgressState {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<GameProgressState>;
    if (!parsed.studentName) return DEFAULT_STATE;
    return {
      screen: parsed.screen === 'FINAL' || parsed.screen === 'MAP' ? parsed.screen : 'MAP',
      studentName: parsed.studentName,
      unlockedChestId:
        typeof parsed.unlockedChestId === 'number' ? parsed.unlockedChestId : 1,
      completedChests: Array.isArray(parsed.completedChests) ? parsed.completedChests : [],
      solvedQuestions:
        parsed.solvedQuestions && typeof parsed.solvedQuestions === 'object'
          ? parsed.solvedQuestions
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameProgressState>(loadInitialState);
  const [activeChestId, setActiveChestId] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Persist current game session progress
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore storage quota issues
    }
  }, [gameState]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted && gameState.screen !== 'START') {
      soundEngine.startAmbientMusic();
    }
  };

  const handleStartGame = (studentName: string) => {
    setGameState((prev) => ({
      ...prev,
      studentName,
      screen: 'MAP',
    }));
  };

  const handleSolveQuestion = (questionId: string) => {
    setGameState((prev) => {
      if (prev.solvedQuestions[questionId]) return prev;
      return {
        ...prev,
        solvedQuestions: {
          ...prev.solvedQuestions,
          [questionId]: true,
        },
      };
    });
  };

  const handleCompleteChest = (chestId: number) => {
    const isFinalChest = chestId === CHESTS_DATA.length;
    setGameState((prev) => {
      const completedChests = prev.completedChests.includes(chestId)
        ? prev.completedChests
        : [...prev.completedChests, chestId];
      const unlockedChestId = Math.max(
        prev.unlockedChestId,
        Math.min(CHESTS_DATA.length, chestId + 1)
      );
      return {
        ...prev,
        completedChests,
        unlockedChestId,
        screen: isFinalChest ? 'FINAL' : prev.screen,
      };
    });
    setActiveChestId(null);
  };

  const handleRestart = () => {
    soundEngine.stopAmbientMusic();
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setActiveChestId(null);
    setGameState(DEFAULT_STATE);
  };

  const activeChest =
    activeChestId !== null
      ? CHESTS_DATA.find((c) => c.id === activeChestId) || null
      : null;

  const earnedStars = Object.values(gameState.solvedQuestions).filter(Boolean).length;

  return (
    <div dir="rtl" className="min-h-screen bg-[#060F1E] text-[#FBF6EB]">
      {gameState.screen === 'START' && (
        <StartScreen
          initialName={gameState.studentName}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onStart={handleStartGame}
        />
      )}

      {gameState.screen === 'MAP' && (
        <AdventureMap
          studentName={gameState.studentName}
          unlockedChestId={gameState.unlockedChestId}
          completedChests={gameState.completedChests}
          solvedQuestions={gameState.solvedQuestions}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onSelectChest={(id) => setActiveChestId(id)}
          onOpenFinalTreasure={() =>
            setGameState((prev) => ({ ...prev, screen: 'FINAL' }))
          }
          onRestart={handleRestart}
        />
      )}

      {gameState.screen === 'FINAL' && (
        <FinalTreasureScreen
          studentName={gameState.studentName}
          earnedStars={earnedStars}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onBackToMap={() =>
            setGameState((prev) => ({ ...prev, screen: 'MAP' }))
          }
          onRestart={handleRestart}
        />
      )}

      {activeChest && (
        <ChestQuestModal
          chest={activeChest}
          isLastChest={activeChest.id === CHESTS_DATA.length}
          solvedQuestions={gameState.solvedQuestions}
          onSolveQuestion={handleSolveQuestion}
          onCompleteChest={handleCompleteChest}
          onClose={() => setActiveChestId(null)}
        />
      )}
    </div>
  );
}
