
import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import MoodHistory from './pages/MoodHistory';
import AIChat from './pages/AIChat';
import Toolkit from './pages/Toolkit';
import ProfilePage from './pages/ProfilePage';
import Navbar from './components/Navbar';
import { Page, MoodEntry, User } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [moods, setMoods] = useState<MoodEntry[]>([
    { id: '1', date: '2023-10-20', mood: 'Happy', note: 'Had a great walk in the park.' },
    { id: '2', date: '2023-10-21', mood: 'Stressed', note: 'Work deadline approaching.' },
    { id: '3', date: '2023-10-22', mood: 'Tired', note: 'Late night finishing chores.' },
    { id: '4', date: '2023-10-23', mood: 'Happy', note: 'Caught up with an old friend.' },
  ]);

  const navigate = (page: Page) => setCurrentPage(page);

  const handleLogin = (name: string) => {
    setUser({ 
      name, 
      email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
      bio: "Finding peace one day at a time.",
      avatar: ""
    });
    setCurrentPage('dashboard');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const addMood = (entry: Omit<MoodEntry, 'id'>) => {
    const newEntry = { ...entry, id: Math.random().toString(36).substr(2, 9) };
    setMoods(prev => [newEntry, ...prev]);
  };

  return (
    <div className="min-h-screen transition-colors duration-500">
      {currentPage !== 'landing' && currentPage !== 'auth' && (
        <Navbar 
            currentPage={currentPage} 
            navigate={navigate} 
            user={user || { name: 'Sarah', email: 'sarah@example.com' }} 
        />
      )}
      
      <main>
        {currentPage === 'landing' && <LandingPage onStart={() => navigate('auth')} onLogin={() => navigate('auth')} />}
        {currentPage === 'auth' && <AuthPage onLogin={handleLogin} />}
        {currentPage === 'dashboard' && <Dashboard userName={user?.name || 'Sarah'} addMood={addMood} navigate={navigate} />}
        {currentPage === 'history' && <MoodHistory moods={moods} />}
        {currentPage === 'chat' && <AIChat />}
        {currentPage === 'toolkit' && <Toolkit />}
        {currentPage === 'profile' && user && (
          <ProfilePage user={user} onUpdate={handleUpdateUser} />
        )}
      </main>
    </div>
  );
};

export default App;
