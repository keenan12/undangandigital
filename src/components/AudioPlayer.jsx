import React, { useEffect, useRef, useState } from 'react';
import { FaMusic, FaPause } from 'react-icons/fa';

// Placeholder audio URL (Royalty free wedding music)
// In a real scenario, this would be a local file import like: import bgMusic from '../assets/music.mp3';
const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'; 

const AudioPlayer = ({ isPlaying, onToggle }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(error => console.log("Audio play failed:", error));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', ZIndex: 1000 }}>
      <audio ref={audioRef} src={MUSIC_URL} loop />
      {isPlaying !== null && ( // Only show button after interaction started
        <button 
          onClick={onToggle}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            color: 'var(--color-primary)',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            backdropFilter: 'blur(4px)',
            border: '1px solid var(--color-primary)'
          }}
        >
          {isPlaying ? <FaPause size={14} /> : <FaMusic size={14} />}
        </button>
      )}
    </div>
  );
};

export default AudioPlayer;
