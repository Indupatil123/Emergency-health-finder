import { useState } from 'react';
import { Bot, Send, AlertCircle, Info, Stethoscope } from 'lucide-react';

export default function AISuggestions() {
  const [symptoms, setSymptoms] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // This mocked function is designed to be easily replaced by an actual OpenAI integration
  const analyzeSymptoms = async (text) => {
    setIsAnalyzing(true);
    setAnalysis(null);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const lowerText = text.toLowerCase();
    
    // Simple heuristic parser mimicking what an LLM would categorize
    if (lowerText.includes('chest') || lowerText.includes('heart') || lowerText.includes('breath') || lowerText.includes('accident') || lowerText.includes('bleed')) {
      setAnalysis({
        level: 'critical',
        title: 'High Risk Detected',
        message: 'Your symptoms suggest a potentially life-threatening condition.',
        action: 'Call emergency services or go to the nearest hospital immediately.',
        icon: <AlertCircle color="#dc2626" size={24} />
      });
    } else if (lowerText.includes('fever') || lowerText.includes('cough') || lowerText.includes('headache')) {
      setAnalysis({
        level: 'moderate',
        title: 'Mild Symptoms',
        message: 'These are common symptoms that might indicate a viral infection.',
        action: 'Rest, hydrate, and consider taking over-the-counter medication. If symptoms persist for more than 48 hours, consult a doctor.',
        icon: <Info color="#f59e0b" size={24} />
      });
    } else if (text.trim().length > 0) {
      setAnalysis({
        level: 'low',
        title: 'General Assessment',
        message: 'Your symptoms do not immediately indicate a severe emergency.',
        action: 'Monitor your condition. Schedule an appointment with a general physician if you continue to feel unwell.',
        icon: <Stethoscope color="#3b82f6" size={24} />
      });
    } else {
      setAnalysis({
        level: 'none',
        title: 'No Input',
        message: 'Please describe your symptoms for an AI assessment.',
        action: 'Enter symptoms in the text box above.',
        icon: <Info color="#64748b" size={24} />
      });
    }
    
    setIsAnalyzing(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (symptoms.trim()) {
      analyzeSymptoms(symptoms);
    }
  };

  return (
    <div className="card ai-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <Bot color="#3b82f6" size={24} />
        <h2 style={{ fontSize: '1.25rem', margin: 0, color: '#1e293b' }}>AI Triage Checker</h2>
      </div>
      
      <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
        Describe how you are feeling in a few words to get immediate preliminary guidance.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <input
          type="text"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g. Sharp chest pain, or mild fever"
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: '0.5rem',
            border: '1px solid #cbd5e1',
            outline: 'none',
            fontSize: '1rem'
          }}
        />
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={isAnalyzing || !symptoms.trim()}
          style={{ padding: '0.75rem' }}
        >
          {isAnalyzing ? (
            <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span>
          ) : (
            <Send size={18} />
          )}
        </button>
      </form>

      {analysis && (
        <div style={{
          backgroundColor: analysis.level === 'critical' ? '#fef2f2' : analysis.level === 'moderate' ? '#fffbeb' : '#eff6ff',
          border: `1px solid ${analysis.level === 'critical' ? '#fecaca' : analysis.level === 'moderate' ? '#fde68a' : '#bfdbfe'}`,
          borderRadius: '0.5rem',
          padding: '1rem',
          display: 'flex',
          gap: '1rem',
          alignItems: 'flex-start',
          animation: 'fadeIn 0.3s ease-in'
        }}>
          <div>{analysis.icon}</div>
          <div>
            <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.05rem', color: analysis.level === 'critical' ? '#991b1b' : '#92400e' }}>
              {analysis.title}
            </h3>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#475569' }}>
              {analysis.message}
            </p>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e293b' }}>
              <strong>Action:</strong> {analysis.action}
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
