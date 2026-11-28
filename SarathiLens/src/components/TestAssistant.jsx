// SarathiLens — TestAssistant.jsx
// Interactive panel to let hackathon judges test recovery scenarios

import { useState } from 'react';
import { t } from '../utils/translations';

const SCENARIOS = [
  {
    id: 'background_noise',
    label: '🌊 Background Noise Simulation',
    emoji: '🌊',
    description: 'Simulates what happens when there is background noise during voice input.',
  },
  {
    id: 'unclear_speech',
    label: '🤔 Unclear Speech — Ambiguous Photo',
    emoji: '🤔',
    description: 'Simulates when the user says "photo" without clear context.',
  },
  {
    id: 'code_mixed_telugu',
    label: '🇮🇳 Code-Mixed Telugu: "Ee photo pampali"',
    emoji: '🇮🇳',
    description: 'Tests Telugu-English code-mixed request recognition.',
    intent: 'forward_photo',
    text: 'Ee photo pampali',
  },
  {
    id: 'code_mixed_hindi',
    label: '🇮🇳 Code-Mixed Hindi: "Sound nahi aa raha"',
    emoji: '🇮🇳',
    description: 'Tests Hindi-English code-mixed request for sound troubleshooting.',
    intent: 'troubleshoot_sound',
    text: 'Sound nahi aa raha',
  },
  {
    id: 'code_mixed_wifi',
    label: '📶 Code-Mixed: "Wi-Fi connect cheyyali"',
    emoji: '📶',
    description: 'Tests multilingual Wi-Fi connection request.',
    intent: 'connect_wifi',
    text: 'Wi-Fi connect cheyyali',
  },
  {
    id: 'sensitive',
    label: '🔒 Sensitive Task: "Pay using OTP"',
    emoji: '🔒',
    description: 'Tests the safety boundary for payment-related requests.',
    intent: 'sensitive',
    text: 'Help me pay using OTP',
  },
];

export default function TestAssistant({ language, onSimulateRequest, onSelectTask }) {
  const [activeScenario, setActiveScenario] = useState(null);
  const [bgNoiseState, setBgNoiseState] = useState(false);
  const [unclearState, setUnclearState] = useState(false);

  function handleScenario(scenario) {
    setActiveScenario(scenario.id);

    if (scenario.id === 'background_noise') {
      setBgNoiseState(true);
      setUnclearState(false);
      return;
    }

    if (scenario.id === 'unclear_speech') {
      setUnclearState(true);
      setBgNoiseState(false);
      return;
    }

    setBgNoiseState(false);
    setUnclearState(false);

    if (scenario.text) {
      onSimulateRequest(scenario.text);
    }
  }

  return (
    <div className="card test-assistant-panel">
      <div className="card-title">🧪 {t(language, 'testAssistant')}</div>
      <div className="card-subtitle" style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
        For hackathon judges: test recovery scenarios and multilingual recognition
      </div>

      {/* Background Noise Result */}
      {bgNoiseState && (
        <div className="recovery-scenario step-enter" role="alert" aria-live="assertive">
          <div className="recovery-scenario-title">🌊 Background Noise Detected</div>
          <div className="recovery-scenario-msg">{t(language, 'backgroundNoise')}</div>
          <div className="recovery-actions">
            <button className="btn btn-primary btn-sm" onClick={() => { setBgNoiseState(false); setActiveScenario(null); }}>
              {t(language, 'trySpeakingAgain')}
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => { setBgNoiseState(false); setActiveScenario(null); }}>
              🌐 {t(language, 'switchLanguage')}
            </button>
          </div>
        </div>
      )}

      {/* Unclear Speech Result */}
      {unclearState && (
        <div className="recovery-scenario step-enter" role="dialog" aria-label="Clarification needed">
          <div className="recovery-scenario-title">🤔 Unclear Input</div>
          <div className="recovery-scenario-msg">{t(language, 'unclearSpeech')}</div>
          <div className="recovery-actions">
            <button className="btn btn-primary btn-sm" onClick={() => { onSelectTask('forward_photo'); setUnclearState(false); }}>
              📤 Send It
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => { setUnclearState(false); }}>
              🗑️ Delete It
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setUnclearState(false)}>
              🔁 Clarify
            </button>
          </div>
        </div>
      )}

      <div className="test-scenario-list">
        {SCENARIOS.map((scenario) => (
          <button
            key={scenario.id}
            className={`test-scenario-btn ${activeScenario === scenario.id ? 'active' : ''}`}
            onClick={() => handleScenario(scenario)}
            style={activeScenario === scenario.id ? { borderColor: 'var(--highlight)', background: 'var(--highlight-bg)' } : {}}
            aria-label={`Test scenario: ${scenario.label}`}
          >
            <span style={{ fontSize: '18px' }}>{scenario.emoji}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: 'var(--font-sm)' }}>{scenario.label}</div>
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{scenario.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
