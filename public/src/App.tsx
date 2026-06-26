import React, { useState, useEffect } from 'react';
import { VerificationScreen } from './components/VerificationScreen';
import { OnboardingFlow } from './components/OnboardingFlow';
import { DiscoveryScreen } from './components/DiscoveryScreen';
import { MatchesScreen } from './components/MatchesScreen';
import { ProfileScreen } from './components/ProfileScreen';
import './App.css';

declare global {
  interface Window {
    Telegram: any;
  }
}

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [screen, setScreen] = useState<string>('loading');
  const tg = window.Telegram?.WebApp;

  useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
      loadUser();
    }
  }, []);

  const loadUser = async () => {
    try {
      const telegramId = tg?.initDataUnsafe?.user?.id || 123456; // Test fallback
      const res = await fetch(`/api/user/${telegramId}`);
      const userData = await res.json();
      
      setUser(userData);

      if (!userData.name || userData.name === 'New User') {
        setScreen('onboarding');
      } else if (userData.verification_status === 'pending') {
        setScreen('verification_pending');
      } else if (userData.verification_status === 'rejected') {
        setScreen('verification');
      } else if (userData.verification_status === 'approved') {
        setScreen('discovery');
      } else {
        setScreen('verification');
      }
    } catch (error) {
      console.error('Failed to load user:', error);
      setScreen('error');
    }
  };

  const handleVerificationComplete = () => {
    setScreen('verification_pending');
  };

  const handleOnboardingComplete = () => {
    loadUser();
  };

  if (screen === 'loading') {
    return <div className="loading-screen">Loading...</div>;
  }

  if (screen === 'error') {
    return <div className="error-screen">Something went wrong. Please try again.</div>;
  }

  if (screen === 'onboarding') {
    return <OnboardingFlow user={user} onComplete={handleOnboardingComplete} />;
  }

  if (screen === 'verification') {
    return <VerificationScreen userId={user.id} onComplete={handleVerificationComplete} />;
  }

  if (screen === 'verification_pending') {
    return (
      <div className="pending-screen">
        <div className="pending-card">
          <div className="icon">⏳</div>
          <h2>Verification Under Review</h2>
          <p>Your video is being reviewed by our team. You'll be notified within 24 hours.</p>
          <p className="subtitle">This keeps our community 100% authentic and safe.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="bottom-nav">
        <button onClick={() => setScreen('discovery')} className={screen === 'discovery' ? 'active' : ''}>
          🔥 Discover
        </button>
        <button onClick={() => setScreen('matches')} className={screen === 'matches' ? 'active' : ''}>
          💘 Matches
        </button>
        <button onClick={() => setScreen('profile')} className={screen === 'profile' ? 'active' : ''}>
          👤 Profile
        </button>
      </div>

      {screen === 'discovery' && <DiscoveryScreen userId={user.id} />}
      {screen === 'matches' && <MatchesScreen userId={user.id} />}
      {screen === 'profile' && <ProfileScreen user={user} onUpdate={loadUser} />}
    </div>
  );
}
