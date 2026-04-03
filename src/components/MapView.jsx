import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, AlertTriangle } from 'lucide-react';

// Fix Leaflet's default marker icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create a custom pulsing icon for the user's location
const userIcon = L.divIcon({
  className: 'custom-user-icon',
  html: `<div style="background-color: #ef4444; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(239, 68, 68, 0.8);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Create a custom icon for hospitals
const hospitalIcon = L.divIcon({
  className: 'custom-hospital-icon',
  html: `<div style="background-color: #3b82f6; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 8px rgba(59, 130, 246, 0.8);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

// Component to handle auto-centering the map when location updates
function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 14);
    }
  }, [center, map]);
  return null;
}

// Component to handle focusing on the selected hospital
function FocusHospitalView({ selectedHospital }) {
  const map = useMap();
  useEffect(() => {
    if (selectedHospital) {
      map.flyTo([selectedHospital.location.lat, selectedHospital.location.lng], 15, { duration: 1.5 });
    }
  }, [selectedHospital, map]);
  return null;
}

export default function MapView({ location, error, isLoading, hospitals, selectedHospital }) {
  // Default to a central coordinate if location is missing (e.g., center of USA/India)
  const defaultPosition = [20.5937, 78.9629]; // Default India coordinates for hackathons
  const position = location ? [location.lat, location.lng] : defaultPosition;

  if (error) {
    return (
      <div className="card map-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
        <AlertTriangle size={48} color="#ef4444" style={{ marginBottom: '1rem' }} />
        <h3 style={{ color: '#991b1b', marginBottom: '0.5rem' }}>Location Access Denied</h3>
        <p style={{ color: '#b91c1c', textAlign: 'center' }}>{error}</p>
        <p style={{ color: '#7f1d1d', marginTop: '1rem', fontSize: '0.875rem' }}>Please enable location services to find nearby hospitals.</p>
      </div>
    );
  }

  return (
    <div className="card map-container" style={{ padding: 0 }}>
      {isLoading && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255,255,255,0.8)', zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ animation: 'spin 1s linear infinite', borderTop: '2px solid #3b82f6', borderRight: '2px solid transparent', borderRadius: '50%', width: '40px', height: '40px', marginBottom: '1rem' }}></div>
          <p style={{ color: '#3b82f6', fontWeight: 500 }}>Detecting your location...</p>
          <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}
      
      <MapContainer 
        center={position} 
        zoom={location ? 14 : 5} 
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {location && <ChangeView center={position} />}
        {selectedHospital && <FocusHospitalView selectedHospital={selectedHospital} />}
        
        {location && (
          <Marker position={position} icon={userIcon}>
            <Popup>
              <div style={{ textAlign: 'center' }}>
                <strong style={{ color: '#ef4444' }}>You are here</strong>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.8rem' }}>Emergency services will be routed here.</p>
              </div>
            </Popup>
          </Marker>
        )}

        {hospitals && hospitals.map(hospital => (
          <Marker 
            key={hospital.id} 
            position={[hospital.location.lat, hospital.location.lng]} 
            icon={hospitalIcon}
          >
            <Popup>
              <div style={{ textAlign: 'center' }}>
                <strong style={{ color: '#3b82f6' }}>{hospital.name}</strong>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.8rem' }}>{hospital.distance} • {hospital.time}</p>
                {hospital.type && <p style={{ margin: '0', fontSize: '0.75rem', color: '#64748b' }}>{hospital.type}</p>}
              </div>
            </Popup>
          </Marker>
        ))}

        {selectedHospital && location && (
          <Polyline 
            positions={[
              [location.lat, location.lng], 
              [selectedHospital.location.lat, selectedHospital.location.lng]
            ]} 
            color="#3b82f6" 
            dashArray="10, 10"
            weight={3}
            opacity={0.8}
          />
        )}
      </MapContainer>
    </div>
  );
}
