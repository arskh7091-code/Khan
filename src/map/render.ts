import L from 'leaflet';
import { AggregatedMood } from '../firebase';

// Emotion colors mapping
const emotionColors: Record<string, string> = {
  joyful: '#FFD700',
  calm: '#87CEEB',
  anxious: '#FF6B6B',
  sad: '#4682B4',
  angry: '#DC143C',
  grateful: '#32CD32',
  curious: '#9370DB',
  lonely: '#708090',
  excited: '#FF4500',
  hopeful: '#20B2AA'
};

// Initialize map
export const initializeMap = (containerId: string): L.Map => {
  const map = L.map(containerId, {
    center: [20, 0], // Center on world
    zoom: 2,
    zoomControl: true,
    attributionControl: true,
    maxZoom: 18,
    minZoom: 2
  });

  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  // Customize zoom control for mobile
  map.zoomControl.setPosition('bottomright');

  return map;
};

// Create custom marker for aggregated moods
export const createMoodMarker = (aggregatedMood: AggregatedMood): L.CircleMarker => {
  const { latR, lngR, total, dominantEmotion, emotions } = aggregatedMood;
  
  // Calculate marker size based on total moods (min 10px, max 50px)
  const radius = Math.min(Math.max(total * 2, 10), 50);
  
  // Get color for dominant emotion
  const color = emotionColors[dominantEmotion] || '#666666';
  
  const marker = L.circleMarker([latR, lngR], {
    radius,
    fillColor: color,
    color: '#ffffff',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.6
  });

  // Create popup content
  const emotionList = Object.entries(emotions)
    .sort(([, a], [, b]) => b - a)
    .map(([emotion, count]) => `<li>${emotion}: ${count}</li>`)
    .join('');

  const popupContent = `
    <div class="mood-popup">
      <h3 style="margin: 0 0 8px 0; color: ${color};">
        ${total} mood${total > 1 ? 's' : ''} shared here
      </h3>
      <p style="margin: 0 0 8px 0; font-weight: bold;">
        Most felt: ${dominantEmotion}
      </p>
      <ul style="margin: 0; padding-left: 16px; font-size: 12px;">
        ${emotionList}
      </ul>
    </div>
  `;

  marker.bindPopup(popupContent);

  return marker;
};

// Update map with aggregated mood data
export const updateMapWithMoods = (map: L.Map, aggregatedMoods: AggregatedMood[]) => {
  // Clear existing mood markers (keep base layers)
  map.eachLayer((layer) => {
    if (layer instanceof L.CircleMarker) {
      map.removeLayer(layer);
    }
  });

  // Add new mood markers
  aggregatedMoods.forEach(aggregatedMood => {
    const marker = createMoodMarker(aggregatedMood);
    marker.addTo(map);
  });
};

// Get user's current location (with permission)
export const getCurrentLocation = (): Promise<{ lat: number; lng: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  });
};

// Add user location marker
export const addUserLocationMarker = (map: L.Map, lat: number, lng: number): L.Marker => {
  const userIcon = L.divIcon({
    className: 'user-location-marker',
    html: '<div style="background: #4F46E5; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  const marker = L.marker([lat, lng], { icon: userIcon });
  marker.bindPopup('Your location (approximate)');
  marker.addTo(map);

  return marker;
};