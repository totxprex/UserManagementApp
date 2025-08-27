import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { loginApi } from '../services/api';
import { Analytics } from '../services/analytics';

interface AuthContextData {
  token: string | null;
  initializing: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextData>({
  token: null,
  initializing: true,
  login: async () => {},
  logout: async () => {}
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string|null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync('authToken');
        if (storedToken) setToken(storedToken);
      } finally {
        setInitializing(false);
      }
    };
    loadToken();
  }, []);

  const login = async (email: string, password: string) => {
    const authToken = await loginApi(email, password);
    await SecureStore.setItemAsync('authToken', authToken);
    setToken(authToken);
    Analytics.logEvent('login', { email });
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync('authToken');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, initializing, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
