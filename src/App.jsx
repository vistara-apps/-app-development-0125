import React, { useState } from 'react';
import AppHeader from './components/AppHeader';
import Hero from './components/Hero';
import StoryGenerator from './components/StoryGenerator';
import FeatureSelector from './components/FeatureSelector';
import UserProfile from './components/UserProfile';
import AppFooter from './components/AppFooter';
import { UserProvider } from './context/UserContext';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'generate':
        return <StoryGenerator />;
      case 'features':
        return <FeatureSelector />;
      case 'profile':
        return <UserProfile />;
      default:
        return (
          <>
            <Hero onGetStarted={() => setCurrentView('generate')} />
            <div className="py-16">
              <FeatureSelector isPreview={true} />
            </div>
          </>
        );
    }
  };

  return (
    <UserProvider>
      <div className="min-h-screen flex flex-col">
        <AppHeader currentView={currentView} onNavigate={setCurrentView} />
        <main className="flex-1">
          {renderCurrentView()}
        </main>
        <AppFooter />
      </div>
    </UserProvider>
  );
}

export default App;