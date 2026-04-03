export const fetchNearbyHospitals = async (lat, lng, radius = 5000) => {
  const query = `
    [out:json];
    (
      node["amenity"="hospital"](around:${radius},${lat},${lng});
      way["amenity"="hospital"](around:${radius},${lat},${lng});
      relation["amenity"="hospital"](around:${radius},${lat},${lng});
      node["amenity"="clinic"](around:${radius},${lat},${lng});
    );
    out center;
  `;
  const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    // Process and sort by distance
    const hospitals = data.elements.map(el => {
      const hLat = el.lat || (el.center && el.center.lat);
      const hLng = el.lon || (el.center && el.center.lon);
      const distance = getDistanceFromLatLonInKm(lat, lng, hLat, hLng);
      
      return {
        id: el.id,
        name: el.tags?.name || (el.tags?.amenity === 'clinic' ? 'Local Clinic' : 'Medical Center'),
        type: el.tags?.amenity === 'clinic' ? 'Clinic' : 'Hospital',
        location: { lat: hLat, lng: hLng },
        distanceKm: distance,
        distance: distance < 1 ? `${Math.round(distance * 1000)} m` : `${distance.toFixed(1)} km`,
        time: `${Math.round(distance * 12)} mins` // very rough estimate assuming ~5km/h walking or slow city driving
      };
    });
    
    // Sort by distance
    hospitals.sort((a, b) => a.distanceKm - b.distanceKm);
    
    return hospitals.slice(0, 10); // Return top 10 closest
  } catch (error) {
    console.error("Error fetching hospitals:", error);
    return [];
  }
};

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2-lat1);
  const dLon = deg2rad(lon2-lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI/180)
}
