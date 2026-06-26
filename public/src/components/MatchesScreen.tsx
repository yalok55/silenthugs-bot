import React, { useState, useEffect } from 'react';

export function MatchesScreen({ userId }: any) {
  const [matches, setMatches] = useState<any[]>([]);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    const res = await fetch(`/api/matches/${userId}`);
    const data = await res.json();
    setMatches(data);
  };

  const openChat = (matchId: number) => {
    alert(`Chat with User #${matchId}\n\nNote: Full chat feature coming soon!\nFor now, exchange Telegram handles.`);
  };

  if (matches.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">💔</div>
        <h3>No matches yet</h3>
        <p>Keep swiping to find your perfect match!</p>
      </div>
    );
  }

  return (
    <div className="matches-screen">
      <h2 className="header">Your Matches 💘</h2>
      
      <div className="matches-grid">
        {matches.map((match) => (
          <div key={match.id} className="match-card" onClick={() => openChat(match.id)}>
            <img 
              src={match.profile_images?.[0] || 'https://via.placeholder.com/200/667eea/fff?text=No+Photo'} 
              alt={match.name} 
            />
            <div className="match-info">
              <h4>{match.name}</h4>
              <p>{match.city}</p>
            </div>
            <div className="verified-badge-small">✅</div>
          </div>
        ))}
      </div>
    </div>
  );
}
