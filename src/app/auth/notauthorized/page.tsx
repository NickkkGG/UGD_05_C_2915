'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const NotAuthorizedPage = () => {
  const router = useRouter();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => setCountdown(c => c - 1), 1000);
    const timer = setTimeout(() => router.push('/auth/login'), 3000);
    return () => { clearInterval(interval); clearTimeout(timer); };
  }, [router]);

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #6d28d9 50%, #1e3a8a 100%)' }}
    >
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden text-center">
        <div className="h-1 w-full bg-gradient-to-r from-red-500 via-orange-400 to-red-500" />
        <div className="px-8 py-10 space-y-4">
          <div className="text-5xl mb-2">🚫</div>
          <h2 className="text-xl font-bold text-gray-800">Akses Ditolak</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Anda belum login. Silakan login terlebih dahulu untuk mengakses halaman ini.
          </p>
          <p className="text-orange-500 text-sm font-medium">
            Redirect dalam {countdown} detik...
          </p>
          <Link
            href="/auth/login"
            className="block w-full py-2.5 rounded-xl font-semibold text-sm text-white
              bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md transition-all duration-200"
          >
            Login Sekarang
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotAuthorizedPage;