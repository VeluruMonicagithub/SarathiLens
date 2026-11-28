// SarathiLens — VoicePanel.jsx
// Microphone button, transcript display, text input fallback

import { useState } from 'react';
import { Mic, MicOff, Send } from 'lucide-react';
import { t } from '../utils/translations';
import { isSpeechRecognitionAvailable, startListening, stopListening } from '../utils/speech';

export default function VoicePanel({ language, isListening, onListeningChange, onRequest }) {
  const [transcript, setTranscript] = useState('');
  const [textInput, setTextInput] = useState('');
  const [error, setError] = useState('');
  const speechAvailable = isSpeechRecognitionAvailable();

  function handleMicClick() {
    if (isListening) {
      stopListening();
      onListeningChange(false);
      return;
    }

    setError('');
    setTranscript('');

    startListening({
      lang: language,
      onStart: () => onListeningChange(true),
      onResult: (text) => {
        setTranscript(text);
        onListeningChange(false);
        onRequest(text);
      },
      onError: (errorType) => {
        onListeningChange(false);
        if (errorType === 'permission_denied') {
          setError(t(language, 'micPermissionDenied'));
        } else if (errorType === 'unavailable') {
          setError(t(language, 'voiceUnavailable'));
        } else if (errorType === 'no_speech') {
          setError(t(language, 'speechError'));
        } else {
          setError(t(language, 'speechError'));
        }
      },
      onEnd: () => onListeningChange(false),
    });
  }

  function handleTextSubmit(e) {
    e.preventDefault();
    const val = textInput.trim();
    if (!val) return;
    setTranscript(val);
    setTextInput('');
    onRequest(val);
  }

  return (
    <div className="card voice-panel">
      <div className="card-title">
        🎤 {isListening ? t(language, 'listening') : 'Ask for Help'}
      </div>

      {!speechAvailable && (
        <div className="speech-unavailable-notice" role="alert">
          ℹ️ {t(language, 'voiceUnavailable')}
        </div>
      )}

      {speechAvailable && (
        <div className="mic-button-wrap">
          <button
            className={`mic-btn ${isListening ? 'listening' : ''}`}
            onClick={handleMicClick}
            aria-label={isListening ? t(language, 'stopListening') : t(language, 'startListening')}
            aria-pressed={isListening}
          >
            {isListening && <span className="listening-rings" aria-hidden="true" />}
            {isListening ? <MicOff size={28} /> : <Mic size={28} />}
          </button>
          <span className={`mic-label ${isListening ? 'listening-label' : ''}`}>
            {isListening ? t(language, 'listening') : t(language, 'startListening')}
          </span>
        </div>
      )}

      {transcript && (
        <div className={`transcript-display ${transcript ? 'has-text' : ''}`} aria-live="polite" aria-label="Recognized speech">
          &ldquo;{transcript}&rdquo;
        </div>
      )}

      {error && (
        <div className="transcript-display" style={{ background: 'var(--danger-bg)', color: 'var(--danger)' }} role="alert">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleTextSubmit} className="text-input-row" role="search" aria-label="Text request input">
        <input
          type="text"
          className="text-input"
          placeholder={t(language, 'typeRequest')}
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          aria-label={t(language, 'typeRequest')}
          autoComplete="off"
        />
        <button type="submit" className="submit-btn" aria-label={t(language, 'submitRequest')}>
          <Send size={16} />
        </button>
      </form>

      <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: '8px', textAlign: 'center' }}>
        Type or speak your request • Request recognition is rules-based
      </div>
    </div>
  );
}
