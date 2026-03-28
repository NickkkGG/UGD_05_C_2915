'use client';

/**
 * GameLandmine.tsx — Landmine Explorer (Minesweeper)
 * Hooks: useState, useMemo
 */

import { useState, useMemo } from 'react';

type Cell = {
  isBomb: boolean;
  revealed: boolean;
  flagged: boolean;
  danger: number;
};

const GRID_SIZE = 6;
const BOMB_COUNT = 7;
const DIRECTIONS = [-1, 0, 1];

const DANGER_COLORS: Record<number, string> = {
  1: 'text-blue-600', 2: 'text-green-600', 3: 'text-red-600',
  4: 'text-purple-800', 5: 'text-red-900', 6: 'text-cyan-600',
  7: 'text-black', 8: 'text-gray-600',
};

const createBoard = (): Cell[][] => {
  const cells: Cell[][] = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => ({
      isBomb: false, revealed: false, flagged: false, danger: 0,
    }))
  );

  let bombs = 0;
  while (bombs < BOMB_COUNT) {
    const x = Math.floor(Math.random() * GRID_SIZE);
    const y = Math.floor(Math.random() * GRID_SIZE);
    if (!cells[y][x].isBomb) { cells[y][x].isBomb = true; bombs++; }
  }

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (cells[y][x].isBomb) continue;
      let count = 0;
      for (const dy of DIRECTIONS)
        for (const dx of DIRECTIONS) {
          if (dx === 0 && dy === 0) continue;
          const ny = y + dy, nx = x + dx;
          if (ny >= 0 && ny < GRID_SIZE && nx >= 0 && nx < GRID_SIZE && cells[ny][nx].isBomb) count++;
        }
      cells[y][x].danger = count;
    }
  }
  return cells;
};

export default function GameLandmine() {
  const [board, setBoard] = useState<Cell[][]>(() => createBoard());
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [flagCount, setFlagCount] = useState(0);

  // useMemo — hitung sel aman yang sudah terungkap
  const revealedCount = useMemo(
    () => board.flat().filter((c) => c.revealed && !c.isBomb).length,
    [board]
  );
  const safeCells = GRID_SIZE * GRID_SIZE - BOMB_COUNT;

  const reveal = (row: number, col: number) => {
    if (gameOver) return;
    setBoard((prev) => {
      const next = prev.map((r) => r.map((c) => ({ ...c })));
      const cell = next[row][col];
      if (cell.revealed || cell.flagged) return prev;

      cell.revealed = true;

      if (cell.isBomb) {
        next.forEach((r) => r.forEach((c) => { if (c.isBomb) c.revealed = true; }));
        setGameOver(true);
        return next;
      }

      // Flood fill jika sel kosong
      if (cell.danger === 0) {
        const queue = [[row, col]];
        while (queue.length) {
          const [y, x] = queue.shift()!;
          for (const dy of DIRECTIONS)
            for (const dx of DIRECTIONS) {
              const ny = y + dy, nx = x + dx;
              if (ny < 0 || ny >= GRID_SIZE || nx < 0 || nx >= GRID_SIZE) continue;
              const neighbor = next[ny][nx];
              if (!neighbor.revealed && !neighbor.flagged && !neighbor.isBomb) {
                neighbor.revealed = true;
                if (neighbor.danger === 0) queue.push([ny, nx]);
              }
            }
        }
      }

      const safe = next.flat().filter((c) => c.revealed && !c.isBomb).length;
      if (safe >= safeCells) { setWon(true); setGameOver(true); }

      return next;
    });
  };

  const toggleFlag = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    if (gameOver) return;
    setBoard((prev) => {
      const next = prev.map((r) => r.map((c) => ({ ...c })));
      const cell = next[row][col];
      if (cell.revealed) return prev;
      cell.flagged = !cell.flagged;
      setFlagCount((f) => f + (cell.flagged ? 1 : -1));
      return next;
    });
  };

  const reset = () => {
    setBoard(createBoard());
    setGameOver(false);
    setWon(false);
    setFlagCount(0);
  };

  return (
    <div className="flex flex-col items-center gap-5 p-4">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">💣 Landmine Explorer</h1>
        <p className="text-gray-500 text-sm mt-1">Klik kiri: ungkap | Klik kanan: pasang bendera 🚩</p>
      </div>

      {/* Stats Bar */}
      <div className="flex gap-3 flex-wrap justify-center">
        <div className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-xl font-semibold text-sm shadow-sm">
          💣 Bom: <span className="font-bold">{BOMB_COUNT}</span>
        </div>
        <div className="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-xl font-semibold text-sm shadow-sm">
          🚩 Flag: <span className="font-bold">{flagCount} / {BOMB_COUNT}</span>
        </div>
        <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl font-semibold text-sm shadow-sm">
          ✅ Aman: <span className="font-bold">{revealedCount} / {safeCells}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xs bg-gray-200 rounded-full h-3 shadow-inner overflow-hidden">
        <div
          className="h-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 transition-all duration-500"
          style={{ width: `${(revealedCount / safeCells) * 100}%` }}
        />
      </div>

      {/* Grid Board */}
      <div
        className="grid gap-1.5 p-4 bg-gray-800 rounded-2xl shadow-2xl"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
      >
        {board.map((row, ry) =>
          row.map((cell, rx) => {
            let content: React.ReactNode = null;
            let cellStyle = '';

            if (cell.revealed) {
              if (cell.isBomb) {
                content = '💣';
                cellStyle = 'bg-red-500 ring-2 ring-red-700 animate-pulse';
              } else if (cell.danger > 0) {
                content = <span className={`font-black text-lg ${DANGER_COLORS[cell.danger]}`}>{cell.danger}</span>;
                cellStyle = 'bg-gray-100';
              } else {
                cellStyle = 'bg-gray-200';
              }
            } else if (cell.flagged) {
              content = '🚩';
              cellStyle = 'bg-yellow-300 hover:bg-yellow-200';
            } else {
              cellStyle = 'bg-slate-500 hover:bg-slate-400 active:scale-95 cursor-pointer';
            }

            return (
              <button
                key={`${ry}-${rx}`}
                onClick={() => reveal(ry, rx)}
                onContextMenu={(e) => toggleFlag(e, ry, rx)}
                disabled={cell.revealed || gameOver}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center
                  text-sm font-bold transition-all duration-150 shadow-md select-none ${cellStyle}`}
              >
                {content}
              </button>
            );
          })
        )}
      </div>

      {/* Banner Menang / Kalah */}
      {gameOver && (
        <div className={`w-full max-w-sm rounded-2xl p-5 text-center text-white font-bold shadow-xl
          ${won ? "bg-gradient-to-r from-green-400 to-emerald-600" : "bg-gradient-to-r from-red-500 to-rose-700"}`}>
          <p className="text-2xl mb-1">{won ? "🏆 Kamu Menang!" : "💥 BOOM! Game Over!"}</p>
          <p className="text-sm font-normal opacity-90">
            {won ? "Semua sel aman berhasil diungkap!" : "Kamu menginjak ranjau..."}
          </p>
        </div>
      )}

      {/* Tombol Reset */}
      <button
        onClick={reset}
        className="px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-800 hover:from-slate-700 hover:to-slate-900
          text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
      >
        🔁 Main Lagi
      </button>
    </div>
  );
}