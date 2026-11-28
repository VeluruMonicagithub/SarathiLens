// SarathiLens — App.jsx
// Main application orchestrator

import { useState, useCallback, useEffect, useRef } from 'react';
import Header from './components/Header';
import PhoneSimulator from './components/PhoneSimulator';
import VoicePanel from './components/VoicePanel';
import TaskSelector from './components/TaskSelector';
import StepGuide from './components/StepGuide';
import RecoveryPanel from './components/RecoveryPanel';
import PrivacyPanel from './components/PrivacyPanel';

import { detectIntent } from './utils/intentDetection';
import { getFlowData, t } from './utils/translations';
import { stopSpeaking } from './utils/speech';

// ===== FLOW DEFINITIONS =====

function getGeneralFlowSteps(taskId, language) {
  const data = getFlowData(language, taskId);
  if (data) return data.steps;

  // Fallback to English
  return getFlowData('en-IN', taskId)?.steps || [];
}

function getFlowGoal(taskId, language) {
  const data = getFlowData(language, taskId);
  if (data) return data.goal;
  return getFlowData('en-IN', taskId)?.goal || taskId;
}

// ===== PHONE SCREEN MAP =====
// Maps task + step index to the phone screen to show
const SCREEN_MAP = {
  forward_photo: ['gallery', 'photo_view', 'contact_select', 'confirm_send'],
  troubleshoot_sound: ['volume_settings', 'sound_mode', 'dnd_settings', 'bt_sound_settings'],
  connect_wifi: ['wifi_settings', 'wifi_settings', 'wifi_settings', 'success'],
  share_location: ['home', 'location_screen', 'contact_select', 'location_screen'],
  adjust_brightness: ['brightness_settings', 'brightness_settings', 'brightness_settings', 'brightness_settings'],
  take_screenshot: ['home', 'screenshot_screen', 'screenshot_screen', 'screenshot_screen'],
  transfer_data: ['home', 'transfer_screen', 'transfer_screen', 'transfer_screen'],
  connect_bluetooth: ['bt_connect_screen', 'bt_connect_screen', 'bt_connect_screen', 'success'],
};

// ===== SUCCESS INFO =====
function getSuccessInfo(taskId, language) {
  const labels = {
    forward_photo: { title: 'Photo Sent! 📤', subtitle: 'Your photo has been forwarded.', disclaimer: 'No real photo was accessed or sent.' },
    troubleshoot_sound: { title: 'Diagnostic Complete! 🔊', subtitle: 'We checked all common sound settings.', disclaimer: 'No real phone settings were changed.' },
    connect_wifi: { title: 'Connected! 📶', subtitle: 'Your phone is now connected to Wi-Fi.', disclaimer: 'No real Wi-Fi network was accessed.' },
    share_location: { title: 'Location Shared! 📍', subtitle: 'Your location has been shared.', disclaimer: 'No real GPS location was accessed or shared.' },
    adjust_brightness: { title: 'Brightness Set! ☀️', subtitle: 'Screen brightness has been adjusted.', disclaimer: 'No real setting was changed.' },
    take_screenshot: { title: 'Screenshot Taken! 📸', subtitle: 'Your screenshot is saved in Gallery.', disclaimer: 'No real screenshot was captured.' },
    transfer_data: { title: 'Transfer Complete! 📱', subtitle: 'Your data has been transferred.', disclaimer: 'No real data was accessed or transferred.' },
    connect_bluetooth: { title: 'Bluetooth Connected! 🔵', subtitle: 'Your device is now paired.', disclaimer: 'No real Bluetooth device was connected.' },
  };
  return labels[taskId] || { title: 'Done!', subtitle: '', disclaimer: 'This was simulated.' };
}

// ===== MAIN APP =====
export default function App() {
  // --- Accessibility ---
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

  // --- Language & Mode ---
  const [language, setLanguage] = useState('en-IN');
  const [mode, setMode] = useState('first_time');

  // --- UI State ---
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // --- Task State ---
  const [activeTask, setActiveTask] = useState(null);  // taskId
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [recoveryIntent, setRecoveryIntent] = useState(null);
  const [lastRawText, setLastRawText] = useState('');
  const [toast, setToast] = useState('');

  // --- Photo Flow State ---
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);

  // --- Sound Flow State ---
  const [soundState, setSoundState] = useState({
    volumes: { media: 50, ringtone: 70, alarm: 80 },
    mode: 'ring',
    dndEnabled: false,
    btEnabled: true,
    btDevices: [
      { id: 1, name: 'JBL Speaker', icon: '🔊', status: 'connected' },
      { id: 2, name: 'Samsung Earbuds', icon: '🎧', status: 'paired' },
    ],
    stepAnswered: false,
  });

  // --- Wi-Fi State ---
  const [wifiState, setWifiState] = useState({ enabled: false, selectedNetwork: null });

  // --- Brightness State ---
  const [brightnessState, setBrightnessState] = useState({ value: 50 });

  // --- Screenshot State ---
  const [screenshotState, setScreenshotState] = useState({ taken: false });

  // --- Location State ---
  const [locationState, setLocationState] = useState({ shared: false });

  // --- Transfer State ---
  const [transferState, setTransferState] = useState({ progress: 0 });
  const transferTimer = useRef(null);

  // --- Bluetooth Flow State ---
  const [btFlowState, setBtFlowState] = useState({
    enabled: false,
    devices: [
      { id: 1, name: 'JBL Speaker', icon: '🔊', status: 'paired' },
      { id: 2, name: 'Samsung Earbuds', icon: '🎧', status: 'paired' },
      { id: 3, name: 'Car Stereo', icon: '🚗', status: 'paired' },
    ],
    selectedDevice: null,
  });

  // Sound diagnostic: "can you hear?" tracking
  const [soundDiagStep, setSoundDiagStep] = useState(null); // null = not asked, 'asked' = question visible

  // Apply accessibility classes to <html>
  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle('high-contrast', highContrast);
    el.classList.toggle('large-text', largeText);
  }, [highContrast, largeText]);

  // Toast notification
  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }

  // ===== TASK LAUNCH =====
  function launchTask(taskId) {
    stopSpeaking();
    clearTransferTimer();
    setActiveTask(taskId);
    setCurrentStep(0);
    setIsCompleted(false);
    setRecoveryIntent(null);
    setSelectedPhoto(null);
    setSelectedContact(null);
    setSoundDiagStep(null);
    setWifiState({ enabled: false, selectedNetwork: null });
    setScreenshotState({ taken: false });
    setLocationState({ shared: false });
    setTransferState({ progress: 0 });
    setBtFlowState((s) => ({ ...s, enabled: false, selectedDevice: null }));
  }

  // ===== REQUEST HANDLER =====
  function handleRequest(text) {
    setLastRawText(text);
    const result = detectIntent(text);

    if (result.intent === 'sensitive') {
      setActiveTask(null);
      setRecoveryIntent('sensitive');
      return;
    }

    if (result.intent === 'unknown' || result.intent === 'empty') {
      setActiveTask(null);
      setRecoveryIntent('unknown');
      return;
    }

    if (result.intent === 'ambiguous_photo') {
      setActiveTask(null);
      setRecoveryIntent('ambiguous_photo');
      return;
    }

    launchTask(result.intent);
  }

  // ===== STEP NAVIGATION =====
  function handleAdvance() {
    const steps = getSteps();
    if (!steps) return;

    // For sound diagnostic, check if we can auto-advance
    if (activeTask === 'troubleshoot_sound') {
      setSoundDiagStep(null);
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
      setSoundDiagStep(null);

      // For transfer: start simulated progress on step 1
      if (activeTask === 'transfer_data' && currentStep === 1) {
        startTransferProgress();
      }

      // For screenshot: advance needs photo taken
      // For WiFi step 3: show success
      if (activeTask === 'connect_wifi' && currentStep === 2 && wifiState.selectedNetwork) {
        setIsCompleted(true);
      }

      // For bt step 3: auto-complete if device selected
      if (activeTask === 'connect_bluetooth' && currentStep === 2 && btFlowState.selectedDevice) {
        setIsCompleted(true);
      }
    } else {
      setIsCompleted(true);
    }
  }

  function handleBack() {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
      setSoundDiagStep(null);
    }
  }

  function handleRestart() {
    launchTask(activeTask);
  }

  function handleHome() {
    stopSpeaking();
    clearTransferTimer();
    setActiveTask(null);
    setRecoveryIntent(null);
    setIsCompleted(false);
    setCurrentStep(0);
  }

  // ===== PHOTO FLOW HANDLERS =====
  function handleSelectPhoto(photo) {
    setSelectedPhoto(photo);
    if (currentStep === 0) {
      setTimeout(() => setCurrentStep(1), 400);
    }
  }

  function handleForward() {
    if (currentStep === 1) {
      setCurrentStep(2);
    }
  }

  function handleSelectContact(contact) {
    setSelectedContact(contact);
    if (currentStep === 2) {
      setTimeout(() => setCurrentStep(3), 300);
    }
  }

  function handleSend() {
    setIsCompleted(true);
  }

  // ===== SOUND FLOW HANDLERS =====
  function handleSoundYes() {
    setIsCompleted(true);
  }

  function handleSoundNo() {
    setSoundDiagStep(null);
    if (currentStep < 3) {
      setCurrentStep((s) => s + 1);
    } else {
      // All steps exhausted
      setIsCompleted(true);
    }
  }

  // ===== GENERAL FLOW AUTO-ADVANCE =====
  // For general flows, user interacts with phone and we detect completion
  useEffect(() => {
    if (!activeTask || isCompleted) return;

    if (activeTask === 'connect_wifi') {
      if (currentStep === 1 && wifiState.enabled) {
        // Wi-Fi turned on — advance after short delay
        const t = setTimeout(() => setCurrentStep(2), 800);
        return () => clearTimeout(t);
      }
      if (currentStep === 2 && wifiState.selectedNetwork) {
        const t = setTimeout(() => setCurrentStep(3), 800);
        return () => clearTimeout(t);
      }
      if (currentStep === 3) {
        const t = setTimeout(() => setIsCompleted(true), 1200);
        return () => clearTimeout(t);
      }
    }

    if (activeTask === 'adjust_brightness') {
      if (currentStep === 1) {
        // User moved slider — advance after interaction
      }
    }

    if (activeTask === 'connect_bluetooth') {
      if (currentStep === 1 && btFlowState.enabled) {
        const t = setTimeout(() => setCurrentStep(2), 800);
        return () => clearTimeout(t);
      }
      if (currentStep === 2 && btFlowState.selectedDevice) {
        const t = setTimeout(() => setCurrentStep(3), 800);
        return () => clearTimeout(t);
      }
      if (currentStep === 3) {
        const t = setTimeout(() => setIsCompleted(true), 1200);
        return () => clearTimeout(t);
      }
    }

    if (activeTask === 'take_screenshot' && screenshotState.taken) {
      const t = setTimeout(() => setIsCompleted(true), 1500);
      return () => clearTimeout(t);
    }

    if (activeTask === 'share_location' && locationState.shared) {
      const t = setTimeout(() => setIsCompleted(true), 1500);
      return () => clearTimeout(t);
    }
  }, [activeTask, currentStep, wifiState, btFlowState, screenshotState, locationState, isCompleted]);

  // ===== TRANSFER PROGRESS SIMULATION =====
  function startTransferProgress() {
    clearTransferTimer();
    setTransferState({ progress: 0 });
    let p = 0;
    transferTimer.current = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) {
        p = 100;
        clearTransferTimer();
        setTransferState({ progress: 100 });
        setTimeout(() => setIsCompleted(true), 1000);
      } else {
        setTransferState({ progress: Math.round(p) });
      }
    }, 600);
  }

  function clearTransferTimer() {
    if (transferTimer.current) {
      clearInterval(transferTimer.current);
      transferTimer.current = null;
    }
  }

  useEffect(() => {
    if (activeTask === 'transfer_data' && currentStep === 1) {
      startTransferProgress();
    }
    return () => clearTransferTimer();
  }, [activeTask, currentStep]);

  // ===== BRIGHTNESS: advance step on slider interaction =====
  const brightnessInteracted = useRef(false);
  function handleBrightnessChange(val) {
    setBrightnessState({ value: val });
    if (activeTask === 'adjust_brightness' && currentStep === 2 && !brightnessInteracted.current) {
      brightnessInteracted.current = true;
      setTimeout(() => {
        setCurrentStep(3);
        setTimeout(() => setIsCompleted(true), 1200);
      }, 1000);
    }
  }

  useEffect(() => {
    brightnessInteracted.current = false;
  }, [activeTask, currentStep]);

  // ===== SCREEN SELECTION =====
  function getCurrentScreen() {
    if (!activeTask) return 'home';
    if (isCompleted) return 'success';
    const screens = SCREEN_MAP[activeTask] || [];
    return screens[currentStep] || 'home';
  }

  // ===== STEPS =====
  function getSteps() {
    if (!activeTask) return null;
    return getGeneralFlowSteps(activeTask, language);
  }

  const steps = getSteps();
  const goalTitle = activeTask ? getFlowGoal(activeTask, language) : '';
  const screenId = getCurrentScreen();
  const successInfo = activeTask ? getSuccessInfo(activeTask, language) : null;

  // ===== SOUND DIAGNOSTIC CONTENT =====
  function renderSoundDiagnosticExtras() {
    if (activeTask !== 'troubleshoot_sound' || isCompleted) return null;

    return (
      <div className="diagnostic-question" role="group" aria-labelledby="diag-question">
        <p id="diag-question">{t(language, 'canHearNow')}</p>
        <div className="diagnostic-actions">
          <button className="btn btn-yes" onClick={handleSoundYes} aria-label={t(language, 'yes')}>
            ✓ {t(language, 'yes')}
          </button>
          <button className="btn btn-no" onClick={handleSoundNo} aria-label={t(language, 'no')}>
            ✗ {t(language, 'no')}
          </button>
        </div>
        {currentStep === 3 && (
          <div style={{ marginTop: '12px', fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
            If No: {t(language, 'allChecked')}
          </div>
        )}
      </div>
    );
  }

  // ===== GENERAL NEXT BUTTON LOGIC =====
  // For flows where the user just reads instructions and taps Next
  function needsManualNext() {
    return ['share_location', 'adjust_brightness', 'take_screenshot', 'transfer_data'].includes(activeTask);
  }

  function renderGuidanceExtras() {
    if (!activeTask || isCompleted) return null;

    // Sound diagnostic
    if (activeTask === 'troubleshoot_sound') {
      return renderSoundDiagnosticExtras();
    }

    // For general flows where phone auto-advances, show a Next button on certain steps
    if (activeTask === 'adjust_brightness' && currentStep === 1) {
      return (
        <button
          className="btn btn-primary"
          style={{ marginTop: '12px' }}
          onClick={() => setCurrentStep(2)}
          aria-label="Brightness looks good, next step"
        >
          Looks Good → Next
        </button>
      );
    }

    return null;
  }

  // ===== RENDER =====
  return (
    <div className={`app-wrapper`}>
      <Header
        language={language}
        onLanguageChange={(lang) => { setLanguage(lang); if (activeTask) launchTask(activeTask); }}
        mode={mode}
        onModeChange={setMode}
        highContrast={highContrast}
        onHighContrastToggle={() => setHighContrast((v) => !v)}
        largeText={largeText}
        onLargeTextToggle={() => setLargeText((v) => !v)}
        onPrivacyOpen={() => setPrivacyOpen(true)}
      />

      <main className="main-content" id="main-content">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <VoicePanel
            language={language}
            isListening={isListening}
            onListeningChange={setIsListening}
            onRequest={handleRequest}
          />
          <TaskSelector
            language={language}
            activeTask={activeTask}
            onSelectTask={launchTask}
          />
          
        </div>

        {/* CENTER — PHONE SIMULATOR */}
        <PhoneSimulator
          screenId={screenId}
          flowStep={currentStep}
          selectedPhoto={selectedPhoto}
          onSelectPhoto={handleSelectPhoto}
          selectedContact={selectedContact}
          onSelectContact={handleSelectContact}
          onForward={handleForward}
          onSend={handleSend}
          soundState={soundState}
          setSoundState={setSoundState}
          wifiState={wifiState}
          setWifiState={setWifiState}
          brightnessState={brightnessState}
          setBrightnessState={handleBrightnessChange}
          screenshotState={screenshotState}
          setScreenshotState={setScreenshotState}
          locationState={locationState}
          setLocationState={setLocationState}
          transferState={transferState}
          setTransferState={setTransferState}
          btFlowState={btFlowState}
          setBtFlowState={setBtFlowState}
          isListening={isListening}
          onFabClick={() => {
            if (isListening) {
              setIsListening(false);
            } else {
              setIsListening(true);
            }
          }}
          language={language}
          successInfo={successInfo}
        />

        {/* RIGHT PANEL — GUIDANCE */}
        <div className="right-panel">
          {!activeTask && !recoveryIntent && (
            <div className="card">
              <div style={{ textAlign: 'center', padding: '24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '48px' }}>🧭</span>
                <div style={{ fontSize: 'var(--font-lg)', fontWeight: '700', color: 'var(--text-primary)' }}>
                  {t(language, 'welcome')}
                </div>
                <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
                  {t(language, 'welcomeSubtitle')}
                </div>
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', background: 'var(--bg-panel)', borderRadius: '12px', padding: '12px 16px', textAlign: 'left', width: '100%' }}>
                  <strong>Try saying:</strong><br />
                  &ldquo;Send a photo to my friend&rdquo;<br />
                  &ldquo;Sound nahi aa raha&rdquo;<br />
                  &ldquo;Wi-Fi connect cheyyali&rdquo;<br />
                  &ldquo;Ee photo forward cheyali&rdquo;
                </div>
              </div>
            </div>
          )}

          {recoveryIntent && !activeTask && (
            <RecoveryPanel
              language={language}
              intent={recoveryIntent}
              rawText={lastRawText}
              onRetry={() => setRecoveryIntent(null)}
              onHome={handleHome}
              onTypeInstead={() => setRecoveryIntent(null)}
              onSwitchLanguage={() => { setRecoveryIntent(null); }}
              onSelectTask={(id) => { setRecoveryIntent(null); launchTask(id); }}
            />
          )}

          {activeTask && steps && (
            <StepGuide
              taskId={activeTask}
              goalTitle={goalTitle}
              steps={steps}
              currentStep={currentStep}
              isCompleted={isCompleted}
              mode={mode}
              language={language}
              onBack={handleBack}
              onRestart={handleRestart}
              onHome={handleHome}
              onAdvance={handleAdvance}
              extraContent={renderGuidanceExtras()}
            />
          )}
        </div>
      </main>

      {privacyOpen && (
        <PrivacyPanel language={language} onClose={() => setPrivacyOpen(false)} />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">{toast}</div>
      )}
    </div>
  );
}
