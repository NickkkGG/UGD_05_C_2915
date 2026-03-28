'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { useAuth } from '../../../components/AuthContext';
import { FaEye, FaEyeSlash, FaSync } from 'react-icons/fa';

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
  rememberMe?: boolean;
}

interface ErrorObject {
  email?: string;
  password?: string;
  captcha?: string;
}

const LoginPage = () => {
  const router = useRouter();
  const { login } = useAuth();

  const [formData, setFormData] = useState<LoginFormData>({ email: '', password: '', captchaInput: '' });
  const [errors, setErrors] = useState<ErrorObject>({});
  const [attempts, setAttempts] = useState(3);
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState('------');

  const generateCaptchaString = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  };

  useEffect(() => {
    const t = setTimeout(() => setCaptcha(generateCaptchaString()), 0);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (attempts === 0) {
      toast.error('Kesempatan login habis!');
      return;
    }

    const newErrors: ErrorObject = {};
    if (!formData.email.trim()) newErrors.email = 'Email tidak boleh kosong';
    else if (formData.email !== '2915@gmail.com' && formData.email !== '241712915@gmail.com')
      newErrors.email = 'Email tidak valid';
    if (!formData.password.trim()) newErrors.password = 'Password tidak boleh kosong';
    else if (formData.password !== '241712915') newErrors.password = 'Password salah';
    if (!formData.captchaInput.trim()) newErrors.captcha = 'Captcha belum diisi';
    else if (formData.captchaInput !== captcha) newErrors.captcha = 'Captcha tidak sesuai';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const next = Math.max(0, attempts - 1);
      setAttempts(next);
      toast.error(next === 0 ? 'Kesempatan login habis!' : `Login gagal! Sisa kesempatan: ${next}`);
      return;
    }

    const success = login(formData.email, formData.password);
    if (success) {
      toast.success('Login berhasil!');
      router.push('/home');
    } else {
      const next = Math.max(0, attempts - 1);
      setAttempts(next);
      toast.error(`Login gagal! Sisa kesempatan: ${next}`);
    }
  };

  return (
    <AuthFormWrapper title="Login">
      <form onSubmit={handleSubmit} className="space-y-4 w-full">

        {/* Attempts info */}
        <div className={`text-center text-sm font-medium py-1.5 px-3 rounded-lg
          ${attempts === 0 ? 'bg-red-50 text-red-600'
            : attempts === 1 ? 'bg-orange-50 text-orange-600'
            : 'bg-gray-50 text-gray-500'}`}
        >
          Sisa kesempatan login: <span className="font-bold">{attempts}</span>
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-gray-700">Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Masukkan email"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors
              ${errors.email ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-gray-700">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Masukkan password"
              className={`w-full px-4 py-2.5 pr-10 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors
                ${errors.password ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.rememberMe || false}
              onChange={e => setFormData(p => ({ ...p, rememberMe: e.target.checked }))}
              className="w-4 h-4 rounded border-gray-300 accent-blue-600"
            />
            Ingat Saya
          </label>
          <Link href="/auth/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            Lupa Password?
          </Link>
        </div>

        {/* Captcha */}
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-gray-700">Captcha</label>
          <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50">
            <span className="font-mono text-sm font-bold tracking-widest text-gray-800 select-all cursor-text">
              {captcha}
            </span>
            <button
              type="button"
              onClick={() => setCaptcha(generateCaptchaString())}
              className="ml-auto text-gray-400 hover:text-blue-600 transition-colors"
              title="Refresh captcha"
            >
              <FaSync size={13} />
            </button>
          </div>
          <input
            name="captchaInput"
            value={formData.captchaInput}
            onChange={handleChange}
            placeholder="Ketik captcha di atas"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors
              ${errors.captcha ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}
          />
          {errors.captcha && <p className="text-red-500 text-xs mt-1">{errors.captcha}</p>}
        </div>

        {/* Sign In */}
        <button
          type="submit"
          disabled={attempts === 0}
          className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all duration-200
            ${attempts === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md'}`}
        >
          Sign In
        </button>

        {/* Reset Kesempatan */}
        <button
          type="button"
          onClick={() => setAttempts(3)}
          disabled={attempts !== 0}
          className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all duration-200
            ${attempts === 0
              ? 'bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
        >
          Reset Kesempatan
        </button>

        <SocialAuth />

        <p className="text-center text-sm text-gray-500">
          Belum punya akun?{' '}
          <Link href="/auth/register" className="text-blue-600 hover:text-blue-700 font-semibold">
            Daftar
          </Link>
        </p>

      </form>
    </AuthFormWrapper>
  );
};

export default LoginPage;