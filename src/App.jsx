import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
import './App.css';
import MapView from './components/MapView';
import SOSButton from './components/SOSButton';
import AISuggestions from './components/AISuggestions';
import HospitalList from './components/HospitalList';
import { fetchNearbyHospitals } from './utils/api';

function App() {
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);
  const [hospitals, setHospitals] = useState([]);
  const [isLoadingHospitals, setIsLoadingHospitals] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState(null);

  useEffect(() => {
    if (location) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsLoadingHospitals(true);
      fetchNearbyHospitals(location.lat, location.lng)
        .then(data => {
          setHospitals(data);
          setIsLoadingHospitals(false);
        })
        .catch(err => {
          console.error("Error fetching hospitals in app:", err);
          setIsLoadingHospitals(false);
        });
    }
  }, [location]);

  useEffect(() => {
    if (!navigator.geolocation) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocationError('Geolocation is not supported by your browser');
      setIsLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setIsLoadingLocation(false);
      },
      (error) => {
        setLocationError(`Unable to retrieve your location: ${error.message}`);
        setIsLoadingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-title">
          <Activity className="icon" size={32} />
          Emergency Health Finder
        </div>
        <SOSButton />
      </header>

      <main className="main-content">
        <div className="map-section">
          <MapView 
            location={location} 
            error={locationError} 
            isLoading={isLoadingLocation} 
            hospitals={hospitals}
            selectedHospital={selectedHospital}
          />
        </div>
        
        <aside className="sidebar">
          <AISuggestions />
          <HospitalList 
            location={location} 
            isLoadingLocation={isLoadingLocation || isLoadingHospitals} 
            hospitals={hospitals} 
            onSelectHospital={setSelectedHospital}
          />
        </aside>
      </main>
    </div>
  );
}

export default App;
