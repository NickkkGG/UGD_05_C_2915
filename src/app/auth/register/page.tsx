'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash, FaSync, FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa';

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
  captcha: string;
};

const RegisterPage = () => {
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>();

  const [captcha, setCaptcha] = useState('------');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [strength, setStrength] = useState(0);

  const password = watch('password', '');

  const generateCaptchaString = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  };

  useEffect(() => {
    const t = setTimeout(() => setCaptcha(generateCaptchaString()), 0);
    return () => clearTimeout(t);
  }, []);

  // Password strength via useEffect (rumus dari soal)
  useEffect(() => {
    const s = Math.min(
      (password.length > 7 ? 25 : 0) +
      (/[A-Z]/.test(password) ? 25 : 0) +
      (/[0-9]/.test(password) ? 25 : 0) +
      (/[^A-Za-z0-9]/.test(password) ? 25 : 0),
      100
    );
    setStrength(s);
  }, [password]);

  const strengthLabel = strength === 0 ? '' : strength <= 25 ? 'Lemah' : strength <= 50 ? 'Sedang' : strength <= 75 ? 'Kuat' : 'Sangat Kuat';
  const strengthColor = strength <= 25 ? 'bg-red-500' : strength <= 50 ? 'bg-orange-400' : strength <= 75 ? 'bg-yellow-400' : 'bg-green-500';
  const strengthText = strength <= 25 ? 'text-red-500' : strength <= 50 ? 'text-orange-500' : strength <= 75 ? 'text-yellow-600' : 'text-green-600';

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) { toast.error('Konfirmasi password tidak cocok'); return; }
    if (data.captcha !== captcha) { toast.error('Captcha salah'); return; }
    toast.success('Register Berhasil! 🎉', { position: 'top-right' });
    router.push('/auth/login');
  };

  // Reusable input wrapper
  const InputWrapper = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{icon}</span>
      {children}
    </div>
  );

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">

        {/* Username */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Username <span className="text-gray-400 font-normal">(3–8 karakter)</span></label>
          <InputWrapper icon={<FaUser />}>
            <input
              {...register('username', {
                required: 'Username wajib diisi',
                minLength: { value: 3, message: 'Minimal 3 karakter' },
                maxLength: { value: 8, message: 'Maksimal 8 karakter' },
              })}
              placeholder="Masukkan username"
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500
                ${errors.username ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
            />
          </InputWrapper>
          {errors.username && <p className="text-red-500 text-xs">⚠️ {errors.username.message}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Email</label>
          <InputWrapper icon={<FaEnvelope />}>
            <input
              type="email"
              {...register('email', {
                required: 'Email wajib diisi',
                pattern: { value: /^[^\s@]+@[^\s@]+\.(com|net|co)$/, message: 'Format email tidak valid' },
              })}
              placeholder="Masukkan email"
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500
                ${errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
            />
          </InputWrapper>
          {errors.email && <p className="text-red-500 text-xs">⚠️ {errors.email.message}</p>}
        </div>

        {/* Nomor Telepon */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Nomor Telepon</label>
          <InputWrapper icon={<FaPhone />}>
            <input
              type="tel"
              {...register('nomorTelp', {
                required: 'Nomor telepon wajib diisi',
                minLength: { value: 10, message: 'Minimal 10 karakter' },
              })}
              onInput={e => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, ''); }}
              placeholder="Masukkan nomor telepon"
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500
                ${errors.nomorTelp ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
            />
          </InputWrapper>
          {errors.nomorTelp && <p className="text-red-500 text-xs">⚠️ {errors.nomorTelp.message}</p>}
        </div>

        {/* Password + Strength */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Password</label>
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', {
                required: 'Password wajib diisi',
                minLength: { value: 8, message: 'Minimal 8 karakter' },
              })}
              placeholder="Masukkan password"
              className={`w-full pl-9 pr-10 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500
                ${errors.password ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
            />
            <button type="button" onClick={() => setShowPassword(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {/* Strength Bar */}
          {password.length > 0 && (
            <div className="space-y-1">
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${strengthColor}`} style={{ width: `${strength}%` }} />
              </div>
              <p className={`text-xs font-semibold ${strengthText}`}>Kekuatan: {strengthLabel} ({strength}%)</p>
            </div>
          )}
          {errors.password && <p className="text-red-500 text-xs">⚠️ {errors.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Konfirmasi Password</label>
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type={showConfirm ? 'text' : 'password'}
              {...register('confirmPassword', { required: 'Konfirmasi password wajib diisi' })}
              placeholder="Ulangi password"
              className={`w-full pl-9 pr-10 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500
                ${errors.confirmPassword ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
            />
            <button type="button" onClick={() => setShowConfirm(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-xs">⚠️ {errors.confirmPassword.message}</p>}
        </div>

        {/* Captcha */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Captcha</label>
          <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-xl">
            <span className="font-mono text-base font-bold tracking-[0.25em] text-gray-800 bg-white px-3 py-1 rounded-lg border border-dashed border-gray-300 cursor-text select-all">
              {captcha}
            </span>
            <button type="button" onClick={() => setCaptcha(generateCaptchaString())}
              className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors">
              <FaSync className="text-xs" />
            </button>
          </div>
          <input
            {...register('captcha', { required: 'Captcha wajib diisi' })}
            placeholder="Ketik captcha di atas"
            className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500
              ${errors.captcha ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
          />
          {errors.captcha && <p className="text-red-500 text-xs">⚠️ {errors.captcha.message}</p>}
        </div>

        {/* Submit */}
        <button type="submit"
          className="w-full py-3 rounded-xl font-bold text-sm text-white
            bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700
            shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
        >
          Daftar Sekarang →
        </button>

        <SocialAuth />

        <p className="text-center text-sm text-gray-500 pt-1">
          Sudah punya akun?{' '}
          <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-bold">Login Sekarang</Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
};

export default RegisterPage;