import React, { useState } from 'react';

export function OnboardingFlow({ user, onComplete }: any) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: 18,
    gender: 'male',
    interested_in: 'female',
    city: '',
    bio: '',
    what_i_like: '',
    what_i_looking_for: '',
    profile_images: [] as string[]
  });

  const handleNext = async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      await saveProfile();
    }
  };

  const saveProfile = async () => {
    try {
      await fetch('/api/user/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, ...formData })
      });
      onComplete();
    } catch (error) {
      alert('Failed to save profile');
    }
  };

  const handleImageUpload = (e: any) => {
    const files = Array.from(e.target.files).slice(0, 9);
    // In production, upload to Cloudinary
    const urls = files.map((f: any) => URL.createObjectURL(f));
    setFormData({ ...formData, profile_images: urls });
  };

  return (
    <div className="onboarding-container">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(step / 3) * 100}%` }} />
      </div>

      {step === 1 && (
        <div className="step">
          <h2>Basic Info</h2>
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Age (18+)"
            min="18"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
          />
          <input
            type="text"
            placeholder="City"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          />
        </div>
      )}

      {step === 2 && (
        <div className="step">
          <h2>I am...</h2>
          <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          <h2>Looking for...</h2>
          <select value={formData.interested_in} onChange={(e) => setFormData({ ...formData, interested_in: e.target.value })}>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="both">Both</option>
          </select>

          <textarea
            placeholder="Bio (Tell us about yourself...)"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            rows={4}
          />
        </div>
      )}

      {step === 3 && (
        <div className="step">
          <h2>Profile Gallery (Optional)</h2>
          <p className="subtitle">Add up to 9 photos</p>
          
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
          />

          <div className="image-grid">
            {formData.profile_images.map((url, i) => (
              <img key={i} src={url} alt={`Profile ${i + 1}`} />
            ))}
          </div>

          <textarea
            placeholder="What I like..."
            value={formData.what_i_like}
            onChange={(e) => setFormData({ ...formData, what_i_like: e.target.value })}
            rows={3}
          />

          <textarea
            placeholder="What I'm looking for..."
            value={formData.what_i_looking_for}
            onChange={(e) => setFormData({ ...formData, what_i_looking_for: e.target.value })}
            rows={3}
          />
        </div>
      )}

      <button className="primary-btn" onClick={handleNext} disabled={!formData.name || !formData.city}>
        {step === 3 ? 'Complete' : 'Next'}
      </button>
    </div>
  );
}
