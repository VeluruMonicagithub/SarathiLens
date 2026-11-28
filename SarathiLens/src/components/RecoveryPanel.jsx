// SarathiLens — RecoveryPanel.jsx
// Shows contextual recovery options for unknown/unclear requests

import { t } from '../utils/translations';
import { RotateCcw, Home, Keyboard } from 'lucide-react';

export default function RecoveryPanel({ language, intent, rawText, onRetry, onHome, onTypeInstead, onSwitchLanguage, onSelectTask }) {
  if (intent === 'sensitive') {
    return (
      <div className="safety-alert step-enter" role="alert">
        <div className="safety-alert-icon">⚠️</div>
        <div className="safety-alert-title">Safety Boundary</div>
        <div className="safety-alert-msg">{t(language, 'sensitiveTask')}</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
          <button className="btn btn-secondary btn-sm" onClick={onHome}><Home size={14} /> {t(language, 'home')}</button>
        </div>
      </div>
    );
  }

  if (intent === 'ambiguous_photo') {
    return (
      <div className="ambiguous-card step-enter" role="dialog" aria-label="Clarification needed">
        <strong style={{ color: 'var(--text-primary)' }}>🤔 Did you mean…?</strong>
        <p>I heard <strong>&ldquo;{rawText || 'photo'}&rdquo;</strong>. What would you like to do?</p>
        <div className="ambiguous-actions">
          <button className="btn btn-primary btn-sm" onClick={() => onSelectTask('forward_photo')}>
            📤 {t(language, 'sendPhoto')}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={onRetry}>
            🔁 {t(language, 'retry')}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={onTypeInstead}>
            <Keyboard size={14} /> {t(language, 'typeInstead')}
          </button>
        </div>
      </div>
    );
  }

  // Unknown task
  return (
    <div className="unknown-task-card step-enter" role="status" aria-live="polite">
      <div className="unknown-task-icon">🤷</div>
      <div className="unknown-task-title">Not Sure About That</div>
      <div className="unknown-task-msg">
        {rawText ? (
          <>I heard: <strong>&ldquo;{rawText}&rdquo;</strong><br /></>
        ) : null}
        {t(language, 'unknownTask')}
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
        <button className="btn btn-primary btn-sm" onClick={onRetry}>
          <RotateCcw size={14} /> {t(language, 'retry')}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={onTypeInstead}>
          <Keyboard size={14} /> {t(language, 'typeInstead')}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={onSwitchLanguage}>
          🌐 {t(language, 'switchLanguage')}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={onHome}>
          <Home size={14} /> {t(language, 'home')}
        </button>
      </div>
    </div>
  );
}
