'use client'

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../../components/AuthContext";
import { useRouter } from "next/navigation";
import Game2 from "../../components/Game2";
import GameLandmine from "../../components/GameLandmine";

type GameView = 'lobby' | 'memory' | 'landmine';

export default function Home() {
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const [currentGame, setCurrentGame] = useState<GameView>('lobby');
  const [mounted, setMounted] = useState(false);
  const isLoggingOut = useRef(false); // flag untuk cegah redirect ke notauthorized saat logout

  useEffect(() => { setMounted(true); }, []);

  // Auth guard — hanya redirect ke notauthorized kalau BUKAN sedang logout
  useEffect(() => {
    if (mounted && !isLoggedIn && !isLoggingOut.current) {
      router.replace('/auth/notauthorized');
    }
  }, [mounted, isLoggedIn, router]);

  if (!mounted || !isLoggedIn) return null;

  const handleLogout = () => {
    isLoggingOut.current = true; // set flag dulu sebelum logout
    logout();
    router.push('/auth/login');
  };

  const games = [
    {
      id: 'memory' as GameView,
      icon: '🧠', title: 'Memory Card',
      desc: 'Temukan semua pasangan kartu sebelum waktu habis!',
      color: 'from-indigo-500 to-purple-600',
      hover: 'hover:from-indigo-600 hover:to-purple-700',
    },
    {
      id: 'landmine' as GameView,
      icon: '💣', title: 'Landmine Explorer',
      desc: 'Ungkap semua sel aman tanpa menginjak ranjau!',
      color: 'from-emerald-500 to-teal-600',
      hover: 'hover:from-emerald-600 hover:to-teal-700',
    },
  ];

  return (
    <div
      className="min-h-screen w-full"
      style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #6d28d9 50%, #1e3a8a 100%)' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Game Lobby</h1>
            <p className="text-blue-200 text-xs sm:text-sm mt-0.5">Pilih game favoritmu dan mulai bermain!</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20
              text-white font-semibold rounded-xl text-sm backdrop-blur-sm transition-all duration-200"
          >
            Logout
          </button>
        </div>

        {currentGame === 'lobby' ? (
          <div className="space-y-4 sm:space-y-6">
            {/* Welcome Card */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 sm:p-6 text-white text-center">
              <h2 className="text-lg sm:text-xl font-bold">Selamat Datang!</h2>
              <p className="text-blue-200 text-xs sm:text-sm mt-1">Pilih salah satu game di bawah untuk mulai bermain</p>
            </div>

            {/* Game Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {games.map(g => (
                <button
                  key={g.id}
                  onClick={() => setCurrentGame(g.id)}
                  className={`bg-gradient-to-br ${g.color} ${g.hover} rounded-2xl p-5 sm:p-6 text-white text-left
                    shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 group`}
                >
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-200">{g.icon}</div>
                  <h3 className="text-lg sm:text-xl font-bold">{g.title}</h3>
                  <p className="text-white/80 text-xs sm:text-sm mt-1">{g.desc}</p>
                  <div className="mt-3 sm:mt-4 text-xs sm:text-sm font-semibold text-white/90">
                    Main Sekarang →
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Game Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 bg-gray-50">
              <h2 className="text-base sm:text-lg font-bold text-gray-800">
                {currentGame === 'memory' ? '🧠 Memory Card' : '💣 Landmine Explorer'}
              </h2>
              <button
                onClick={() => setCurrentGame('lobby')}
                className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700
                  px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Kembali ke Lobby
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-x-auto">
              {currentGame === 'memory' && <Game2 />}
              {currentGame === 'landmine' && <GameLandmine />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}