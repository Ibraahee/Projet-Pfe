import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('bi_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem('bi_user'); }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Pour la démo, on simule l'appel API
      // const { data } = await api.post('/auth/login', { email, password });
      const data = {
        token: 'mock_jwt_token_hafsa_2024',
        user: { id: 1, name: 'Hafsa Salim', email, role: 'admin' }
      };
      localStorage.setItem('bi_token', data.token);
      localStorage.setItem('bi_user', JSON.stringify(data.user));
      api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      setUser(data.user);
      toast.success(`Bienvenue, ${data.user.name} !`);
      return true;
    } catch (err) {
      toast.error('Identifiants incorrects.');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('bi_token');
    localStorage.removeItem('bi_user');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
    toast('Déconnexion réussie.', { icon: '👋' });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
