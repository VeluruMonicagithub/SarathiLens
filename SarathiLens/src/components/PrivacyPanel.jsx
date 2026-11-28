// SarathiLens — PrivacyPanel.jsx

import { X } from 'lucide-react';
import { t } from '../utils/translations';

export default function PrivacyPanel({ language, onClose }) {
  const points = t(language, 'privacyPoints');

  return (
    <div className="privacy-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="privacy-title" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="privacy-modal">
        <button className="privacy-close" onClick={onClose} aria-label="Close privacy information">
          <X size={16} />
        </button>
        <h2 id="privacy-title">🛡️ {t(language, 'privacyTitle')}</h2>
        <p>{t(language, 'privacyMessage')}</p>
        <ul>
          {Array.isArray(points) && points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
        <div style={{ marginTop: '24px', padding: '16px', background: 'var(--highlight-bg)', borderRadius: '12px', border: '1px solid var(--highlight)' }}>
          <strong style={{ color: '#c05c10' }}>⚠️ Note:</strong>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', marginLeft: '8px' }}>
            This is a prototype for demonstration. All interactions are simulated.
          </span>
        </div>
        <button className="btn btn-primary" style={{ marginTop: '20px', width: '100%' }} onClick={onClose} aria-label="Close privacy panel">
          {t(language, 'close')}
        </button>
      </div>
    </div>
  );
}
