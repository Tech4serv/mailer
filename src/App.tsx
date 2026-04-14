import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Templates from './components/Templates';
import Contacts from './components/Contacts';
import GmailAccounts from './components/GmailAccounts';
import Campaigns from './components/Campaigns';
import Attachments from './components/Attachments';
import Settings from './components/Settings';
import Login from './components/Login';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ElectronService } from './services/electronService';

interface User {
  username: string;
  loginTime: Date;
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useLocalStorage<User | null>('current-user', null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in and session is valid (24 hours)
    if (user) {
      const loginTime = new Date(user.loginTime);
      const now = new Date();
      const hoursDiff = (now.getTime() - loginTime.getTime()) / (1000 * 60 * 60);
      
      if (hoursDiff < 24) {
        setIsAuthenticated(true);
      } else {
        // Session expired
        setUser(null);
        setIsAuthenticated(false);
      }
    }
  }, [user, setUser]);

  const handleLogin = (credentials: { username: string; password: string }) => {
    // Simple authentication - in production, this would be a real API call
    if (credentials.username === 'admin' && credentials.password === 'password') {
      const newUser: User = {
        username: credentials.username,
        loginTime: new Date()
      };
      setUser(newUser);
      setIsAuthenticated(true);
    } else {
      alert('Invalid credentials. Use admin/password for demo.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'campaigns':
        return <Campaigns />;
      case 'templates':
        return <Templates />;
      case 'contacts':
        return <Contacts />;
      case 'accounts':
        return <GmailAccounts />;
      case 'attachments':
        return <Attachments />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return (
      <div>
        {!ElectronService.isElectron() && (
          <div className="bg-blue-600 text-white p-3 text-center text-sm">
            <strong>Web Demo Version</strong> - Download desktop app for full Gmail automation features
          </div>
        )}
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!ElectronService.isElectron() && (
        <div className="bg-amber-100 border-b border-amber-200 p-2 text-center text-sm text-amber-800">
          <strong>Web Demo:</strong> This version has limited functionality. Download the desktop app for Gmail automation.
        </div>
      )}
      <Navigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        user={user}
        onLogout={handleLogout}
      />
      <main className="pb-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;