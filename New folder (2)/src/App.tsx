import { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import HighContrastSettings, { type AppTheme } from './components/HighContrastSettings';
import LandingPage from './components/LandingPage';
import Accounts from './components/Accounts';
import History from './components/History';
import Transfer from './components/Transfer';
import Payments from './components/Payments';
import TopUp from './components/TopUp';
import Request from './components/Request';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request'>('landing');
  const [theme, setTheme] = useState<AppTheme>(() => {
    const saved = localStorage.getItem('app-theme');
    return saved ? JSON.parse(saved) : { bg: '#ffffff', text: '#000000', description: 'Default' };
  });

  const [textSize, setTextSize] = useState(1);

  const cycleTextSize = () => {
    setTextSize((prev) => {
      if (prev === 1) return 1.25;
      if (prev === 1.25) return 1.5;
      return 1;
    });
  };

  useEffect(() => {
    localStorage.setItem('app-theme', JSON.stringify(theme));
  }, [theme]);

  return (
    <div className="app">
      <main>
        {currentView === 'landing' && (
          <LandingPage
            onNavigate={setCurrentView}
            theme={theme}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'login' && (
          <Login
            onNavigate={setCurrentView}
            theme={theme}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'signup' && (
          <Signup
            onNavigate={setCurrentView}
            theme={theme}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'dashboard' && (
          <Dashboard
            theme={theme}
            onNavigate={setCurrentView}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'settings' && (
          <HighContrastSettings
            onNavigate={setCurrentView}
            onApplyTheme={setTheme}
            currentTheme={theme}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'accounts' && (
          <Accounts
            theme={theme}
            onNavigate={setCurrentView}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'history' && (
          <History
            theme={theme}
            onNavigate={setCurrentView}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'transfer' && (
          <Transfer
            theme={theme}
            onNavigate={setCurrentView}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'payments' && (
          <Payments
            theme={theme}
            onNavigate={setCurrentView}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'topup' && (
          <TopUp
            theme={theme}
            onNavigate={setCurrentView}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
        {currentView === 'request' && (
          <Request
            theme={theme}
            onNavigate={setCurrentView}
            textSize={textSize}
            onCycleTextSize={cycleTextSize}
          />
        )}
      </main>
    </div>
  )
}

export default App
