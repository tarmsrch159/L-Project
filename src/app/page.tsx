"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Gift, Joystick } from "lucide-react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { MiniGame } from "@/components/MiniGame";
import { HeartCatcher } from "@/components/HeartCatcher";

export default function Home() {
  const [activeGame, setActiveGame] = useState<'none' | 'memory' | 'catcher'>('none');

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {activeGame === 'none' ? (
          <motion.div
            key="home"
            className="z-10 w-full max-w-2xl flex flex-col items-center text-center gap-8 glass-panel rounded-3xl p-8 sm:p-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <motion.div
              className="text-pink-500 flex gap-2"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart size={48} fill="currentColor" />
              <Heart size={48} fill="currentColor" />
              <Heart size={48} fill="currentColor" />
            </motion.div>

            <h1 className="text-4xl sm:text-5xl font-bold text-pink-600 drop-shadow-sm leading-tight">
              รักหมูที่สู๊ดดดด 💖
            </h1>

            <p className="text-xl sm:text-2xl text-pink-800 leading-relaxed font-medium">
              ทำเว็บนี้มาให้คนเก่งของพี่โดยเฉพาะ<br />
              คิดถึงหมู เป็นแฟนที่น่ารักแบบนี้ไปนานๆ นะหมูอ้วน
            </p>

            <div className="flex bg-white/50 rounded-2xl p-4 gap-4 items-center border border-pink-100 shadow-sm mt-4 w-full max-w-md">
              <Sparkles className="text-pink-400 shrink-0" />
              <span className="text-lg text-pink-700 text-left">มีมินิเกมมาให้เล่นด้วยแหละ! เลือกเล่นได้เลยนะ เล่นชนะมีเซอร์ไพรส์ 🎁</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveGame('memory')}
                className="flex flex-col items-center gap-3 bg-gradient-to-br from-pink-300 to-pink-400 hover:from-pink-400 hover:to-pink-500 text-white p-6 rounded-2xl font-bold shadow-lg shadow-pink-300/50 transition-all border-2 border-white/40"
              >
                <Gift size={32} />
                <span className="text-xl">จับคู่อีโมจิ 🦄</span>
                <span className="text-sm font-medium opacity-90">ทดสอบความจำกันหน่อย!</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveGame('catcher')}
                className="flex flex-col items-center gap-3 bg-gradient-to-br from-rose-300 to-rose-400 hover:from-rose-400 hover:to-rose-500 text-white p-6 rounded-2xl font-bold shadow-lg shadow-rose-300/50 transition-all border-2 border-white/40"
              >
                <Joystick size={32} />
                <span className="text-xl">เก็บตกหัวใจ 💖</span>
                <span className="text-sm font-medium opacity-90">มือไวแค่ไหนมาดูกัน!</span>
              </motion.button>
            </div>
          </motion.div>
        ) : activeGame === 'memory' ? (
          <motion.div
            key="game-memory"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full flex justify-center"
          >
            <MiniGame onBack={() => setActiveGame('none')} />
          </motion.div>
        ) : (
          <motion.div
            key="game-catcher"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full flex justify-center"
          >
            <HeartCatcher onBack={() => setActiveGame('none')} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative corners */}
      <div className="absolute top-0 left-0 p-8 text-pink-300 pointer-events-none animate-pulse-slow hidden sm:block">
        <Heart size={64} fill="currentColor" />
      </div>
      <div className="absolute bottom-0 right-0 p-8 text-pink-300 pointer-events-none animate-pulse-slow hidden sm:block">
        <Heart size={64} fill="currentColor" />
      </div>
    </main>
  );
}
