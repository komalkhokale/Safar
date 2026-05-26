'use client';

import { useEffect, useState } from 'react';
import { clearToken, getCurrentUser, getToken } from '@/src/api';
import { useAuth } from '@/lib/AuthContext';

export interface CurrentUser {
  id: string;
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
  email?: string | null;
  dob?: string | null;
  address?: string | null;
  isVerified?: boolean;
  role?: string;
}

function normalizeUser(user: CurrentUser): CurrentUser {
  const derivedName =
    user.name?.trim() ||
    [user.firstName, user.lastName].filter(Boolean).join(' ').trim() ||
    '';

  return {
    ...user,
    name: derivedName || null,
  };
}

function readCachedUser() {
  if (typeof window === 'undefined') {
    return null;
  }

  const stored = window.localStorage.getItem('navbar_user');

  if (!stored) {
    return null;
  }

  try {
    return normalizeUser(JSON.parse(stored) as CurrentUser);
  } catch {
    return null;
  }
}

function writeCachedUser(user: CurrentUser | null) {
  if (typeof window === 'undefined') {
    return;
  }

  if (!user) {
    window.localStorage.removeItem('navbar_user');
    window.dispatchEvent(new Event('storage'));
    return;
  }

  window.localStorage.setItem('navbar_user', JSON.stringify(user));
  window.dispatchEvent(new Event('storage'));
}

export function useCurrentUser() {
  const { user: authUser, updateUser, logout: authLogout, isLoggedIn } = useAuth();
  const [cachedUser, setCachedUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const user = authUser
    ? normalizeUser(authUser as CurrentUser)
    : cachedUser;

  useEffect(() => {
    let active = true;

    const loadUser = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await getCurrentUser<CurrentUser>();

        if (!active) return;

        const normalized = normalizeUser(response);
        writeCachedUser(normalized);
        setCachedUser(normalized);
        updateUser(normalized);
      } catch (err) {
        if (!active) return;

        const message =
          err instanceof Error ? err.message : 'Failed to load current user.';

        setError(message);

        if (message === 'Session expired') {
          clearToken();
          writeCachedUser(null);
          setCachedUser(null);
          authLogout();
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    const timer = window.setTimeout(() => {
      if (!active) return;

      const token = getToken();
      const cached = readCachedUser();

      setCachedUser(cached);

      if (!token) {
        writeCachedUser(null);
        setCachedUser(null);
        setLoading(false);
        return;
      }

      void loadUser();
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [authLogout, updateUser]);

  const refresh = async () => {
    const response = await getCurrentUser<CurrentUser>();
    const normalized = normalizeUser(response);
    writeCachedUser(normalized);
    setCachedUser(normalized);
    updateUser(normalized);
    return normalized;
  };

  return {
    user: user ?? (isLoggedIn ? (authUser as CurrentUser | null) : null),
    loading,
    error,
    refresh,
  };
}
