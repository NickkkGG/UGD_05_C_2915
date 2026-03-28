'use client';

import { useEffect } from 'react';
import { useAuth } from '../components/AuthContext';

export default function Home() {
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    if (isLoggedIn) {
      window.location.href = '/home';
    } else {
      window.location.href = '/auth/login';
    }
  }, [isLoggedIn]);

  return null;
}