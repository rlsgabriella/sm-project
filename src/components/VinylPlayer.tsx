import React from 'react';
import { motion } from 'framer-motion';
import './VinylPlayer.css';

interface VinylPlayerProps {
  isPlaying: boolean;
  currentTrack?: string;
  duration?: string;
}

const VinylPlayer: React.FC<VinylPlayerProps> = ({ isPlaying, currentTrack, duration }) => {
  return (
    <div className="vinyl-container">
      {/* Red/Gold subtle indicator arc around the vinyl */}
      <svg className="vinyl-indicator-arc" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 50,2 A 48,48 0 0 1 98,50" fill="none" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="0.5" />
        <circle cx="98" cy="50" r="1.5" fill="rgba(212, 175, 55, 0.8)" />
      </svg>
      
      {/* Vinyl Record */}
      <motion.div 
        className="vinyl-record"
        animate={{ rotate: isPlaying ? 360 : 0 }}
        transition={{ 
          repeat: Infinity, 
          duration: 10, 
          ease: "linear",
          // Pause animation when not playing by using a static state if needed,
          // but framer-motion handles `animate` nicely if we stop it. 
          // Actually, to stop and resume from current position, 
          // we might need more complex setup, but for now simple rotate is fine.
          // Wait, if isPlaying is false, it rotates back to 0. We want it to just stop.
          // A CSS animation class is often easier for play/pause state.
        }}
        // Using inline style for animation play state is better for pause/resume
        style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
      >
        <div className="vinyl-texture">
          <div className="vinyl-groove groove-1"></div>
          <div className="vinyl-groove groove-2"></div>
          <div className="vinyl-groove groove-3"></div>
          <div className="vinyl-groove groove-4"></div>
          
          <div className="vinyl-label">
             <div className="vinyl-hole"></div>
          </div>
        </div>
      </motion.div>

      {/* Floating Elements on top of Vinyl (like in reference) */}
      <div className="vinyl-floating-content">
        <div className="play-bars">
          <div className={`bar ${isPlaying ? 'playing' : ''}`}></div>
          <div className={`bar ${isPlaying ? 'playing' : ''}`}></div>
          <div className={`bar ${isPlaying ? 'playing' : ''}`}></div>
        </div>
        <div className="track-info">
          <span className="track-name">{currentTrack || "DASHBOARD CLIENTE"}</span>
        </div>
      </div>
      
      {duration && (
        <div className="track-timing">
          <span>0:00 / {duration}</span>
        </div>
      )}
    </div>
  );
};

export default VinylPlayer;
