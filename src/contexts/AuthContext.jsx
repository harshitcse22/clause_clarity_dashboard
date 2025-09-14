import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on app load
    const token = localStorage.getItem('contract-dashboard-token');
    const userData = localStorage.getItem('contract-dashboard-user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setIsLoading(false);
  }, []);

  const login = async (username, password) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock auth: accept any username, password must be test123
    if (password === 'test123') {
      const mockUser = {
        id: '1',
        username,
        name: username.split('@')[0] || username,
        email: username.includes('@') ? username : `${username}@company.com`
      };
      
      const mockToken = `mock-jwt-token-${Date.now()}`;
      
      localStorage.setItem('contract-dashboard-token', mockToken);
      localStorage.setItem('contract-dashboard-user', JSON.stringify(mockUser));
      
      setUser(mockUser);
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    localStorage.removeItem('contract-dashboard-token');
    localStorage.removeItem('contract-dashboard-user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};