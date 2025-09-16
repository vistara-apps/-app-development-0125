import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    email: null,
    subscriptionStatus: 'free', // 'free', 'premium'
    credits: 5,
    dailyGenerations: 0,
    maxDailyGenerations: 5
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = (email) => {
    setUser(prev => ({ ...prev, email }));
    setIsLoggedIn(true);
  };

  const logout = () => {
    setUser({
      email: null,
      subscriptionStatus: 'free',
      credits: 5,
      dailyGenerations: 0,
      maxDailyGenerations: 5
    });
    setIsLoggedIn(false);
  };

  const useGeneration = () => {
    if (user.subscriptionStatus === 'premium') {
      return true;
    }
    
    if (user.dailyGenerations < user.maxDailyGenerations) {
      setUser(prev => ({
        ...prev,
        dailyGenerations: prev.dailyGenerations + 1
      }));
      return true;
    }
    
    return false;
  };

  const useCredit = () => {
    if (user.credits > 0) {
      setUser(prev => ({
        ...prev,
        credits: prev.credits - 1
      }));
      return true;
    }
    return false;
  };

  const upgradeToPremium = () => {
    setUser(prev => ({
      ...prev,
      subscriptionStatus: 'premium'
    }));
  };

  const addCredits = (amount) => {
    setUser(prev => ({
      ...prev,
      credits: prev.credits + amount
    }));
  };

  return (
    <UserContext.Provider value={{
      user,
      isLoggedIn,
      login,
      logout,
      useGeneration,
      useCredit,
      upgradeToPremium,
      addCredits
    }}>
      {children}
    </UserContext.Provider>
  );
};