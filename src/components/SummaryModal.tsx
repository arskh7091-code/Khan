import React from 'react';
import { X, TrendingUp, Globe, Clock } from 'lucide-react';

interface Emotion {
  id: string;
  label: string;
  color: string;
}

interface SummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  emotions: Emotion[];
}

// Mock data for demonstration
const mockSummaryData = {
  totalMoods: 1247,
  topEmotions: [
    { emotion: 'joyful', count: 342, percentage: 27.4 },
    { emotion: 'calm', count: 298, percentage: 23.9 },
    { emotion: 'hopeful', count: 187, percentage: 15.0 }
  ],
  hourlyData: [
    { hour: '00:00', count: 23 },
    { hour: '06:00', count: 45 },
    { hour: '12:00', count: 89 },
    { hour: '18:00', count: 67 },
    { hour: '23:00', count: 34 }
  ]
};

const SummaryModal: React.FC<SummaryModalProps> = ({ isOpen, onClose, emotions }) => {
  if (!isOpen) return null;

  const getEmotionById = (id: string) => emotions.find(e => e.id === id);

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-4 bg-white rounded-2xl z-50 overflow-hidden flex flex-col max-h-[calc(100vh-2rem)]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <Globe className="w-6 h-6 mr-3 text-indigo-600" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">Today's Global Moods</h2>
              <p className="text-sm text-gray-500">Last 24 hours</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Moods</p>
                  <p className="text-2xl font-bold">{mockSummaryData.totalMoods.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-8 h-8 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Active Now</p>
                  <p className="text-2xl font-bold">89</p>
                </div>
                <Clock className="w-8 h-8 opacity-80" />
              </div>
            </div>
          </div>

          {/* Top 3 Emotions */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Felt Emotions</h3>
            <div className="space-y-3">
              {mockSummaryData.topEmotions.map((item, index) => {
                const emotion = getEmotionById(item.emotion);
                if (!emotion) return null;

                return (
                  <div key={item.emotion} className="flex items-center p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-center w-8 h-8 bg-white rounded-full mr-4 font-bold text-gray-600">
                      {index + 1}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${emotion.color}`}>
                          {emotion.label}
                        </span>
                        <span className="text-sm font-semibold text-gray-900">
                          {item.count} moods
                        </span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      
                      <div className="text-xs text-gray-500 mt-1">
                        {item.percentage}% of all moods
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activity Timeline */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Timeline</h3>
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-end justify-between h-32 mb-2">
                {mockSummaryData.hourlyData.map((data, index) => (
                  <div key={data.hour} className="flex flex-col items-center flex-1">
                    <div 
                      className="bg-indigo-600 rounded-t w-6 transition-all duration-500"
                      style={{ 
                        height: `${(data.count / Math.max(...mockSummaryData.hourlyData.map(d => d.count))) * 100}%`,
                        minHeight: '8px'
                      }}
                    />
                    <div className="text-xs text-gray-500 mt-2">{data.hour}</div>
                    <div className="text-xs font-medium text-gray-700">{data.count}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 text-center">
                Peak activity around noon and evening
              </p>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-800">
              💡 <strong>Privacy Note:</strong> All locations are rounded to protect user privacy. 
              Data is aggregated and anonymized.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SummaryModal;