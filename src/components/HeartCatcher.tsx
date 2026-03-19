"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowLeft, Heart, Play, RefreshCw, Star } from "lucide-react";

type Item = {
  id: number;
  x: number;
  speed: number;
  emoji: string;
};

const CUTE_EMOJIS = ["💖", "🧸", "🌸", "🎀", "🧁", "💌", "🥰"];

export function HeartCatcher({ onBack }: { onBack: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [items, setItems] = useState<Item[]>([]);
  
  const targetScore = 15;

  const startGame = () => {
    setIsPlaying(true);
    setIsGameOver(false);
    setIsWon(false);
    setScore(0);
    setTimeLeft(60);
    setItems([]);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsGameOver(true);
          setIsPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawner = setInterval(() => {
      setItems((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * 80 + 10, // 10% to 90% width
          speed: Math.random() * 2 + 3, // falling speed
          emoji: CUTE_EMOJIS[Math.floor(Math.random() * CUTE_EMOJIS.length)]
        }
      ]);
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(spawner);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (score >= targetScore && isPlaying) {
      setIsPlaying(false);
      setIsWon(true);
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899', '#db2777']
        });
      }, 300);
    }
  }, [score, isPlaying]);

  const catchItem = (id: number) => {
    if (!isPlaying) return;
    setItems((prev) => prev.filter(item => item.id !== id));
    setScore(s => s + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="z-10 w-full max-w-lg h-[600px] glass-panel rounded-3xl p-6 sm:p-8 flex flex-col relative overflow-hidden"
    >
      <div className="flex justify-between w-full items-center z-20 mb-4 pb-4 border-b border-pink-200/50">
        <button
          onClick={onBack}
          className="text-pink-600 hover:text-pink-800 transition-colors p-2 bg-pink-100/80 rounded-full shadow-sm"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex flex-col items-center">
          <div className="text-pink-700 font-bold text-xl drop-shadow-sm">เกมเก็บหัวใจ 💖</div>
          {isPlaying && (
            <div className="flex gap-4 text-sm font-semibold text-pink-600 mt-1">
              <span className="bg-white/60 px-3 py-1 rounded-full">คะแนน: {score}/{targetScore}</span>
              <span className="bg-white/60 px-3 py-1 rounded-full text-rose-500">เวลา: {timeLeft}s</span>
            </div>
          )}
        </div>
        <div className="w-[40px]" /> {/* Spacer for alignment */}
      </div>

      <div className="flex-1 relative w-full h-full">
        {!isPlaying && !isGameOver && !isWon && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-30">
            <Heart size={80} className="text-pink-400 animate-pulse-slow" fill="currentColor" />
            <div className="text-center text-pink-800 font-medium">
              <p className="text-lg mb-2">เก็บความรักให้ครบ {targetScore} ดวง!</p>
              <p className="text-sm opacity-80">มีเวลาให้ตั้ง 60 วินาที ชิวๆ เลย ✌️</p>
            </div>
            <button
              onClick={startGame}
              className="group flex items-center gap-2 bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg shadow-pink-300/50 transition-all border-2 border-white/40"
            >
              <Play size={20} className="group-hover:scale-110 transition-transform" /> เริ่มเกมเลย!
            </button>
          </div>
        )}

        {isWon && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center z-30 bg-white/40 backdrop-blur-sm rounded-2xl"
          >
            <Star size={80} className="text-yellow-400 drop-shadow-md" fill="currentColor" />
            <h2 className="text-3xl font-bold text-pink-600">ไวมากกกก! 🏆</h2>
            <p className="text-xl text-pink-800 font-medium leading-relaxed px-4">
              สมกับเป็นที่รัก เก็บหัวใจเก่งที่สุดเลย 💖<br/>
              ให้รางวัลเป็นกอดแน่นๆ 1 ทีครับ 🤗
            </p>
            <button
              onClick={startGame}
              className="mt-2 flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-bold shadow-md transition-all"
            >
              <RefreshCw size={20} /> เล่นอีกรอบ
            </button>
          </motion.div>
        )}

        {isGameOver && !isWon && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center z-30 bg-white/40 backdrop-blur-sm rounded-2xl"
          >
            <div className="text-6xl">🥺</div>
            <h2 className="text-2xl font-bold text-pink-600">เวลาหมดแล้ววว!</h2>
            <p className="text-lg text-pink-700">
              ได้ไป {score} ดวงเอง ไม่เป็นไรนะ ลองใหม่ๆ ✌️
            </p>
            <button
              onClick={startGame}
              className="mt-2 flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-bold shadow-md transition-all"
            >
              <RefreshCw size={20} /> เอาใหม่ๆ!
            </button>
          </motion.div>
        )}

        <AnimatePresence>
          {isPlaying && items.map(item => (
            <motion.div
              key={item.id}
              initial={{ y: -50, opacity: 0, scale: 0 }}
              animate={{ y: 600, opacity: 1, scale: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: item.speed, ease: "linear" }}
              className="absolute text-5xl cursor-pointer hover:scale-110 active:scale-90 transition-transform drop-shadow-md"
              style={{ left: `${item.x}%` }}
              onPointerDown={() => catchItem(item.id)}
            >
              {item.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
