/**
 * TraceIt — Authentication Context
 * AuthContext.jsx
 *
 * Manages user authentication state, sign-in, account creation, demo profiles,
 * 1-bit pixel avatar selection + persistence, and sign-out.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  getCurrentUser,
  login as authLogin,
  register as authRegister,
  getDemoAccounts,
  ensureDefaultUsers,
  updateCurrentUserAvatar,
} from '../services/auth.js';
import { clearCurrentUserSession } from '../services/storage.js';
import AvatarPickerModal from '../components/AvatarPickerModal.jsx';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());
  const [isAvatarPickerOpen, setIsAvatarPickerOpen] = useState(false);

  useEffect(() => {
    ensureDefaultUsers();
  }, []);

  const login = (email, password) => {
    const res = authLogin(email, password);
    if (res.success && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const register = (userData) => {
    const res = authRegister(userData);
    if (res.success && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const loginDemo = (accountId) => {
    const demos = getDemoAccounts();
    const target = demos.find((d) => d.id === accountId) || demos[0];
    if (target) {
      return login(target.email, target.password);
    }
    return { success: false, message: 'Demo account not found' };
  };

  const logout = () => {
    clearCurrentUserSession();
    setUser(null);
    setIsAvatarPickerOpen(false);
  };

  const openAvatarPicker = useCallback(() => {
    if (user) {
      setIsAvatarPickerOpen(true);
    }
  }, [user]);

  const closeAvatarPicker = useCallback(() => {
    setIsAvatarPickerOpen(false);
  }, []);

  const updateAvatar = useCallback((avatarId) => {
    const updated = updateCurrentUserAvatar(avatarId);
    if (updated) {
      setUser(updated);
    }
  }, []);

  const resolvedAvatarId = typeof user?.avatarId === 'number' ? user.avatarId : 0;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        loginDemo,
        logout,
        openAvatarPicker,
        closeAvatarPicker,
        updateAvatar,
      }}
    >
      {children}
      <AvatarPickerModal
        isOpen={isAvatarPickerOpen && Boolean(user)}
        selectedId={resolvedAvatarId}
        onSelect={updateAvatar}
        onClose={closeAvatarPicker}
      />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
