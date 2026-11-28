// SarathiLens — StepGuide.jsx
// Guidance panel: shows goal, instruction, progress, back/restart/help controls

import { useEffect, useRef } from 'react';
import { ChevronLeft, RotateCcw, HelpCircle, Home, CheckCircle } from 'lucide-react';
import { t } from '../utils/translations';
import { speak, stopSpeaking } from '../utils/speech';
import { isSimulatedDisclaimer } from '../utils/safety';

export default function StepGuide({
  taskId,
  goalTitle,
  steps,
  currentStep,
  isCompleted,
  mode,
  language,
  onBack,
  onRestart,
  onHome,
  onAdvance,
  extraContent,
}) {
  const spokenStep = useRef(-1);
  const hesitationTimer = useRef(null);

  const totalSteps = steps?.length || 0;
  const step = steps?.[currentStep];
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;

  // Speak instruction logic
  useEffect(() => {
    if (!step || isCompleted) return;
    if (spokenStep.current === currentStep) return;
    spokenStep.current = currentStep;

    stopSpeaking();
    clearHesitationTimer();

    if (mode === 'first_time') {
      // Speak immediately
      speak(step.instruction, language);
    } else {
      // Experienced: wait 6 seconds then speak if no interaction
      hesitationTimer.current = setTimeout(() => {
        speak(step.instruction, language);
      }, 6000);
    }

    return () => clearHesitationTimer();
  }, [currentStep, step, isCompleted, mode, language]);

  // Reset spoken tracker on task change
  useEffect(() => {
    spokenStep.current = -1;
    return () => {
      stopSpeaking();
      clearHesitationTimer();
    };
  }, [taskId]);

  function clearHesitationTimer() {
    if (hesitationTimer.current) {
      clearTimeout(hesitationTimer.current);
      hesitationTimer.current = null;
    }
  }

  function handleHelp() {
    clearHesitationTimer();
    if (step) {
      stopSpeaking();
      speak(step.instruction, language);
    }
  }

  if (isCompleted) {
    const disclaimer = isSimulatedDisclaimer(taskId);
    return (
      <div className="completion-card step-enter" role="status" aria-live="polite">
        <div className="completion-icon">🎉</div>
        <div className="completion-title">{t(language, 'success')}</div>
        <div className="completion-subtitle">{goalTitle}</div>
        <div className="simulated-note">{disclaimer}</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-secondary btn-sm" onClick={onRestart} aria-label="Start this task over">
            <RotateCcw size={14} /> {t(language, 'restart')}
          </button>
          <button className="btn btn-primary btn-sm" onClick={onHome} aria-label="Return to home">
            <Home size={14} /> {t(language, 'home')}
          </button>
        </div>
      </div>
    );
  }

  if (!step) return null;

  return (
    <div className="step-enter" role="region" aria-label="Guidance Panel">
      {/* Goal Banner */}
      <div className="goal-banner">
        <div className="goal-label">{t(language, 'goalLabel')}</div>
        <div className="goal-title">{goalTitle}</div>
        <div className="progress-bar-wrap" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-label">
          {t(language, 'progress', { current: currentStep + 1, total: totalSteps })}
        </div>
      </div>

      {/* Step dots */}
      <div className="step-dots" aria-hidden="true">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`step-dot ${i === currentStep ? 'active' : i < currentStep ? 'done' : ''}`}
          />
        ))}
      </div>

      {/* Instruction Card */}
      <div className="instruction-card step-enter" key={currentStep}>
        <div className="instruction-text" aria-live="polite">{step.instruction}</div>
        {step.hint && <div className="hint-text">{step.hint}</div>}
        {mode === 'experienced' && (
          <div className="timer-hint" aria-live="polite">
            ⏱ Voice guidance will start in 6 seconds if you need it
          </div>
        )}
      </div>

      {/* Extra content (diagnostic questions, etc.) */}
      {extraContent}

      {/* Controls */}
      <div className="guidance-actions">
        <button className="btn btn-ghost btn-sm" onClick={onBack} aria-label={t(language, 'back')} disabled={currentStep === 0}>
          <ChevronLeft size={16} /> {t(language, 'back')}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={handleHelp} aria-label={t(language, 'help')}>
          <HelpCircle size={16} /> {t(language, 'help')}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={onRestart} aria-label={t(language, 'restart')}>
          <RotateCcw size={14} /> {t(language, 'restart')}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={onHome} aria-label={t(language, 'home')}>
          <Home size={14} /> {t(language, 'home')}
        </button>
      </div>
    </div>
  );
}
