import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setUser(null);
    delete api.defaults.headers.common['Authorization'];
  }, []);

  const setAuthData = useCallback((data) => {
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    const userData = {
      id: data.userId,
      email: data.email,
      fullName: data.fullName,
      roles: data.roles || [],
    };
    localStorage.setItem('user', JSON.stringify(userData));
    api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;
    setUser(userData);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          setUser(JSON.parse(storedUser));
        } else {
          logout();
        }
      } catch {
        logout();
      }
    }
    setLoading(false);
  }, [logout]);

const login = async (credentials) => {
  const res = await api.post('/auth/login', credentials);
  const data = res.data;
  setAuthData(data);
  return data;
};

  const register = async (data) => {
    const res = await api.post('/auth/register', data);
    return res.data;
  };

  const isAdmin = () => user?.roles?.includes('ROLE_ADMIN') ?? false;
  const isCandidate = () => user?.roles?.includes('ROLE_CANDIDATE') ?? false;
  const isAuthenticated = () => !!user;

  return (
    <AuthContext.Provider value={{
      user, loading, login, logout, register,
      setAuthData, isAdmin, isCandidate, isAuthenticated
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};