import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

interface User {
  id?: number;
  name: string;
  email: string;
  role: string;
  careerGoal?: string;
  currentLevel: string;
  totalXp: int;
  streakCount: int;
}

// Java uses int, TypeScript uses number
type int = number;

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: String) => Promise<void>;
  register: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  updateUserStats: (xpGained: number, levelUp: boolean, newLevel?: string, streak?: number) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        
        // Sync profile state with server in background
        try {
          const res = await api.get('/auth/me');
          setUser(res.data);
          localStorage.setItem('user', JSON.stringify(res.data));
        } catch (error) {
          console.error("Failed to refresh user credentials", error);
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: String) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token: jwt, name, role } = res.data;

      localStorage.setItem('token', jwt);
      setToken(jwt);

      // Fetch complete user profile including stats
      const profileRes = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      
      setUser(profileRes.data);
      localStorage.setItem('user', JSON.stringify(profileRes.data));
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, role: string) => {
    setLoading(true);
    try {
      await api.post('/auth/register', { name, email, password, role });
      // Automatically login after successful registration
      await login(email, password);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const updateUserStats = (xpGained: number, levelUp: boolean, newLevel?: string, streak?: number) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      totalXp: user.totalXp + xpGained,
      currentLevel: levelUp && newLevel ? newLevel : user.currentLevel,
      streakCount: streak !== undefined ? streak : user.streakCount
    };

    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const refreshUser = async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
    } catch (error) {
      console.error("Error syncing profile details", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUserStats, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
