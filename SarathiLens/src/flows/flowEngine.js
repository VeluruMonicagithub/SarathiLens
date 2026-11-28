// SarathiLens Flow Engine
// Manages task steps, state and navigation

export function createFlowState(flowId, steps) {
  return {
    flowId,
    steps,
    currentStep: 0,
    completed: false,
    history: [],
  };
}

export function advanceStep(flowState) {
  const nextStep = flowState.currentStep + 1;
  if (nextStep >= flowState.steps.length) {
    return { ...flowState, completed: true, currentStep: flowState.steps.length - 1 };
  }
  return {
    ...flowState,
    currentStep: nextStep,
    history: [...flowState.history, flowState.currentStep],
  };
}

export function goBack(flowState) {
  if (flowState.history.length === 0) return flowState;
  const history = [...flowState.history];
  const prevStep = history.pop();
  return { ...flowState, currentStep: prevStep, history, completed: false };
}

export function restartFlow(flowState) {
  return {
    ...flowState,
    currentStep: 0,
    completed: false,
    history: [],
  };
}

export function getCurrentStep(flowState) {
  return flowState.steps[flowState.currentStep] || null;
}

export function getProgress(flowState) {
  return {
    current: flowState.currentStep + 1,
    total: flowState.steps.length,
    percent: Math.round(((flowState.currentStep + 1) / flowState.steps.length) * 100),
  };
}
