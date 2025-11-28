import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  type: 'farmer' | 'buyer';
  location: string;
  phone: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, type: 'farmer' | 'buyer') => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, type: 'farmer' | 'buyer') => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: type === 'farmer' ? 'John Doe' : 'Jane Smith',
      email,
      type,
      location: 'Mumbai, Maharashtra',
      phone: '‪+91 9876543210‬'
    });
  };

  const register = async (userData: any) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: userData.name,
      email: userData.email,
      type: userData.type,
      location: userData.location,
      phone: userData.phone
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
