import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, where, orderBy, limit, onSnapshot, Timestamp } from 'firebase/firestore';

// TODO: Replace with your Firebase config
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Types
export interface MoodEntry {
  emotion: string;
  nickname: string;
  note: string;
  latR?: number; // Rounded latitude
  lngR?: number; // Rounded longitude
  timestamp: Timestamp;
}

export interface AggregatedMood {
  latR: number;
  lngR: number;
  emotions: Record<string, number>;
  total: number;
  dominantEmotion: string;
}

// Helper function to round coordinates for privacy
export const roundCoordinate = (coord: number): number => {
  return Math.round(coord * 10) / 10; // Round to 1 decimal place
};

// Add a new mood entry
export const addMoodEntry = async (moodData: Omit<MoodEntry, 'timestamp'>) => {
  try {
    const docRef = await addDoc(collection(db, 'moods'), {
      ...moodData,
      timestamp: Timestamp.now()
    });
    console.log('Mood entry added with ID: ', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error adding mood entry: ', error);
    throw error;
  }
};

// Get moods from last 24 hours
export const getRecentMoods = (callback: (moods: MoodEntry[]) => void) => {
  const twentyFourHoursAgo = new Date();
  twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

  const q = query(
    collection(db, 'moods'),
    where('timestamp', '>=', Timestamp.fromDate(twentyFourHoursAgo)),
    orderBy('timestamp', 'desc'),
    limit(1000) // Limit to prevent excessive data transfer
  );

  return onSnapshot(q, (querySnapshot) => {
    const moods: MoodEntry[] = [];
    querySnapshot.forEach((doc) => {
      moods.push({ ...doc.data() } as MoodEntry);
    });
    callback(moods);
  });
};

// Aggregate moods by location
export const aggregateMoodsByLocation = (moods: MoodEntry[]): AggregatedMood[] => {
  const locationMap = new Map<string, AggregatedMood>();

  moods.forEach(mood => {
    if (mood.latR !== undefined && mood.lngR !== undefined) {
      const key = `${mood.latR},${mood.lngR}`;
      
      if (!locationMap.has(key)) {
        locationMap.set(key, {
          latR: mood.latR,
          lngR: mood.lngR,
          emotions: {},
          total: 0,
          dominantEmotion: mood.emotion
        });
      }

      const aggregated = locationMap.get(key)!;
      aggregated.emotions[mood.emotion] = (aggregated.emotions[mood.emotion] || 0) + 1;
      aggregated.total += 1;

      // Update dominant emotion
      const maxCount = Math.max(...Object.values(aggregated.emotions));
      aggregated.dominantEmotion = Object.keys(aggregated.emotions).find(
        emotion => aggregated.emotions[emotion] === maxCount
      ) || mood.emotion;
    }
  });

  return Array.from(locationMap.values());
};

// Get emotion statistics for the last 24 hours
export const getEmotionStats = (moods: MoodEntry[]) => {
  const emotionCounts: Record<string, number> = {};
  let totalMoods = 0;

  moods.forEach(mood => {
    emotionCounts[mood.emotion] = (emotionCounts[mood.emotion] || 0) + 1;
    totalMoods += 1;
  });

  // Sort emotions by count
  const sortedEmotions = Object.entries(emotionCounts)
    .sort(([, a], [, b]) => b - a)
    .map(([emotion, count]) => ({
      emotion,
      count,
      percentage: (count / totalMoods) * 100
    }));

  return {
    totalMoods,
    emotionCounts,
    topEmotions: sortedEmotions.slice(0, 3)
  };
};