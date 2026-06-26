import React, { useState, useEffect } from 'react';

export function DiscoveryScreen({ userId }: any) {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    const res = await fetch(`/api/discovery/${userId}`);
    const data = await res.json();
    setProfiles(data);
  };

  const handleSwipe = async (direction: 'left' | 'right') => {
    const profile = profiles[currentIndex];
    
    const res = await fetch('/api/swipe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ swiperId: userId, swipedId: profile.id, direction })
    });

    const result = await res.json();

    if (result.isMatch) {
      alert('🎉 It\'s a Match!');
    }

    setCurrentIndex(currentIndex + 1);
    setImageIndex(0);

    if (currentIndex + 1 >= profiles.length) {
      loadProfiles();
      setCurrentIndex(0);
    }
  };

  const handleReport = async () => {
    const reason = prompt('Why are you reporting this user?');
    if (!reason) return;

    await fetch('/api/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reporterId: userId,
        reportedId: profiles[currentIndex].id,
        reason
      })
    });

    alert('Report submitted. Thank you for keeping our community safe.');
    handleSwipe('left');
  };

  if (profiles.length === 0) {
    return <div className="empty-state">No more profiles for now. Check back later!</div>;
  }

  const currentProfile = profiles[currentIndex];
  const images = currentProfile.profile_images?.length > 0 
    ? currentProfile.profile_images 
    : ['https://via.placeholder.com/400x600/667eea/fff?text=No+Photo'];

  return (
    <div className="discovery-screen">
      <div className="profile-card">
        <div className="image-carousel">
          <img src={images[imageIndex]} alt="Profile" />
          
          <div className="carousel-dots">
            {images.map((_: any, i: number) => (
              <span key={i} className={i === imageIndex ? 'active' : ''} />
            ))}
          </div>

          <button className="nav-btn left" onClick={() => setImageIndex(Math.max(0, imageIndex - 1))}>‹</button>
          <button className="nav-btn right" onClick={() => setImageIndex(Math.min(images.length - 1, imageIndex + 1))}>›</button>
        </div>

        <div className="profile-info">
          <h2>{currentProfile.name}, {currentProfile.age}</h2>
          <p className="location">📍 {currentProfile.city}</p>
          <p className="bio">{currentProfile.bio}</p>

          {currentProfile.what_i_like && (
            <div className="section">
              <h4>What I Like:</h4>
              <p>{currentProfile.what_i_like}</p>
            </div>
          )}

          {currentProfile.what_i_looking_for && (
            <div className="section">
              <h4>What I'm Looking For:</h4>
              <p>{currentProfile.what_i_looking_for}</p>
            </div>
          )}

          <div className="verified-badge">✅ Video Verified</div>
        </div>
      </div>

      <div className="action-buttons">
        <button className="action-btn dislike" onClick={() => handleSwipe('left')}>✕</button>
        <button className="action-btn report" onClick={handleReport}>🚩</button>
        <button className="action-btn like" onClick={() => handleSwipe('right')}>💘</button>
      </div>
    </div>
  );
}
