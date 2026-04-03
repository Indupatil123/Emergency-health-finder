import { PhoneCall } from 'lucide-react';

export default function SOSButton() {
  const handleSOSClick = () => {
    // Show an immediate visual alert as requested
    alert("🚨 EMERGENCY INITIATED 🚨\nCalling Ambulance: 108");
  };

  return (
    <a 
      href="tel:108" 
      onClick={handleSOSClick}
      className="btn btn-danger"
      style={{ textDecoration: 'none' }}
    >
      <PhoneCall size={24} fill="currentColor" />
      <span>SOS / Call 108</span>
    </a>
  );
}
