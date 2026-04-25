import { useState, useEffect, useCallback } from "react";
import { APP_CONFIG } from "@/app-config";
import {
  AppShell,
  HeroSection,
  StatsRow,
} from "@/components/applaa";
import { MadeWithApplaa } from "@/components/made-with-applaa";

const CARD_EMOJIS = ["🎮", "🎲", "🎯", "🎨", "🎭", "🎪", "🎢", "🎡"];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const Index = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [bestMoves, setBestMoves] = useState<number | null>(null);
  const [winRate, setWinRate] = useState(0);

  const shuffleCards = useCallback(() => {
    const shuffled = [...CARD_EMOJIS, ...CARD_EMOJIS]
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setIsGameActive(true);
  }, []);

  const handleCardClick = (cardId: number) => {
    if (!isGameActive) return;
    if (flippedCards.length >= 2) return;
    if (flippedCards.includes(cardId)) return;

    const clickedCard = cards.find((c) => c.id === cardId);
    if (!clickedCard || clickedCard.isMatched || clickedCard.isFlipped) return;

    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c))
    );

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard?.emoji === secondCard?.emoji) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isMatched: true }
                : c
            )
          );
          setMatches((prev) => prev + 1);
          setFlippedCards([]);

          if (matches + 1 === CARD_EMOJIS.length) {
            setIsGameActive(false);
            setGamesPlayed((prev) => prev + 1);
            setBestMoves((prev) => {
              const currentMoves = moves + 1;
              if (prev === null || currentMoves < prev) {
                return currentMoves;
              }
              return prev;
            });
            setWinRate(100);
          }
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <AppShell>
      <HeroSection onCtaClick={shuffleCards} />

      {APP_CONFIG.features.stats && (
        <div className="px-4 mb-4">
          <StatsRow />
        </div>
      )}

      {isGameActive && (
        <div className="px-4 mb-4 flex justify-between items-center">
          <div className="bg-white/80 backdrop-blur-xl rounded-xl px-4 py-2 shadow-sm">
            <span className="text-sm text-gray-600">Moves: </span>
            <span className="font-bold">{moves}</span>
          </div>
          <div className="bg-white/80 backdrop-blur-xl rounded-xl px-4 py-2 shadow-sm">
            <span className="text-sm text-gray-600">Matches: </span>
            <span className="font-bold">{matches}/{CARD_EMOJIS.length}</span>
          </div>
        </div>
      )}

      {!isGameActive && matches === 0 && (
        <div className="px-4">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-sm text-center">
            <div className="text-6xl mb-4">🎴</div>
            <h2 className="text-xl font-bold mb-2">Ready to Play?</h2>
            <p className="text-gray-600 text-sm mb-4">
              Tap "New Game" to start. Match all 8 pairs to win!
            </p>
            <button
              onClick={shuffleCards}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              🎲 Start Game
            </button>
          </div>
        </div>
      )}

      {!isGameActive && matches === CARD_EMOJIS.length && (
        <div className="px-4">
          <div className="bg-gradient-to-br from-yellow-100 to-orange-100 backdrop-blur-xl rounded-2xl p-6 shadow-sm text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2">You Won!</h2>
            <p className="text-gray-700 mb-4">
              Completed in <span className="font-bold text-orange-600">{moves} moves</span>
            </p>
            <button
              onClick={shuffleCards}
              className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              🔄 Play Again
            </button>
          </div>
        </div>
      )}

      {isGameActive && (
        <div className="px-4 pb-4">
          <div className="grid grid-cols-4 gap-3">
            {cards.map((card) => (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`
                  aspect-square rounded-xl font-bold text-4xl flex items-center justify-center
                  transition-all duration-300 transform hover:scale-105 shadow-sm
                  ${card.isMatched
                    ? "bg-green-100 text-green-600 opacity-50"
                    : card.isFlipped
                    ? "bg-white text-gray-800 rotate-0"
                    : "bg-gradient-to-br from-pink-400 to-purple-500 text-white rotate-y-180"
                  }
                `}
                disabled={card.isMatched}
              >
                {card.isFlipped || card.isMatched ? card.emoji : "?"}
              </button>
            ))}
          </div>
        </div>
      )}

      <MadeWithApplaa />
    </AppShell>
  );
};

export { Index };
