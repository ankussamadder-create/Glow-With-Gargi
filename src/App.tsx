import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { INITIAL_VIDEOS, VideoItem } from './data/videos';
import { fetchAllVideos } from './lib/storage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { HomePage } from './pages/HomePage';
import { ReadingsPage } from './pages/ReadingsPage';
import { VideosPage } from './pages/VideosPage';
import { TarotPage } from './pages/TarotPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const refreshVideos = useCallback(async () => {
    const loaded = await fetchAllVideos();
    setVideos(loaded);
  }, []);

  useEffect(() => {
    refreshVideos();
  }, [refreshVideos]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF6F3] text-[#2B1928]">
      <ScrollToTop />
      <Header />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage videos={videos} onSelectVideo={setSelectedVideo} />}
          />
          <Route path="/readings" element={<ReadingsPage />} />
          <Route
            path="/videos"
            element={<VideosPage videos={videos} onSelectVideo={setSelectedVideo} />}
          />
          <Route
            path="/tarot"
            element={<TarotPage videos={videos} onSelectVideo={setSelectedVideo} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/admin"
            element={<AdminPage videos={videos} onRefreshVideos={refreshVideos} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
