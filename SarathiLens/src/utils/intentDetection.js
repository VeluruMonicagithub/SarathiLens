// SarathiLens Intent Detection — Rules-based, no AI API required
// Recognizes supported task intents from free-form text input

const INTENT_PATTERNS = {
  forward_photo: {
    keywords: [
      // English
      'send photo', 'forward photo', 'share photo', 'send image', 'forward image',
      'send this photo', 'send a photo', 'share image', 'photo bhejo', 'photo pampali',
      // Telugu
      'photo pampali', 'photo forward', 'ee photo', 'photo pampu', 'photo send',
      'photo share cheyyali', 'photo forward cheyali', 'photo forward cheyyli',
      // Hindi
      'photo bhejna', 'photo bhejo', 'photo forward karo', 'photo share karo',
      'mujhe photo bhejna', 'photo send karna', 'photo bhejni hai',
      // Tamil
      'photo anuppu', 'photo pampanum', 'photo forward',
      // Kannada
      'photo kalishu', 'photo forward madi', 'photo share madi',
      // Generic
      'forward', 'send pic', 'share pic',
    ],
    minScore: 1,
  },
  troubleshoot_sound: {
    keywords: [
      // English
      'sound not working', 'sound issue', 'no sound', 'volume low', 'phone sound',
      'audio problem', 'cant hear', "can't hear", 'sound problem', 'fix sound',
      'sound off', 'sound nahi', 'volume problem', 'speaker not working',
      // Telugu
      'sound ravatledu', 'sound ravadledu', 'sound vasthunledhu', 'sound problem',
      'phone sound', 'volume takkuva',
      // Hindi
      'sound nahi aa raha', 'awaaz nahi', 'sound nahi', 'volume kam hai',
      'awaaz nahi ata', 'phone mein sound nahi',
      // Tamil
      'sound varala', 'olic varal', 'padam varala',
      // Kannada
      'sound baralla', 'sound illa', 'dhwani illa',
      // Generic
      'sound', 'audio', 'volume', 'speaker',
    ],
    minScore: 1,
  },
  connect_wifi: {
    keywords: [
      'wifi', 'wi-fi', 'wi fi', 'connect wifi', 'internet', 'wireless',
      // Telugu
      'wifi connect cheyyali', 'wifi connect cheyali', 'internet connect',
      // Hindi
      'wifi connect karna', 'wifi lagao', 'internet lagao',
      // Tamil
      'wifi connect pannu', 'internet connect',
      // Kannada
      'wifi connect madi', 'internet jodo',
    ],
    minScore: 1,
  },
  share_location: {
    keywords: [
      'share location', 'send location', 'location share', 'my location',
      // Telugu
      'location share cheyyali', 'naa location', 'location pampu',
      // Hindi
      'location bhejna', 'location share karo', 'meri location',
      // Tamil
      'location share pannu', 'location anuppu',
      // Kannada
      'location share madi', 'location kalishu',
    ],
    minScore: 1,
  },
  adjust_brightness: {
    keywords: [
      'brightness', 'screen bright', 'increase brightness', 'screen dim',
      'make brighter', 'screen too dark', 'screen light',
      // Telugu
      'brightness increase cheyyali', 'screen brightness',
      // Hindi
      'brightness badhao', 'screen roshan karo',
      // Tamil
      'brightness koodu', 'screen veligu',
      // Kannada
      'brightness jaasti madi', 'screen beligu',
    ],
    minScore: 1,
  },
  transfer_data: {
    keywords: [
      'transfer data', 'move data', 'new phone', 'copy data', 'backup',
      'phone transfer', 'switch phone', 'data transfer',
      // Telugu
      'new phone ki data transfer', 'data transfer cheyyali',
      // Hindi
      'data transfer karna', 'naye phone mein data', 'data move karna',
      // Tamil
      'data transfer pannu', 'phone maarru',
      // Kannada
      'data transfer madi', 'hottu phone data',
    ],
    minScore: 1,
  },
  take_screenshot: {
    keywords: [
      'screenshot', 'screen shot', 'capture screen', 'take screenshot',
      // Telugu
      'screenshot teeyali', 'screenshot teyali', 'screen capture',
      // Hindi
      'screenshot lo', 'screenshot lena', 'screen capture karo',
      // Tamil
      'screenshot edu', 'screen pidi',
      // Kannada
      'screenshot tege', 'screenshot tegeyiri',
    ],
    minScore: 1,
  },
  connect_bluetooth: {
    keywords: [
      'bluetooth', 'blue tooth', 'pair device', 'connect bluetooth',
      // Telugu
      'bluetooth connect cheyyali', 'bluetooth on cheyyali',
      // Hindi
      'bluetooth lagao', 'bluetooth connect karo', 'bluetooth on karo',
      // Tamil
      'bluetooth on pannu', 'bluetooth connect pannu',
      // Kannada
      'bluetooth haaki', 'bluetooth connect madi',
    ],
    minScore: 1,
  },
};

// Sensitive task patterns — trigger safety boundary
const SENSITIVE_PATTERNS = [
  'bank', 'payment', 'money transfer', 'paytm', 'gpay', 'google pay',
  'otp', 'one time password', 'pin', 'password', 'atm', 'upi', 'neft',
  'credit card', 'debit card', 'account number', 'cvv', 'transfer money',
  'send money', 'pay',
];

// Ambiguous patterns
const AMBIGUOUS_PATTERNS = {
  photo_ambiguous: ['photo', 'pic', 'image', 'gallery'],
};

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreIntent(normalized, keywords) {
  let score = 0;
  for (const keyword of keywords) {
    if (normalized.includes(normalize(keyword))) {
      score += keyword.split(' ').length; // longer matches score higher
    }
  }
  return score;
}

export function detectIntent(rawText) {
  if (!rawText || rawText.trim().length === 0) {
    return { intent: 'empty', confidence: 0, raw: rawText };
  }

  const normalized = normalize(rawText);

  // Check sensitive first
  for (const pattern of SENSITIVE_PATTERNS) {
    if (normalized.includes(pattern)) {
      return { intent: 'sensitive', confidence: 1, raw: rawText, matched: pattern };
    }
  }

  // Score all intents
  const scores = {};
  for (const [intent, config] of Object.entries(INTENT_PATTERNS)) {
    scores[intent] = scoreIntent(normalized, config.keywords);
  }

  // Find best score
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  const [bestIntent, bestScore] = best;

  if (bestScore >= INTENT_PATTERNS[bestIntent]?.minScore) {
    // Check for ambiguity — photo mention with no clear forwarding context
    if (bestIntent === 'forward_photo' && bestScore <= 1) {
      const hasForwardContext = ['send', 'forward', 'share', 'bhejna', 'pampali', 'pampu', 'anuppu', 'kalishu'].some(
        (w) => normalized.includes(w)
      );
      if (!hasForwardContext) {
        return { intent: 'ambiguous_photo', confidence: 0.5, raw: rawText };
      }
    }
    return { intent: bestIntent, confidence: Math.min(bestScore / 5, 1), raw: rawText };
  }

  // Check loose ambiguity
  for (const [, words] of Object.entries(AMBIGUOUS_PATTERNS)) {
    for (const word of words) {
      if (normalized.includes(word)) {
        return { intent: 'ambiguous_photo', confidence: 0.3, raw: rawText };
      }
    }
  }

  return { intent: 'unknown', confidence: 0, raw: rawText };
}

export const SUPPORTED_TASKS = [
  { id: 'forward_photo', label: 'Forward a Photo', icon: '📷', emoji: '📷' },
  { id: 'troubleshoot_sound', label: 'Fix Phone Sound', icon: '🔊', emoji: '🔊' },
  { id: 'connect_wifi', label: 'Connect to Wi-Fi', icon: '📶', emoji: '📶' },
  { id: 'share_location', label: 'Share Location', icon: '📍', emoji: '📍' },
  { id: 'adjust_brightness', label: 'Adjust Brightness', icon: '☀️', emoji: '☀️' },
  { id: 'transfer_data', label: 'Transfer Data', icon: '📱', emoji: '📱' },
  { id: 'take_screenshot', label: 'Take Screenshot', icon: '📸', emoji: '📸' },
  { id: 'connect_bluetooth', label: 'Connect Bluetooth', icon: '🔵', emoji: '🔵' },
];
