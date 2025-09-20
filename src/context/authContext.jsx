import React, { createContext, useContext, useState } from 'react';

//Create the context
const AuthContext = createContext();

//Create a custom hook for easy access to the context
export const useAuth = () => {
  return useContext(AuthContext);
};

//Create the Provider component
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => {
    // In a real app, you'd do this after a successful API call
    setIsLoggedIn(true);
  };

  const logout = () => {
    // In a real app, you'd clear any user tokens here
    setIsLoggedIn(false);
  };

  const value = {
    isLoggedIn,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};