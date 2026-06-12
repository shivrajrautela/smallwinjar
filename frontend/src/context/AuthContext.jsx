import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('swj_token'));
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const isAuthenticated = !!token && !!user;

  // Hydrate user from token on mount
  useEffect(() => {
    const hydrate = async () => {
      const storedToken = localStorage.getItem('swj_token');
      if (!storedToken) {
        setIsLoading(false);
        return;
      }
      try {
        const data = await authService.getMe();
        setUser(data.user || data);
        setToken(storedToken);
      } catch {
        localStorage.removeItem('swj_token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    hydrate();
  }, []);

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);
    const jwt = data.token;
    localStorage.setItem('swj_token', jwt);
    setToken(jwt);
    setUser(data.user);
    navigate('/');
    return data;
  }, [navigate]);

  const register = useCallback(async (formData) => {
    const data = await authService.register(formData);
    const jwt = data.token;
    localStorage.setItem('swj_token', jwt);
    setToken(jwt);
    setUser(data.user);
    navigate('/');
    return data;
  }, [navigate]);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // even if server call fails, clear local state
    }
    localStorage.removeItem('swj_token');
    setToken(null);
    setUser(null);
    navigate('/login');
  }, [navigate]);

  const updateProfile = useCallback(async (data) => {
    const result = await authService.updateMe(data);
    const updated = result.user || result;
    setUser(updated);
    return updated;
  }, []);

  const value = {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
