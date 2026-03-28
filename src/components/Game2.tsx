"use client";

/**
 * Game2.tsx — Memory Card Game
 * Hooks: useState, useEffect, useCallback
 */

import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";

const EMOJI_PAIRS = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼"];
const TIME_LIMIT = 60;

const buildBoard = (): string[] =>
  [...EMOJI_PAIRS, ...EMOJI_PAIRS].sort(() => Math.random() - 0.5);

export default function Game2() {
  const [board, setBoard] = useState<string[]>(buildBoard);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(TIME_LIMIT);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  // useEffect #1 — cek kecocokan 2 kartu yang di-flip
  useEffect(() => {
    if (flipped.length !== 2) return;
    const [a, b] = flipped;
    const timeout = setTimeout(() => {
      if (board[a] === board[b]) {
        setMatched((prev) => [...prev, a, b]);
        toast.success("✅ Match!", { autoClose: 800 });
      }
      setMoves((prev) => prev + 1);
      setFlipped([]);
    }, 700);
    return () => clearTimeout(timeout);
  }, [flipped, board]);

  // useEffect #2 — deteksi menang
  useEffect(() => {
    if (matched.length === board.length && board.length > 0) {
      setWon(true);
      setGameOver(true);
      toast.success(`🎉 Menang dalam ${moves} langkah!`, { autoClose: 3000 });
    }
  }, [matched, board.length, moves]);

  // useEffect #3 — timer countdown
  useEffect(() => {
    if (gameOver) return;
    if (timer <= 0) {
      setGameOver(true);
      toast.error("⏰ Waktu habis!", { autoClose: 3000 });
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, gameOver]);

  const handleCardClick = useCallback(
    (idx: number) => {
      if (gameOver || flipped.length === 2 || flipped.includes(idx) || matched.includes(idx)) return;
      setFlipped((prev) => [...prev, idx]);
    },
    [gameOver, flipped, matched]
  );

  const resetGame = () => {
    setBoard(buildBoard());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTimer(TIME_LIMIT);
    setGameOver(false);
    setWon(false);
  };

  const timerColor =
    timer > 30 ? "text-green-400" : timer > 10 ? "text-yellow-400" : "text-red-400";

  return (
    <div className="flex flex-col items-center gap-5 p-4">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">🧠 Memory Card</h1>
        <p className="text-gray-500 text-sm mt-1">Temukan semua pasangan sebelum waktu habis!</p>
      </div>

      {/* Stats Bar */}
      <div className="flex gap-3 flex-wrap justify-center">
        <div className="flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-semibold text-sm shadow-sm">
          👟 Langkah: <span className="font-bold">{moves}</span>
        </div>
        <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl font-semibold text-sm shadow-sm">
          🎯 Pasangan: <span className="font-bold">{matched.length / 2} / {EMOJI_PAIRS.length}</span>
        </div>
        <div className={`flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-xl font-bold text-sm shadow-sm ${timerColor}`}>
          ⏱ {timer}s
        </div>
      </div>

      {/* Board 4x4 */}
      <div className="grid grid-cols-4 gap-3">
        {board.map((emoji, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(idx);
          const isMatched = matched.includes(idx);
          return (
            <button
              key={idx}
              onClick={() => handleCardClick(idx)}
              disabled={isMatched || gameOver}
              className={`
                w-16 h-16 md:w-20 md:h-20 rounded-2xl text-3xl
                transition-all duration-300 transform shadow-md select-none
                ${isMatched
                  ? "bg-green-400 scale-95 cursor-default ring-2 ring-green-600"
                  : isFlipped
                  ? "bg-white scale-105 ring-2 ring-indigo-400"
                  : "bg-gradient-to-br from-indigo-500 to-purple-600 hover:scale-110 hover:shadow-lg"}
              `}
            >
              {isFlipped ? emoji : "❓"}
            </button>
          );
        })}
      </div>

      {/* Banner Menang / Kalah */}
      {gameOver && (
        <div className={`w-full max-w-sm rounded-2xl p-5 text-center text-white font-bold shadow-xl
          ${won ? "bg-gradient-to-r from-green-400 to-emerald-600" : "bg-gradient-to-r from-red-400 to-rose-600"}`}>
          <p className="text-2xl mb-1">{won ? "🎉 Selamat Menang!" : "💀 Waktu Habis!"}</p>
          <p className="text-sm font-normal opacity-90">
            {won ? `Selesai dalam ${moves} langkah 🔥` : `${matched.length / 2} dari ${EMOJI_PAIRS.length} pasangan ditemukan`}
          </p>
        </div>
      )}

      {/* Tombol Reset */}
      <button
        onClick={resetGame}
        className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700
          text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
      >
        🔄 Main Lagi
      </button>
    </div>
  );
}