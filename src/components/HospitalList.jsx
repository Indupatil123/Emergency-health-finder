import { Building2, Navigation, Clock } from 'lucide-react';



export default function HospitalList({ location, isLoadingLocation, hospitals, onSelectHospital }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <Building2 color="#10b981" size={24} />
        <h2 style={{ fontSize: '1.25rem', margin: 0, color: '#1e293b' }}>Nearest Hospitals</h2>
      </div>

      {isLoadingLocation ? (
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: '#64748b' }}>
          <div style={{ animation: 'pulse 1.5s infinite', width: '20px', height: '20px', backgroundColor: '#e2e8f0', borderRadius: '50%' }}></div>
          Loading nearby hospitals...
        </div>
      ) : !location ? (
        <p style={{ color: '#ef4444', fontSize: '0.9rem', backgroundColor: '#fef2f2', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #fecaca' }}>
          We need your location to show the nearest hospitals. Please enable location services.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {hospitals && hospitals.map((hospital) => (
            <div key={hospital.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #e2e8f0',
              borderRadius: '0.5rem',
              transition: 'background-color 0.2s',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: '#1e293b' }}>{hospital.name}</h3>
                <div style={{ display: 'flex', gap: '1rem', color: '#64748b', fontSize: '0.8rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <Navigation size={14} /> {hospital.distance}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <Clock size={14} /> {hospital.time}
                  </span>
                </div>
              </div>
              <button 
                className="btn btn-primary" 
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                onClick={() => onSelectHospital(hospital)}
              >
                Route
              </button>
            </div>
          ))}
          
          <button className="btn btn-outline" style={{ width: '100%', marginTop: '0.5rem' }}>
            View All in Area
          </button>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
