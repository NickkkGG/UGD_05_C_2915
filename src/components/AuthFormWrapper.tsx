import React, { ReactNode } from 'react';

interface AuthFormWrapperProps {
  title: string;
  children: ReactNode;
}

const AuthFormWrapper = ({ title, children }: AuthFormWrapperProps) => {
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-8"
      style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #6d28d9 50%, #1e3a8a 100%)' }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500" />

        <div className="px-8 py-8">
          {/* Title */}
          <div className="text-center mb-7">
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <p className="text-gray-400 text-sm mt-1">Selamat datang kembali</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthFormWrapper;