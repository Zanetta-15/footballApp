import React, { createContext, useContext, useState } from 'react';

const AdminContext = createContext();

export const useAdmin = () => {
  return useContext(AdminContext);
};

export const AdminProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  const login = (username, password) => {
    // Simple authentication - in real app, this would call an API
    if (username === 'acitysportsadmin' && password === '@c1tysports') {
      setIsAdmin(true);
      setAdminUser({ username, role: 'admin' });
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    setAdminUser(null);
  };

  const value = {
    isAdmin,
    adminUser,
    login,
    logout
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};