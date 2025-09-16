import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { PenTool, Menu, X, Sparkles, User, Home } from 'lucide-react';
import { useUser } from '../context/UserContext';
import LoginModal from './LoginModal';

const AppHeader = ({ currentView, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isLoggedIn, user } = useUser();

  const navigation = [
    { name: 'Home', id: 'home', icon: Home },
    { name: 'Generate', id: 'generate', icon: Sparkles },
    { name: 'Features', id: 'features', icon: PenTool },
    { name: 'Profile', id: 'profile', icon: User }
  ];

  const handleNavClick = (id) => {
    if ((id === 'generate' || id === 'profile') && !isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="bg-surface/80 backdrop-blur-sm border-b border-warm-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="bg-gradient-to-br from-warm-400 to-warm-600 p-2 rounded-lg">
                <PenTool className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text">Story Weaver AI</h1>
                <p className="text-xs text-warm-600 hidden sm:block">Craft compelling narratives</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      currentView === item.id
                        ? 'bg-primary text-white'
                        : 'text-text hover:bg-warm-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {isLoggedIn && (
                <div className="hidden sm:flex items-center space-x-2 text-sm">
                  <span className="text-warm-600">Credits:</span>
                  <span className="font-semibold text-text">{user.credits}</span>
                  {user.subscriptionStatus === 'free' && (
                    <>
                      <span className="text-warm-600">|</span>
                      <span className="text-warm-600">Today:</span>
                      <span className="font-semibold text-text">
                        {user.dailyGenerations}/{user.maxDailyGenerations}
                      </span>
                    </>
                  )}
                </div>
              )}
              
              <ConnectButton />
              
              {!isLoggedIn && (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="btn-primary hidden sm:block"
                >
                  Sign In
                </button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg text-text hover:bg-warm-100"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-warm-200 py-4 animate-fade-in">
              <nav className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                        currentView === item.id
                          ? 'bg-primary text-white'
                          : 'text-text hover:bg-warm-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </button>
                  );
                })}
                
                {isLoggedIn && (
                  <div className="px-4 py-3 bg-warm-50 rounded-lg">
                    <div className="text-sm text-warm-600 space-y-1">
                      <div>Credits: <span className="font-semibold text-text">{user.credits}</span></div>
                      {user.subscriptionStatus === 'free' && (
                        <div>
                          Today: <span className="font-semibold text-text">
                            {user.dailyGenerations}/{user.maxDailyGenerations}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {!isLoggedIn && (
                  <button
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full btn-primary"
                  >
                    Sign In
                  </button>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </>
  );
};

export default AppHeader;