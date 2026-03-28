'use client';

import { FaGoogle, FaGithub, FaFacebook } from 'react-icons/fa';
import { toast } from 'react-toastify';

const SocialAuth = () => {
  const handleSocialLogin = (provider: string) => {
    toast.info(`${provider} Login Berhasil!`, { position: 'top-right' });
  };

  return (
    <div className="space-y-4 mt-2">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="px-3 bg-white text-gray-400 font-medium uppercase tracking-widest">
            atau masuk dengan
          </span>
        </div>
      </div>

      {/* Social Buttons */}
      <div className="flex justify-center gap-3">
        <button
          onClick={() => handleSocialLogin('Google')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-200 transition-all duration-200 group"
        >
          <FaGoogle className="text-red-500 text-lg" />
          <span className="text-sm font-medium text-gray-600 group-hover:text-red-600">Google</span>
        </button>

        <button
          onClick={() => handleSocialLogin('GitHub')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 group"
        >
          <FaGithub className="text-gray-800 text-lg" />
          <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">GitHub</span>
        </button>

        <button
          onClick={() => handleSocialLogin('Facebook')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 group"
        >
          <FaFacebook className="text-blue-600 text-lg" />
          <span className="text-sm font-medium text-gray-600 group-hover:text-blue-600">Facebook</span>
        </button>
      </div>
    </div>
  );
};

export default SocialAuth;