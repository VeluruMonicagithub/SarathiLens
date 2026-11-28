// SarathiLens Speech Utilities
// Uses Web Speech API and SpeechSynthesis — browser support varies

let currentUtterance = null;
let recognitionInstance = null;

// --- Speech Output (SpeechSynthesis) ---

export function isSpeechSynthesisAvailable() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speak(text, lang = 'en-IN', onEnd = null) {
  if (!isSpeechSynthesisAvailable()) {
    if (onEnd) onEnd();
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  // Try to pick a voice that matches the language
  const voices = window.speechSynthesis.getVoices();
  const matchingVoice = voices.find(
    (v) => v.lang === lang || v.lang.startsWith(lang.split('-')[0])
  );
  if (matchingVoice) {
    utterance.voice = matchingVoice;
  }

  utterance.onend = () => {
    currentUtterance = null;
    if (onEnd) onEnd();
  };

  utterance.onerror = () => {
    currentUtterance = null;
    if (onEnd) onEnd();
  };

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (isSpeechSynthesisAvailable()) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}

export function isSpeaking() {
  return isSpeechSynthesisAvailable() && window.speechSynthesis.speaking;
}

// --- Speech Recognition ---

export function isSpeechRecognitionAvailable() {
  return (
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
  );
}

export function startListening({ lang = 'en-IN', onResult, onError, onStart, onEnd }) {
  if (!isSpeechRecognitionAvailable()) {
    if (onError) onError('unavailable');
    return null;
  }

  // Stop any existing recognition
  stopListening();

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.lang = lang;
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  recognition.onstart = () => {
    if (onStart) onStart();
  };

  recognition.onresult = (event) => {
    const results = event.results[0];
    const transcript = results[0].transcript;
    const confidence = results[0].confidence;
    if (onResult) onResult(transcript, confidence);
  };

  recognition.onerror = (event) => {
    let errorType = event.error;
    if (event.error === 'not-allowed' || event.error === 'permission-denied') {
      errorType = 'permission_denied';
    } else if (event.error === 'no-speech') {
      errorType = 'no_speech';
    } else if (event.error === 'network') {
      errorType = 'network';
    } else if (event.error === 'aborted') {
      errorType = 'aborted';
    }
    if (onError) onError(errorType);
  };

  recognition.onend = () => {
    recognitionInstance = null;
    if (onEnd) onEnd();
  };

  try {
    recognition.start();
    recognitionInstance = recognition;
    return recognition;
  } catch {
    if (onError) onError('start_failed');
    return null;
  }
}

export function stopListening() {
  if (recognitionInstance) {
    try {
      recognitionInstance.abort();
    } catch {
      // ignore
    }
    recognitionInstance = null;
  }
}
