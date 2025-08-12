import React, { useState } from 'react';
import { X, MapPin, User, MessageSquare } from 'lucide-react';

interface Emotion {
  id: string;
  label: string;
  color: string;
}

interface MoodSheetProps {
  isOpen: boolean;
  onClose: () => void;
  emotions: Emotion[];
}

const profanityWords = ['damn', 'hell', 'shit', 'fuck', 'bitch', 'ass']; // Basic list

const filterProfanity = (text: string): string => {
  let filtered = text;
  profanityWords.forEach(word => {
    const regex = new RegExp(word, 'gi');
    filtered = filtered.replace(regex, '*'.repeat(word.length));
  });
  return filtered;
};

const MoodSheet: React.FC<MoodSheetProps> = ({ isOpen, onClose, emotions }) => {
  const [selectedEmotion, setSelectedEmotion] = useState<string>('');
  const [nickname, setNickname] = useState('');
  const [note, setNote] = useState('');
  const [useLocation, setUseLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selectedEmotion) return;

    setIsSubmitting(true);
    
    try {
      // TODO: Implement Firebase submission
      const moodData = {
        emotion: selectedEmotion,
        nickname: nickname.trim() || 'Anonymous',
        note: filterProfanity(note.trim()),
        useLocation,
        timestamp: new Date().toISOString(),
        // TODO: Add rounded coordinates if location is enabled
      };

      console.log('Submitting mood:', moodData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset form
      setSelectedEmotion('');
      setNickname('');
      setNote('');
      setUseLocation(false);
      
      onClose();
    } catch (error) {
      console.error('Error submitting mood:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Bottom Sheet */}
      <div className={`bottom-sheet ${isOpen ? 'open' : 'closed'} max-h-[85vh]`}>
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-6 pb-4">
          <h2 className="text-xl font-bold text-gray-900">I'm feeling...</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 overflow-y-auto custom-scrollbar">
          {/* Emotion Selection */}
          <div className="mb-6">
            <div className="grid grid-cols-2 gap-3">
              {emotions.map((emotion) => (
                <button
                  key={emotion.id}
                  onClick={() => setSelectedEmotion(emotion.id)}
                  className={`emotion-chip ${emotion.color} ${
                    selectedEmotion === emotion.id 
                      ? 'ring-2 ring-indigo-500 ring-offset-2' 
                      : 'hover:scale-105'
                  }`}
                >
                  {emotion.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          {selectedEmotion && (
            <div className="space-y-4 animate-in slide-in-from-bottom duration-300">
              {/* Nickname */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 mr-2" />
                  Nickname (optional)
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value.slice(0, 20))}
                  placeholder="How should we call you?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  maxLength={20}
                />
                <div className="text-xs text-gray-500 mt-1">
                  {nickname.length}/20 characters
                </div>
              </div>

              {/* Note */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  What's on your mind? (optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value.slice(0, 100))}
                  placeholder="Share your thoughts..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  rows={3}
                  maxLength={100}
                />
                <div className="text-xs text-gray-500 mt-1">
                  {note.length}/100 characters
                </div>
              </div>

              {/* Location Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-gray-600" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Use my location
                    </div>
                    <div className="text-xs text-gray-500">
                      Rounded for privacy
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setUseLocation(!useLocation)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    useLocation ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      useLocation ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all min-h-[56px] flex items-center justify-center"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Sharing your mood...
                  </div>
                ) : (
                  'Share my mood'
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MoodSheet;