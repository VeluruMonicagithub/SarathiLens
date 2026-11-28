# SarathiLens 🧭

### A Voice-First Smartphone Guidance Companion

> **"Your phone. Your language. Your independence."**

---

## 📋 Description

**SarathiLens** is a voice-first smartphone guidance companion designed for older adults, first-time smartphone users, and anyone who struggles with everyday smartphone tasks.

The app guides users through common smartphone tasks — forwarding a photo, connecting to Wi-Fi, adjusting brightness — using spoken instructions, visual highlights, and interactive step-by-step walkthroughs in their preferred language.

---

## ❓ Problem

Millions of people own smartphones but feel lost when trying to perform everyday tasks. The challenge isn't a lack of education — it's the gap between *owning* a smartphone and *confidently using* its features.

Common scenarios:
- An elderly parent repeatedly asks family members how to forward a photo on WhatsApp.
- A first-time smartphone user can't figure out why there is no sound.
- A person is confused by unfamiliar menus or technical English terminology.

---

## ✅ Solution

SarathiLens provides:

- 🎤 **Voice-first guidance** — speak your request naturally in your language
- 👁️ **Visual highlights** — pulsing outlines show exactly what to tap
- 🌐 **Multilingual support** — English, Telugu, Hindi, Tamil, Kannada
- 📱 **Interactive step-by-step flows** — users perform each action themselves
- 🧠 **Adaptive assistance** — First-Time and Experienced modes
- 🛡️ **Safety boundaries** — won't guide payment, OTP, or password entry
- ♿ **Accessibility first** — large text, high contrast, keyboard navigation

---

## ✨ Features

### Core
- ✅ Simulated Android smartphone in the browser
- ✅ 8 fully interactive guided task flows
- ✅ Voice input (Web Speech API) with text fallback
- ✅ Speech output (SpeechSynthesis API)
- ✅ Rules-based intent recognition (no AI API required)
- ✅ 5-language instruction system

### Task Flows
| Task | Status |
|------|--------|
| 📷 Forward a Photo (WhatsApp-style) | ✅ Full interactive flow |
| 🔊 Troubleshoot Sound (4-step diagnostic) | ✅ Full interactive flow |
| 📶 Connect to Wi-Fi | ✅ Full interactive flow |
| 📍 Share Location | ✅ Full interactive flow |
| ☀️ Adjust Brightness | ✅ Full interactive flow |
| 📸 Take a Screenshot | ✅ Full interactive flow |
| 📱 Transfer Data to New Phone | ✅ Full interactive flow |
| 🔵 Connect Bluetooth | ✅ Full interactive flow |

### Recovery & Safety
- ✅ Unknown task recovery with friendly guidance
- ✅ Ambiguous request clarification
- ✅ Sensitive task safety boundary (banking, OTP, passwords)
- ✅ Multilingual error messages
- ✅ Text input fallback when voice unavailable

### Adaptive Assistance
- ✅ **First-Time Mode**: Speaks instructions immediately, prominent highlights
- ✅ **Experienced Mode**: Shows guidance, waits 6 seconds, then speaks

### Accessibility
- ✅ High Contrast toggle
- ✅ Large Text toggle
- ✅ Keyboard navigation
- ✅ ARIA labels and roles
- ✅ Minimum 48px touch targets
- ✅ Visible focus outlines
- ✅ Reduced motion support

---

## 🎯 Demo Scenarios

### Scenario 1: Photo Forwarding
> Say: "Ee photo pampali" or "Send a photo to my friend"

The app recognizes `forward_photo`, opens a simulated WhatsApp gallery, lets you tap a photo, tap the forward arrow, choose a contact, review and confirm — then shows a success screen.

### Scenario 2: Sound Troubleshooting
> Say: "Sound nahi aa raha" or "Phone sound not working"

The app walks through: volume settings → sound mode → Do Not Disturb → Bluetooth devices. At each step, ask "Can you hear the sound now?" — Yes stops the diagnostic, No continues.

### Scenario 3: Adaptive Assistance
Switch between First-Time and Experienced modes in the header. First-Time speaks immediately; Experienced waits 6 seconds before providing audio guidance.

### Scenario 4: Multilingual Recognition
Type "Wi-Fi connect cheyyali" (Telugu) or "Bluetooth on karo" (Hindi) — the rules-based intent engine recognizes the request correctly.

### Scenario 5: Safety Boundary
> Say: "Help me pay using OTP"

The app immediately shows a safety alert and refuses to guide through any payment or credential entry.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| **React** | UI framework |
| **Vite** | Build tool and dev server |
| **JavaScript (ES2024)** | Application logic |
| **CSS (Vanilla)** | Design system |
| **Lucide React** | Icons |
| **Web Speech API** | Voice recognition (browser-native) |
| **SpeechSynthesis API** | Voice output (browser-native) |
| **Rules-based matching** | Intent recognition (no AI API) |
| **Docker** | Containerization |
| **Docker Compose** | Service orchestration |

---

## 🚀 Installation & Running

### Option 1: Docker (Recommended for judges)

```bash
git clone https://github.com/YOUR_USERNAME/SarathiLens.git
cd SarathiLens/vite-project
docker compose up --build
```

Then open: **http://localhost:5173**

### Option 2: Local Development (npm)

```bash
git clone https://github.com/YOUR_USERNAME/SarathiLens.git
cd SarathiLens/vite-project
npm install
npm run dev
```

Then open: **http://localhost:5173**

### No API keys required

This application runs entirely without any external API keys or paid services. All task flows, intent recognition, and translations are built-in.

---

## 🐳 Docker

The application uses a standard Vite + React setup in Docker.

```bash
# Build and start
docker compose up --build

# Stop
docker compose down

# View logs
docker compose logs -f sarathilens
```

The Vite dev server binds to `0.0.0.0:5173`, making it accessible at `http://localhost:5173`.

---

## ⚠️ Limitations

This is a **hackathon prototype**:

- 📵 **Android screens are simulated** — the app does not access, read, or control any real Android device
- 🔇 **Speech recognition support varies** — works best in Chrome on desktop. Some browsers don't support the Web Speech API
- 🌐 **Internet required for speech** — browser speech recognition services use the cloud. The app falls back to text input when unavailable
- 🤖 **No AI model** — request recognition is rules-based keyword matching, not a large language model
- 🌍 **Prototype translations** — translations are demonstration-quality, not professionally verified
- 📱 **No real messages sent** — all WhatsApp, SMS, and app interactions are entirely simulated
- 🛰️ **No real GPS** — location sharing is simulated; no actual location is accessed
- ⚙️ **No real settings changed** — all settings screens are simulated

---

## 🛡️ Privacy & Safety

SarathiLens takes privacy seriously:

- **No real data accessed**: The app never reads contacts, photos, messages, or settings from any device
- **No real network calls**: No requests are sent to external services except browser-native speech APIs
- **Safety boundary**: Requests involving banking, OTP, passwords, or payments trigger an immediate safety alert and guidance stops
- **Transparent simulation**: All screens are clearly labeled as simulated

---

## 📁 Project Structure

```
vite-project/
├── src/
│   ├── components/
│   │   ├── PhoneSimulator.jsx    # Simulated Android phone + all app screens
│   │   ├── StepGuide.jsx         # Guidance panel with progress, instructions
│   │   ├── VoicePanel.jsx        # Mic button, transcript, text input
│   │   ├── Header.jsx            # Brand, language, mode, accessibility
│   │   ├── TaskSelector.jsx      # Quick-launch task grid
│   │   ├── RecoveryPanel.jsx     # Unknown/ambiguous/sensitive recovery
│   │   ├── PrivacyPanel.jsx      # Privacy information modal
│   │   └── TestAssistant.jsx     # Judge test panel for scenarios
│   ├── flows/
│   │   └── flowEngine.js         # Generic step state manager
│   ├── utils/
│   │   ├── translations.js       # 5-language dictionary + t() helper
│   │   ├── intentDetection.js    # Rules-based request recognition
│   │   ├── speech.js             # Web Speech API + SpeechSynthesis
│   │   └── safety.js             # Sensitive task detection
│   ├── App.jsx                   # Main orchestrator + all flow logic
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Complete design system
├── public/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
├── .env.example
├── package.json
├── vite.config.js
└── index.html
```

---

## 📸 Screenshots

*Screenshots can be added after recording the demo video.*

---

## 🎬 Demo Video

*A 3-minute YouTube demo video will be linked here.*

---

## 📊 Pitch Deck

*The pitch deck PDF will be linked here.*

---

## 🏆 Hackathon Submission

This project is submitted to the **Wispr x Scaler Hackathon Round 2**.

**Submission checklist:**
- [x] Public GitHub repository
- [x] Working Docker setup (`docker compose up --build`)
- [x] Application accessible at `http://localhost:5173`
- [x] No secret API keys required
- [ ] YouTube demo video (≤3 minutes)
- [ ] Pitch deck PDF

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

*Built with ❤️ for accessibility and digital inclusion.*
