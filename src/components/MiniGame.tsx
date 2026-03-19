"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowLeft, RefreshCw } from "lucide-react";

const EMOJIS = ["💖", "🧸", "🌸", "🎀", "🧁", "💌"];

type Card = {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export function MiniGame({ onBack }: { onBack: () => void }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initializeGame = () => {
    const duplicatedEmojis = [...EMOJIS, ...EMOJIS];
    const shuffled = duplicatedEmojis
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffled);
    setFlippedIndices([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (
      flippedIndices.length === 2 ||
      cards[index].isFlipped ||
      cards[index].isMatched
    ) return;

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIndex, secondIndex] = newFlipped;
      if (cards[firstIndex].emoji === cards[secondIndex].emoji) {
        newCards[firstIndex].isMatched = true;
        newCards[secondIndex].isMatched = true;
        setCards(newCards);
        setFlippedIndices([]);
        
        // Check win condition
        if (newCards.every((c) => c.isMatched)) {
          setTimeout(() => {
            setIsWon(true);
            confetti({
              particleCount: 150,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899', '#db2777']
            });
          }, 500);
        }
      } else {
        setTimeout(() => {
          newCards[firstIndex].isFlipped = false;
          newCards[secondIndex].isFlipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="z-10 w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6"
    >
      <div className="flex justify-between w-full items-center">
        <button
          onClick={onBack}
          className="text-pink-600 hover:text-pink-800 transition-colors p-2 bg-pink-100 rounded-full"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="text-pink-700 font-bold text-xl">จับคู่ให้ได้นะ! 🎮</div>
        <div className="text-pink-500 font-medium">เปิด: {moves} ครั้ง</div>
      </div>

      {isWon ? (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center gap-6 text-center py-8"
        >
          <div className="text-6xl">🎉</div>
          <h2 className="text-3xl font-bold text-pink-600">เก่งจังเลยยยย!</h2>
          <p className="text-xl text-pink-800">
            เล่นชนะแล้ว รางวัลของคนเก่งคือ:<br />
            <span className="font-bold text-2xl text-pink-600 mt-2 block">จุ๊บ 1 ที 😘 และรักตลอดไป 💖</span>
          </p>
          <button
            onClick={initializeGame}
            className="mt-4 flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-bold shadow-md transition-all"
          >
            <RefreshCw size={20} /> เล่นอีกรอบ
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
          {cards.map((card, index) => (
            <motion.button
              key={card.id}
              whileHover={!card.isFlipped && !card.isMatched ? { scale: 1.05 } : {}}
              whileTap={!card.isFlipped && !card.isMatched ? { scale: 0.95 } : {}}
              onClick={() => handleCardClick(index)}
              className={`aspect-square rounded-2xl sm:rounded-3xl text-4xl sm:text-5xl flex items-center justify-center transition-all duration-300 shadow-sm ${
                card.isFlipped || card.isMatched
                  ? "bg-white border-2 border-pink-200 rotate-y-180"
                  : "bg-pink-300 hover:bg-pink-400 text-transparent"
              }`}
            >
              <div
                className={`transition-opacity duration-300 ${
                  card.isFlipped || card.isMatched ? "opacity-100" : "opacity-0"
                }`}
              >
                {card.emoji}
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </motion.div>
  );
}
