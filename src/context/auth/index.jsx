import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../../data/mockData';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('nutricart_user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      // Remove sensitive fields
      const { password, ...safeUser } = userData;
      setUser(safeUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = mockUsers.find(
          u => u.email === email && u.password === password
        );

        if (foundUser) {
          const { password: _, ...safeUser } = foundUser;
          setUser(safeUser);
          localStorage.setItem('nutricart_user', JSON.stringify(foundUser));
          resolve(safeUser);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 500);
    });
  };

  const register = async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = mockUsers.find(u => u.email === userData.email);
        if (existingUser) {
          reject(new Error('Email already exists'));
          return;
        }

        const newUser = {
          id: mockUsers.length + 1,
          ...userData,
          role: 'user',
          createdAt: new Date().toISOString(),
          loyaltyPoints: 100,
          healthGoal: 'maintenance',
          dailyCalorieTarget: 2000,
          dietaryPreferences: [],
          address: null
        };

        mockUsers.push(newUser);

        const { password: _, ...safeUser } = newUser;
        setUser(safeUser);
        localStorage.setItem('nutricart_user', JSON.stringify(newUser));
        resolve(safeUser);
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nutricart_user');
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);

    // Update in localStorage
    const storedUser = JSON.parse(localStorage.getItem('nutricart_user')) || {};
    const updatedStored = { ...storedUser, ...updates };
    localStorage.setItem('nutricart_user', JSON.stringify(updatedStored));
  };

  const addLoyaltyPoints = (amount) => {
    const newPoints = (user?.loyaltyPoints || 0) + amount;
    updateUser({ loyaltyPoints: newPoints });
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isVendor: user?.role === 'vendor',
    login,
    register,
    logout,
    updateUser,
    addLoyaltyPoints
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
