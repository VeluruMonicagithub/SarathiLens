// SarathiLens Safety Boundary Utility

export const SENSITIVE_TASK_KEYWORDS = [
  'bank', 'banking', 'payment', 'pay', 'money', 'transfer money', 'send money',
  'otp', 'one time password', 'pin', 'password', 'atm', 'upi', 'neft', 'imps',
  'credit card', 'debit card', 'account number', 'cvv', 'paytm', 'gpay',
  'google pay', 'phonepe', 'netbanking', 'internet banking', 'loan',
];

export function isSensitiveRequest(text) {
  if (!text) return false;
  const normalized = text.toLowerCase();
  return SENSITIVE_TASK_KEYWORDS.some((kw) => normalized.includes(kw));
}

export function isSimulatedDisclaimer(taskId) {
  // All tasks in SarathiLens are simulated — this returns context-specific disclaimers
  const disclaimers = {
    forward_photo: 'No real photo was accessed or sent.',
    share_location: 'No real GPS location was accessed or shared.',
    connect_wifi: 'No real Wi-Fi network was accessed or changed.',
    connect_bluetooth: 'No real Bluetooth device was connected.',
    adjust_brightness: 'No real screen brightness was changed.',
    take_screenshot: 'No real screenshot was captured.',
    transfer_data: 'No real data or files were accessed or transferred.',
    troubleshoot_sound: 'No real phone settings were changed.',
  };
  return disclaimers[taskId] || 'This action was simulated. No real changes were made.';
}
