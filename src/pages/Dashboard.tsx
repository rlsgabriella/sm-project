import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ReactPlayer from 'react-player';
import { LogOut, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Player = ReactPlayer as any;
import { mockVideos, type Video } from '../data/mockVideos';
import VinylPlayer from '../components/VinylPlayer';
import './Dashboard.css';

const pageVariants = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  out: { opacity: 0 }
};

const Dashboard: React.FC = () => {
  // CORREÇÃO AQUI: Removemos o 'user' que não estava sendo usado
  // Ou usamos 'user: _user' se quiser manter a referência sem erro
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.div
      className="dashboard-vinyl-container"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: "tween", duration: 0.5 }}
    >
      <header className="dashboard-top-nav">
        <div className="dashboard-logo">
          SOCIALFLOW<span>®</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Sair <LogOut size={16} />
        </button>
      </header>

      <div className="dashboard-grid">
        {/* Left Column: Vinyl */}
        <div className="vinyl-column">
          <VinylPlayer
            isPlaying={!!selectedVideo}
            currentTrack={selectedVideo ? `0${mockVideos.findIndex(v => v.id === selectedVideo.id) + 1}. ${selectedVideo.title.substring(0, 15)}...` : "DASHBOARD CLIENTE"}
            duration={selectedVideo ? selectedVideo.duration : "0:00"}
          />
        </div>

        {/* Right Column: Content */}
        <div className="content-column">
          {!selectedVideo ? (
            <div className="tracklist-view">
              <div className="dashboard-hero-title">
                <h1>
                  <span className="title-bold">SUA MARCA MERECE</span><br />
                  <span className="title-italic">ser vista.</span>
                </h1>
              </div>

              <div className="tracklist-section">
                <h2 className="module-title">Módulo 1</h2>
                <div className="tracklist">
                  {mockVideos.map((video, index) => (
                    <motion.div
                      key={video.id}
                      className="track-item"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      onClick={() => setSelectedVideo(video)}
                    >
                      <span className="track-number">0{index + 1}</span>
                      <div className="track-thumbnail">
                        <img src={video.thumbnail} alt={video.title} />
                      </div>
                      <h3 className="track-title">{video.title}</h3>
                      <span className="track-duration">{video.duration}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              className="player-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <button className="back-to-list-btn" onClick={() => setSelectedVideo(null)}>
                <ArrowLeft size={18} /> Voltar para a lista
              </button>

              <div className="active-video-container">
                <div className="player-wrapper">
                  <Player
                    url={selectedVideo.url}
                    className="react-player"
                    width="100%"
                    height="100%"
                    controls
                    playing
                  />
                </div>
                <div className="active-video-info">
                  <h2>{selectedVideo.title}</h2>
                  <p>Módulo 1 • {selectedVideo.duration}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
