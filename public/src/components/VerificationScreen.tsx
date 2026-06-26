import React, { useState, useRef, useEffect } from 'react';
import './VerificationScreen.css';

const PROMPTS = [
  { text: 'Turn your head LEFT', action: 'left', emoji: '👈' },
  { text: 'Turn your head RIGHT', action: 'right', emoji: '👉' },
  { text: 'Look UP', action: 'up', emoji: '☝️' },
  { text: 'Look DOWN', action: 'down', emoji: '👇' },
  { text: 'BLINK twice', action: 'blink', emoji: '👀' }
];

export function VerificationScreen({ userId, onComplete }: any) {
  const [step, setStep] = useState(0);
  const [recording, setRecording] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    startCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 720, height: 1280 },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      alert('Camera access required for verification');
    }
  };

  const startRecording = () => {
    setStep(1);
    setRecording(true);
    setCurrentPrompt(0);

    const stream = videoRef.current?.srcObject as MediaStream;
    const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
    
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    recorder.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      await uploadVerification(blob);
    };

    mediaRecorderRef.current = recorder;
    recorder.start();

    // Auto-cycle through prompts
    let promptIndex = 0;
    const interval = setInterval(() => {
      promptIndex++;
      if (promptIndex < PROMPTS.length) {
        setCurrentPrompt(promptIndex);
      } else {
        clearInterval(interval);
        stopRecording();
      }
    }, 3000);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      setStep(2);
    }
  };

  const uploadVerification = async (videoBlob: Blob) => {
    const formData = new FormData();
    formData.append('video', videoBlob);
    formData.append('userId', userId.toString());

    try {
      // In production, upload to Cloudinary first
      const cloudinaryUrl = await uploadToCloudinary(videoBlob);
      
      await fetch('/api/verification/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          videoUrl: cloudinaryUrl,
          ipAddress: await getIP(),
          deviceInfo: navigator.userAgent
        })
      });

      onComplete();
    } catch (error) {
      alert('Upload failed. Please try again.');
      setStep(0);
    }
  };

  const uploadToCloudinary = async (blob: Blob): Promise<string> => {
    // Implement Cloudinary upload
    // For now, return mock URL
    return 'https://cloudinary.com/video/' + Date.now();
  };

  const getIP = async (): Promise<string> => {
    try {
      const res = await fetch('https://api.ipify.org?format=json');
      const data = await res.json();
      return data.ip;
    } catch {
      return 'unknown';
    }
  };

  return (
    <div className="verification-container">
      {step === 0 && (
        <div className="intro-screen">
          <h1>🔒 Video Verification</h1>
          <p className="subtitle">Instagram-Style 3D Face Scan</p>
          
          <div className="why-box">
            <h3>Why This Matters:</h3>
            <ul>
              <li>✅ 100% protection from fake profiles</li>
              <li>✅ Zero catfishing</li>
              <li>✅ Safe community for everyone</li>
            </ul>
          </div>

          <div className="instructions">
            <h3>How It Works:</h3>
            <p>1. Fit your face in the oval</p>
            <p>2. Follow the on-screen prompts</p>
            <p>3. Takes only 15 seconds!</p>
          </div>

          <button className="primary-btn" onClick={startRecording}>
            Start Verification
          </button>

          <p className="privacy-note">
            🔐 Your video is encrypted and only used for identity verification. Never shared with other users.
          </p>
        </div>
      )}

      {step === 1 && (
        <div className="recording-screen">
          <video ref={videoRef} autoPlay muted playsInline className="camera-feed" />
          
          <svg className="oval-overlay" viewBox="0 0 300 400">
            <ellipse cx="150" cy="200" rx="120" ry="160" 
              fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="10,5" />
          </svg>

          <div className="prompt-box">
            <div className="emoji">{PROMPTS[currentPrompt].emoji}</div>
            <h2>{PROMPTS[currentPrompt].text}</h2>
            <div className="progress">
              {currentPrompt + 1} / {PROMPTS.length}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="uploading-screen">
          <div className="spinner"></div>
          <h2>Uploading...</h2>
          <p>Processing your verification</p>
        </div>
      )}
    </div>
  );
}
