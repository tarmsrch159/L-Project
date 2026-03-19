"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Gift } from "lucide-react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { MiniGame } from "@/components/MiniGame";

export default function Home() {
  const [showGame, setShowGame] = useState(false);

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {!showGame ? (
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

            <div className="flex bg-white/50 rounded-2xl p-4 gap-4 items-center border border-pink-100 shadow-sm mt-4">
              <Sparkles className="text-pink-400" />
              <span className="text-lg text-pink-700">มีมินิเกมมาให้เล่นด้วยแหละ! เล่นชนะมีเซอร์ไพรส์น้า 🎁</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowGame(true)}
              className="mt-4 flex items-center gap-2 bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-lg shadow-pink-300/50 transition-all border-2 border-white/20"
            >
              <Gift size={24} />
              เล่นมินิเกมกัน! 🎮
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full flex justify-center"
          >
            <MiniGame onBack={() => setShowGame(false)} />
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
