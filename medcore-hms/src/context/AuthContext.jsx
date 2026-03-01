import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const VALID_CREDENTIALS = {
  admin:     { password: 'admin123', role: 'Admin',        name: 'Admin User' },
  doctor:    { password: 'doc123',   role: 'Doctor',       name: 'Dr. System User' },
  reception: { password: 'rec123',   role: 'Receptionist', name: 'Reception User' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('hms_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback(async (username, password) => {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1000));
    const cred = VALID_CREDENTIALS[username];
    if (cred && cred.password === password) {
      const userData = { username, role: cred.role, name: cred.name };
      setUser(userData);
      sessionStorage.setItem('hms_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, message: 'Invalid credentials. Use demo credentials below.' };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem('hms_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
