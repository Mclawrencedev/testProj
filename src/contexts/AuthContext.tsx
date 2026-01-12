import React, { useState, createContext, useContext } from 'react';
export type UserRole = 'admin' | 'treasurer' | 'pastor' | 'secretary' | 'member' | 'guest' | 'inventory_manager';
export interface User {
  email: string;
  name: string;
  role: UserRole;
  permissions: string[];
}
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
// Mock user database with credentials
const MOCK_USERS: Record<string, {
  password: string;
  user: User;
}> = {
  'admin@church.com': {
    password: 'admin123',
    user: {
      email: 'admin@church.com',
      name: 'Senior Pastor John',
      role: 'admin',
      permissions: ['all']
    }
  },
  'treasurer@church.com': {
    password: 'treasurer123',
    user: {
      email: 'treasurer@church.com',
      name: 'Sarah Williams',
      role: 'treasurer',
      permissions: ['offerings', 'reports']
    }
  },
  'pastor@church.com': {
    password: 'pastor123',
    user: {
      email: 'pastor@church.com',
      name: 'Pastor Michael',
      role: 'pastor',
      permissions: ['members', 'announcements', 'projects', 'attendance']
    }
  },
  'secretary@church.com': {
    password: 'secretary123',
    user: {
      email: 'secretary@church.com',
      name: 'Emily Davis',
      role: 'secretary',
      permissions: ['members', 'announcements', 'attendance']
    }
  },
  'member@church.com': {
    password: 'member123',
    user: {
      email: 'member@church.com',
      name: 'John Smith',
      role: 'member',
      permissions: ['give', 'projects', 'announcements', 'view-contributions']
    }
  },
  'inventory@church.com': {
    password: 'inventory123',
    user: {
      email: 'inventory@church.com',
      name: 'James Wilson',
      role: 'inventory_manager',
      permissions: ['inventory']
    }
  },
  guest: {
    password: 'guest',
    user: {
      email: 'guest',
      name: 'Guest User',
      role: 'guest',
      permissions: ['projects-donate']
    }
  }
};
export function AuthProvider({
  children
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const login = (email: string, password: string): boolean => {
    const userData = MOCK_USERS[email.toLowerCase()];
    if (userData && userData.password === password) {
      setUser(userData.user);
      return true;
    }
    return false;
  };
  const logout = () => {
    setUser(null);
  };
  return <AuthContext.Provider value={{
    user,
    login,
    logout,
    isAuthenticated: !!user
  }}>
      {children}
    </AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}