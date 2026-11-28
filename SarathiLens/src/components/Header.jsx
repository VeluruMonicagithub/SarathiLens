// SarathiLens — Header.jsx

import { Globe, Shield } from 'lucide-react';
import { LANGUAGES, t } from '../utils/translations';

export default function Header({
  language,
  onLanguageChange,
  mode,
  onModeChange,
  highContrast,
  onHighContrastToggle,
  largeText,
  onLargeTextToggle,
  onPrivacyOpen,
}) {
  return (
    <header className="header" role="banner">
      <div className="header-inner">
        {/* Brand */}
        <div className="header-brand">
          <div className="brand-icon" aria-hidden="true">🧭</div>
          <div className="brand-text">
            <h1>SarathiLens</h1>
            <p>{t(language, 'appTagline')}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="header-controls">
          {/* Language Selector */}
          <label htmlFor="language-select" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
            {t(language, 'selectLanguage')}
          </label>
          <select
            id="language-select"
            className="select-control"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            aria-label="Select language"
          >
            {Object.entries(LANGUAGES).map(([code, { nativeLabel, label }]) => (
              <option key={code} value={code}>{nativeLabel} ({label})</option>
            ))}
          </select>

          {/* Mode Toggle */}
          <div className="mode-toggle" role="group" aria-label="Assistance mode">
            <button
              className={`mode-btn ${mode === 'first_time' ? 'active' : ''}`}
              onClick={() => onModeChange('first_time')}
              aria-pressed={mode === 'first_time'}
              aria-label="First-time user mode"
            >
              {t(language, 'modeFirstTime')}
            </button>
            <button
              className={`mode-btn ${mode === 'experienced' ? 'active' : ''}`}
              onClick={() => onModeChange('experienced')}
              aria-pressed={mode === 'experienced'}
              aria-label="Experienced user mode"
            >
              {t(language, 'modeExperienced')}
            </button>
          </div>

          {/* High Contrast */}
          <button
            className={`icon-btn ${highContrast ? 'active' : ''}`}
            onClick={onHighContrastToggle}
            aria-pressed={highContrast}
            aria-label={t(language, 'highContrast')}
            title={t(language, 'highContrast')}
          >
            ◑
          </button>

          {/* Large Text */}
          <button
            className={`icon-btn ${largeText ? 'active' : ''}`}
            onClick={onLargeTextToggle}
            aria-pressed={largeText}
            aria-label={t(language, 'largeText')}
            title={t(language, 'largeText')}
          >
            𝐀
          </button>

          {/* Privacy */}
          <button
            className="icon-btn"
            onClick={onPrivacyOpen}
            aria-label="Privacy information"
            title="Privacy & Safety"
          >
            <Shield size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
