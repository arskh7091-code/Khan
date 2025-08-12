import React, { useState, useEffect } from 'react';
import { Heart, BarChart3 } from 'lucide-react';
import MoodSheet from './components/MoodSheet';
import SummaryModal from './components/SummaryModal';

const emotions = [
  { id: 'joyful', label: 'Joyful', color: 'bg-emotions-joyful text-black' },
  { id: 'calm', label: 'Calm', color: 'bg-emotions-calm text-black' },
  { id: 'anxious', label: 'Anxious', color: 'bg-emotions-anxious text-white' },
  { id: 'sad', label: 'Sad', color: 'bg-emotions-sad text-white' },
  { id: 'angry', label: 'Angry', color: 'bg-emotions-angry text-white' },
  { id: 'grateful', label: 'Grateful', color: 'bg-emotions-grateful text-black' },
  { id: 'curious', label: 'Curious', color: 'bg-emotions-curious text-white' },
  { id: 'lonely', label: 'Lonely', color: 'bg-emotions-lonely text-white' },
  { id: 'excited', label: 'Excited', color: 'bg-emotions-excited text-white' },
  { id: 'hopeful', label: 'Hopeful', color: 'bg-emotions-hopeful text-white' }
];

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showMoodSheet, setShowMoodSheet] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  useEffect(() => {
    // Simulate loading with progress
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="gradient-bg h-full flex items-center justify-center">
        <div className="text-center text-white">
          <div className="mb-8">
            <Heart className="w-16 h-16 mx-auto mb-4 animate-pulse-slow" />
            <h1 className="text-3xl font-bold mb-2">Mood Mosaic</h1>
            <p className="text-lg opacity-90">Connecting hearts worldwide</p>
          </div>
          
          <div className="w-64 bg-white/20 rounded-full h-2 mb-4">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(loadingProgress, 100)}%` }}
            />
          </div>
          
          <p className="text-sm opacity-75">
            {loadingProgress < 30 ? 'Initializing map...' :
             loadingProgress < 60 ? 'Loading emotions...' :
             loadingProgress < 90 ? 'Connecting to global mood...' :
             'Almost ready!'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full relative bg-gray-100">
      {/* Map Container - Placeholder for now */}
      <div className="h-full w-full bg-gradient-to-br from-blue-400 via-green-400 to-blue-600 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-sm mx-4">
            <Heart className="w-12 h-12 mx-auto mb-4 animate-bounce-slow" />
            <h2 className="text-xl font-bold mb-2">Global Emotion Map</h2>
            <p className="text-sm opacity-90 mb-4">
              Share your mood and see how the world is feeling
            </p>
            <div className="text-xs opacity-75">
              🗺️ Interactive map loading...
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowMoodSheet(true)}
        className="floating-button w-16 h-16 flex items-center justify-center"
        aria-label="Share your mood"
      >
        <Heart className="w-6 h-6" />
      </button>

      {/* Summary Button */}
      <button
        onClick={() => setShowSummaryModal(true)}
        className="fixed bottom-6 left-6 bg-white text-indigo-600 rounded-full shadow-lg w-12 h-12 flex items-center justify-center transition-all duration-300 z-50"
        aria-label="View today's moods"
      >
        <BarChart3 className="w-5 h-5" />
      </button>

      {/* Mood Selection Bottom Sheet */}
      <MoodSheet
        isOpen={showMoodSheet}
        onClose={() => setShowMoodSheet(false)}
        emotions={emotions}
      />

      {/* Summary Modal */}
      <SummaryModal
        isOpen={showSummaryModal}
        onClose={() => setShowSummaryModal(false)}
        emotions={emotions}
      />
    </div>
  );
}

export default App;