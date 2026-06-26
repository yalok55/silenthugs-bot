import React from 'react';

export function ProfileScreen({ user, onUpdate }: any) {
  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      window.Telegram?.WebApp?.sendData('delete_account');
      alert('Please use /delete_account command in the bot to confirm deletion.');
    }
  };

  return (
    <div className="profile-screen">
      <div className="profile-header">
        <img 
          src={user.profile_images?.[0] || 'https://via.placeholder.com/150/667eea/fff?text=No+Photo'} 
          alt="Profile" 
          className="profile-avatar"
        />
        <h2>{user.name}, {user.age}</h2>
        <p>📍 {user.city}</p>
      </div>

      <div className="stats-row">
        <div className="stat">
          <div className="stat-value">⚡ {user.energy}</div>
          <div className="stat-label">Energy</div>
        </div>
        <div className="stat">
          <div className="stat-value">💎 {user.diamonds}</div>
          <div className="stat-label">Diamonds</div>
        </div>
        <div className="stat">
          <div className="stat-value">{user.has_spicy_access ? '🍓' : '🔒'}</div>
          <div className="stat-label">Spicy Mode</div>
        </div>
      </div>

      <div className="profile-bio">
        <h3>About Me</h3>
        <p>{user.bio}</p>
      </div>

      {user.what_i_like && (
        <div className="profile-section">
          <h3>What I Like</h3>
          <p>{user.what_i_like}</p>
        </div>
      )}

      {user.what_i_looking_for && (
        <div className="profile-section">
          <h3>What I'm Looking For</h3>
          <p>{user.what_i_looking_for}</p>
        </div>
      )}

      <div className="verification-status">
        {user.verification_status === 'approved' && (
          <div className="status approved">✅ Verified</div>
        )}
        {user.verification_status === 'pending' && (
          <div className="status pending">⏳ Verification Pending</div>
        )}
      </div>

      <div className="profile-actions">
        <button className="btn-secondary" onClick={onUpdate}>Edit Profile</button>
        <button className="btn-secondary">Buy Energy ⚡</button>
        <button className="btn-secondary">Buy Diamonds 💎</button>
        <button className="btn-danger" onClick={handleDeleteAccount}>Delete Account</button>
      </div>

      <div className="legal-links">
        <a href="#">Terms of Service</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Support</a>
      </div>
    </div>
  );
}
