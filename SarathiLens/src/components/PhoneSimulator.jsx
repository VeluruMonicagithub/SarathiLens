// SarathiLens — PhoneSimulator.jsx
// Renders the simulated Android smartphone with all app screens

import { useState, useEffect } from 'react';
import { ChevronLeft, Send, Wifi, WifiOff, Bluetooth, Sun, Camera, Share2, ArrowRight } from 'lucide-react';

// --- Simulated Data ---
const SIMULATED_PHOTOS = [
  { id: 1, emoji: '🌅', bg: 'linear-gradient(135deg,#f093fb,#f5576c)', label: 'Sunset' },
  { id: 2, emoji: '🌿', bg: 'linear-gradient(135deg,#43e97b,#38f9d7)', label: 'Garden' },
  { id: 3, emoji: '👨‍👩‍👧', bg: 'linear-gradient(135deg,#4facfe,#00f2fe)', label: 'Family' },
  { id: 4, emoji: '🎂', bg: 'linear-gradient(135deg,#f6d365,#fda085)', label: 'Birthday' },
  { id: 5, emoji: '🕌', bg: 'linear-gradient(135deg,#a18cd1,#fbc2eb)', label: 'Temple' },
  { id: 6, emoji: '🚗', bg: 'linear-gradient(135deg,#84fab0,#8fd3f4)', label: 'Trip' },
  { id: 7, emoji: '🌸', bg: 'linear-gradient(135deg,#ffecd2,#fcb69f)', label: 'Flowers' },
  { id: 8, emoji: '🍲', bg: 'linear-gradient(135deg,#ff9a9e,#fecfef)', label: 'Food' },
  { id: 9, emoji: '🌙', bg: 'linear-gradient(135deg,#2c3e50,#4ca1af)', label: 'Night' },
];

const SIMULATED_CONTACTS = [
  { id: 1, name: 'Priya', number: '+91 98765 43210', emoji: '👩', color: '#e74c3c' },
  { id: 2, name: 'Rajan', number: '+91 87654 32109', emoji: '👨', color: '#3498db' },
  { id: 3, name: 'Meena Aunty', number: '+91 76543 21098', emoji: '👵', color: '#27ae60' },
  { id: 4, name: 'Suresh', number: '+91 65432 10987', emoji: '🧔', color: '#8e44ad' },
  { id: 5, name: 'Kavitha', number: '+91 54321 09876', emoji: '👩‍💼', color: '#f39c12' },
];

const WIFI_NETWORKS = [
  { id: 1, name: 'HomeWiFi_5G', strength: '▌▌▌▌', secured: true },
  { id: 2, name: 'BSNL_Broadband', strength: '▌▌▌', secured: true },
  { id: 3, name: 'JioFiber_Home', strength: '▌▌', secured: true },
  { id: 4, name: 'Airtel_Xstream', strength: '▌', secured: false },
];

const BT_DEVICES = [
  { id: 1, name: 'JBL Speaker', icon: '🔊', status: 'connected' },
  { id: 2, name: 'Samsung Earbuds', icon: '🎧', status: 'paired' },
  { id: 3, name: 'Car Stereo', icon: '🚗', status: 'paired' },
];

const APP_ICONS = [
  { name: 'WhatsApp', emoji: '💬', className: 'app-whatsapp' },
  { name: 'Camera', emoji: '📷', className: 'app-camera' },
  { name: 'Gallery', emoji: '🖼️', className: 'app-gallery' },
  { name: 'Settings', emoji: '⚙️', className: 'app-settings' },
  { name: 'Phone', emoji: '📞', className: 'app-phone' },
  { name: 'Maps', emoji: '🗺️', className: 'app-maps' },
  { name: 'Chrome', emoji: '🌐', className: 'app-chrome' },
  { name: 'Messages', emoji: '✉️', className: 'app-messages' },
  { name: 'Contacts', emoji: '👥', className: 'app-contacts' },
  { name: 'Files', emoji: '📁', className: 'app-files' },
  { name: 'YouTube', emoji: '▶️', className: 'app-youtube' },
  { name: 'Clock', emoji: '⏰', className: 'app-clock' },
];

function getNow() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hh = (h % 12 || 12).toString();
  return { time: `${hh}:${m}`, ampm, date: now.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' }) };
}

// ===== HOME SCREEN =====
function HomeScreen() {
  const [clock, setClock] = useState(getNow());

  useEffect(() => {
    const timer = setInterval(() => setClock(getNow()), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-screen">
      <div className="home-time">
        <div className="time">{clock.time} <span style={{ fontSize: '20px' }}>{clock.ampm}</span></div>
        <div className="date">{clock.date}</div>
      </div>
      <div className="app-grid" style={{ marginTop: '20px' }}>
        {APP_ICONS.map((app) => (
          <div key={app.name} className="app-icon">
            <div className={`app-icon-img ${app.className}`}>{app.emoji}</div>
            <span className="app-icon-label">{app.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== PHOTO GALLERY SCREEN =====
function PhotoGalleryScreen({ selectedPhoto, onSelectPhoto, currentStep }) {
  return (
    <div className="app-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">📷 Gallery</div>
        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>All Photos</span>
      </div>
      <div className="photo-grid">
        {SIMULATED_PHOTOS.map((photo) => (
          <div
            key={photo.id}
            className={`photo-thumb ${selectedPhoto?.id === photo.id ? 'selected' : ''} ${currentStep === 0 ? 'highlight-pulse' : ''}`}
            onClick={() => onSelectPhoto(photo)}
            role="button"
            aria-label={`Select photo: ${photo.label}`}
            style={{ background: photo.bg, cursor: 'pointer' }}
          >
            <div
              className="photo-placeholder"
              style={{ background: photo.bg, fontSize: '32px', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {photo.emoji}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== PHOTO VIEW SCREEN (with forward button) =====
function PhotoViewScreen({ photo, onForward, currentStep }) {
  return (
    <div className="app-screen" style={{ position: 'relative' }}>
      <div className="app-top-bar">
        <div className="app-top-bar-title">📷 Photo</div>
      </div>
      <div style={{ flex: 1, background: photo?.bg || '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '80px', position: 'relative' }}>
        {photo?.emoji}
      </div>
      <button
        className={`forward-btn-sim ${currentStep === 1 ? 'highlight-pulse' : ''}`}
        onClick={onForward}
        aria-label="Forward this photo"
        title="Forward photo"
      >
        <ArrowRight size={20} />
      </button>
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: '12px', background: 'rgba(0,0,0,0.5)' }}>
        {['✏️', '🗑️', '📤', '⭐'].map((icon, i) => (
          <button key={i} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', padding: '8px' }}>{icon}</button>
        ))}
      </div>
    </div>
  );
}

// ===== CONTACT SELECTION SCREEN =====
function ContactSelectScreen({ selectedContact, onSelectContact, currentStep }) {
  return (
    <div className="app-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">💬 Choose Contact</div>
      </div>
      <div className="contact-list">
        {SIMULATED_CONTACTS.map((contact) => (
          <div
            key={contact.id}
            className={`contact-item ${selectedContact?.id === contact.id ? 'selected' : ''} ${currentStep === 2 ? 'highlight-pulse' : ''}`}
            onClick={() => onSelectContact(contact)}
            role="button"
            aria-label={`Select ${contact.name}`}
          >
            <div className="contact-avatar" style={{ background: contact.color }}>{contact.emoji}</div>
            <div>
              <div className="contact-name">{contact.name}</div>
              <div className="contact-number">{contact.number}</div>
            </div>
            {selectedContact?.id === contact.id && (
              <span style={{ color: 'var(--accent-light)', fontSize: '18px' }}>✓</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== CONFIRMATION SCREEN =====
function ConfirmScreen({ photo, contact, onSend, currentStep }) {
  return (
    <div className="confirm-screen">
      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', marginBottom: '4px' }}>Sending via WhatsApp</div>
      <div className="confirm-preview">
        <div className="confirm-preview-photo" style={{ background: photo?.bg }}>{photo?.emoji}</div>
        <div>
          <div className="confirm-to">To:</div>
          <div className="confirm-name">{contact?.name || '—'}</div>
          <div className="contact-number">{contact?.number || ''}</div>
        </div>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '12px', fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
        📎 1 photo attached
      </div>
      <button
        className={`send-btn-sim ${currentStep === 3 ? 'highlight-pulse' : ''}`}
        onClick={onSend}
        aria-label="Send photo"
      >
        <Send size={16} /> Send Photo
      </button>
    </div>
  );
}

// ===== SUCCESS SCREEN =====
function SuccessScreen({ title, subtitle, disclaimer }) {
  return (
    <div className="success-screen">
      <div className="success-icon">✅</div>
      <div className="success-title">{title}</div>
      <div className="success-subtitle">{subtitle}</div>
      <div className="simulated-badge">{disclaimer || 'Simulated — no real action taken'}</div>
    </div>
  );
}

// ===== VOLUME SETTINGS SCREEN =====
function VolumeScreen({ volumes, onVolumeChange, onTestSound }) {
  return (
    <div className="settings-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">🔊 Sound Settings</div>
      </div>
      <div className="volume-container">
        {[
          { key: 'media', label: 'Media Volume', icon: '🎵' },
          { key: 'ringtone', label: 'Ringtone', icon: '📳' },
          { key: 'alarm', label: 'Alarm', icon: '⏰' },
        ].map(({ key, label, icon }) => (
          <div key={key}>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>{icon} {label}</div>
            <div className="volume-row">
              <input
                type="range"
                className="volume-slider"
                min="0"
                max="100"
                value={volumes[key]}
                onChange={(e) => onVolumeChange(key, Number(e.target.value))}
                aria-label={`${label} volume: ${volumes[key]}%`}
                style={{ background: `linear-gradient(90deg, var(--accent-light) ${volumes[key]}%, rgba(255,255,255,0.2) ${volumes[key]}%)` }}
              />
              <span className="volume-label">{volumes[key]}%</span>
            </div>
          </div>
        ))}
        <button
          onClick={onTestSound}
          style={{ marginTop: '8px', background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '10px', padding: '10px 16px', cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.15s' }}
        >
          🔉 Test Sound
        </button>
      </div>
    </div>
  );
}

// ===== SOUND MODE SCREEN =====
function SoundModeScreen({ soundMode, onSoundModeChange }) {
  return (
    <div className="settings-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">📳 Sound Mode</div>
      </div>
      <div className="settings-section-label" style={{ padding: '10px 14px 6px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        Select Mode
      </div>
      <div className="sound-modes">
        {[
          { key: 'ring', label: 'Ring', icon: '🔔' },
          { key: 'vibrate', label: 'Vibrate', icon: '📳' },
          { key: 'silent', label: 'Silent', icon: '🔕' },
        ].map(({ key, label, icon }) => (
          <button
            key={key}
            className={`sound-mode-btn ${soundMode === key ? 'active' : ''}`}
            onClick={() => onSoundModeChange(key)}
            aria-pressed={soundMode === key}
          >
            <span className="sound-mode-btn-icon">{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== DND SCREEN =====
function DndScreen({ dndEnabled, onToggleDnd }) {
  return (
    <div className="settings-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">🌙 Do Not Disturb</div>
      </div>
      <div className="settings-row" onClick={onToggleDnd} role="button" aria-label={`Do Not Disturb is ${dndEnabled ? 'on' : 'off'}. Tap to toggle.`}>
        <div className="settings-row-icon" style={{ background: dndEnabled ? '#8e44ad' : 'rgba(255,255,255,0.1)' }}>🌙</div>
        <div className="settings-row-label">Do Not Disturb</div>
        <div className="toggle-switch" onClick={(e) => { e.stopPropagation(); onToggleDnd(); }}>
          <div className={`toggle-track ${dndEnabled ? 'on' : ''}`}>
            <div className={`toggle-thumb ${dndEnabled ? 'on' : ''}`} />
          </div>
        </div>
      </div>
      {dndEnabled && (
        <div style={{ padding: '10px 14px', fontSize: '12px', color: '#f4a233', background: 'rgba(244,162,51,0.1)', margin: '0 14px', borderRadius: '10px' }}>
          ⚠️ Do Not Disturb is ON. Turn it off to hear sounds.
        </div>
      )}
    </div>
  );
}

// ===== BLUETOOTH SCREEN =====
function BluetoothScreen({ btEnabled, btDevices, onToggleBt, onToggleDevice }) {
  return (
    <div className="settings-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">🔵 Bluetooth</div>
      </div>
      <div className="settings-row" onClick={onToggleBt} role="button" aria-label={`Bluetooth is ${btEnabled ? 'on' : 'off'}`}>
        <div className="settings-row-icon" style={{ background: btEnabled ? '#3498db' : 'rgba(255,255,255,0.1)' }}>🔵</div>
        <div className="settings-row-label">Bluetooth</div>
        <div className="toggle-switch">
          <div className={`toggle-track ${btEnabled ? 'on' : ''}`}>
            <div className={`toggle-thumb ${btEnabled ? 'on' : ''}`} />
          </div>
        </div>
      </div>
      {btEnabled && (
        <>
          <div className="settings-section-label" style={{ padding: '10px 14px 4px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Connected Devices
          </div>
          <div className="bt-device-list">
            {btDevices.map((device) => (
              <div key={device.id} className="bt-device" onClick={() => onToggleDevice(device.id)} role="button" aria-label={`${device.name}: ${device.status}. Tap to toggle.`}>
                <span className="bt-device-icon">{device.icon}</span>
                <span className="bt-device-name">{device.name}</span>
                <span className={`bt-device-status ${device.status}`}>
                  {device.status === 'connected' ? '● Connected' : 'Paired'}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ===== WIFI SCREEN =====
function WifiScreen({ wifiEnabled, selectedNetwork, onToggleWifi, onSelectNetwork, currentStep }) {
  return (
    <div className="settings-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">📶 Wi-Fi</div>
      </div>
      <div className="settings-row" onClick={onToggleWifi} role="button" aria-label={`Wi-Fi is ${wifiEnabled ? 'on' : 'off'}`}>
        <div className="settings-row-icon" style={{ background: wifiEnabled ? 'var(--accent)' : 'rgba(255,255,255,0.1)' }}>
          {wifiEnabled ? <Wifi size={18} color="white" /> : <WifiOff size={18} color="rgba(255,255,255,0.5)" />}
        </div>
        <div className="settings-row-label">Wi-Fi</div>
        <div className={`toggle-switch ${currentStep === 1 ? 'highlight-pulse' : ''}`}>
          <div className={`toggle-track ${wifiEnabled ? 'on' : ''}`}>
            <div className={`toggle-thumb ${wifiEnabled ? 'on' : ''}`} />
          </div>
        </div>
      </div>
      {wifiEnabled && (
        <>
          <div className="settings-section-label" style={{ padding: '10px 14px 4px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
            Available Networks
          </div>
          <div className="wifi-network-list">
            {WIFI_NETWORKS.map((net) => (
              <div
                key={net.id}
                className={`wifi-network ${selectedNetwork?.id === net.id ? 'selected' : ''} ${currentStep === 2 ? 'highlight-pulse' : ''}`}
                onClick={() => onSelectNetwork(net)}
                role="button"
                aria-label={`Connect to ${net.name}`}
              >
                <span style={{ fontSize: '16px' }}>{net.secured ? '🔒' : '🌐'}</span>
                <span className="wifi-network-name">{net.name}</span>
                <span className="wifi-network-strength">{net.strength}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ===== BRIGHTNESS SCREEN =====
function BrightnessScreen({ brightness, onBrightnessChange, currentStep }) {
  const bgOpacity = brightness / 100;
  return (
    <div className="quick-settings-screen">
      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', marginBottom: '12px' }}>☀️ Quick Settings</div>
      <div className="qs-row" style={{ marginBottom: '10px' }}>
        {[
          { icon: '📶', label: 'Wi-Fi', on: true },
          { icon: '🔵', label: 'Bluetooth', on: false },
          { icon: '🌙', label: 'DND', on: false },
          { icon: '✈️', label: 'Flight', on: false },
        ].map((tile) => (
          <div key={tile.label} className={`qs-tile ${tile.on ? 'on' : ''}`}>
            <span className="qs-tile-icon">{tile.icon}</span>
            <span className="qs-tile-label">{tile.label}</span>
          </div>
        ))}
      </div>
      <div className={`qs-brightness ${currentStep >= 1 ? 'highlight-pulse' : ''}`}>
        <label>☀️ Brightness: {brightness}%</label>
        <input
          type="range"
          className="brightness-slider"
          min="10"
          max="100"
          value={brightness}
          onChange={(e) => onBrightnessChange(Number(e.target.value))}
          aria-label={`Screen brightness: ${brightness}%`}
          style={{
            width: '100%',
            background: `linear-gradient(90deg, #f4a233 ${brightness}%, rgba(255,255,255,0.15) ${brightness}%)`,
          }}
        />
      </div>
      <div
        style={{
          marginTop: '12px',
          height: '120px',
          borderRadius: '14px',
          background: `rgba(255,255,255,${bgOpacity * 0.3})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: `rgba(255,255,255,${0.3 + bgOpacity * 0.7})`,
          fontSize: '32px',
          transition: 'all 0.3s ease',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {brightness > 70 ? '☀️' : brightness > 40 ? '🌤️' : '🌑'}
      </div>
    </div>
  );
}

// ===== SCREENSHOT SCREEN =====
function ScreenshotScreen({ onTakeScreenshot, screenshotTaken }) {
  return (
    <div className="screenshot-screen">
      <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600' }}>📸 Screenshot</div>
      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', textAlign: 'center', lineHeight: '1.5' }}>
        Hold Power + Volume Down to take a screenshot
      </div>
      <div style={{ display: 'flex', gap: '16px', fontSize: '32px', marginTop: '8px' }}>
        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '12px' }}>⚡</span>
        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '20px', alignSelf: 'center' }}>+</span>
        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '12px' }}>🔉</span>
      </div>
      <button
        className={`screenshot-btn-visual ${!screenshotTaken ? 'highlight-pulse' : ''}`}
        onClick={onTakeScreenshot}
        aria-label="Simulate taking a screenshot"
      >
        📸 Take Screenshot (Simulated)
      </button>
      {screenshotTaken && (
        <div style={{ background: 'rgba(10,124,110,0.3)', borderRadius: '12px', padding: '12px 16px', color: '#12a090', fontSize: '13px', fontWeight: '600' }}>
          ✅ Screenshot saved to Gallery!
        </div>
      )}
    </div>
  );
}

// ===== LOCATION SCREEN =====
function LocationScreen({ onShareLocation, shared, selectedContact }) {
  return (
    <div className="location-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">📍 Share Location</div>
      </div>
      <div className="map-placeholder">
        <span>🗺️</span>
        <span className="map-pin">📍</span>
      </div>
      <div style={{ padding: '10px 14px' }}>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '6px' }}>Sharing with:</div>
        {selectedContact ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '10px 12px', marginBottom: '10px' }}>
            <div className="contact-avatar" style={{ background: selectedContact.color, width: '32px', height: '32px', fontSize: '14px' }}>
              {selectedContact.emoji}
            </div>
            <span style={{ color: 'white', fontSize: '14px', fontWeight: '500' }}>{selectedContact.name}</span>
          </div>
        ) : (
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginBottom: '10px' }}>No contact selected</div>
        )}
        <button className="location-share-btn" onClick={onShareLocation} aria-label="Share location (simulated)">
          {shared ? '✅ Location Shared!' : '📍 Share My Location'}
        </button>
      </div>
    </div>
  );
}

// ===== DATA TRANSFER SCREEN =====
function TransferScreen({ progress }) {
  const isTransferring = progress > 0 && progress < 100;
  return (
    <div className="transfer-screen">
      <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', fontWeight: '600' }}>📱 Data Transfer</div>
      <div className="transfer-phones">
        <span>📱</span>
        <span className="transfer-arrow">→</span>
        <span>📱</span>
      </div>
      {isTransferring ? (
        <>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>Transferring data... {progress}%</div>
          <div className="transfer-progress-bar" style={{ width: '100%' }}>
            <div className="transfer-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </>
      ) : progress === 100 ? (
        <div style={{ color: '#12a090', fontSize: '15px', fontWeight: '600' }}>✅ Transfer Complete!</div>
      ) : (
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', textAlign: 'center', lineHeight: '1.5' }}>
          Preparing connection...
        </div>
      )}
    </div>
  );
}

// ===== BLUETOOTH CONNECT SCREEN (for the Bluetooth flow) =====
function BluetoothConnectScreen({ btEnabled, btDevices, selectedBtDevice, onToggleBt, onSelectDevice, currentStep }) {
  return (
    <div className="settings-screen">
      <div className="app-top-bar">
        <div className="app-top-bar-title">🔵 Bluetooth</div>
      </div>
      <div className="settings-row" onClick={onToggleBt} role="button">
        <div className="settings-row-icon" style={{ background: btEnabled ? '#3498db' : 'rgba(255,255,255,0.1)' }}>🔵</div>
        <div className="settings-row-label">Bluetooth</div>
        <div className={`toggle-switch ${currentStep === 1 ? 'highlight-pulse' : ''}`}>
          <div className={`toggle-track ${btEnabled ? 'on' : ''}`}>
            <div className={`toggle-thumb ${btEnabled ? 'on' : ''}`} />
          </div>
        </div>
      </div>
      {btEnabled && (
        <>
          <div className="settings-section-label" style={{ padding: '10px 14px 4px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
            Nearby Devices
          </div>
          {btDevices.map((device) => (
            <div
              key={device.id}
              className={`bt-device ${selectedBtDevice?.id === device.id ? 'selected' : ''} ${currentStep === 2 ? 'highlight-pulse' : ''}`}
              onClick={() => onSelectDevice(device)}
              role="button"
            >
              <span className="bt-device-icon">{device.icon}</span>
              <span className="bt-device-name">{device.name}</span>
              <span className={`bt-device-status ${selectedBtDevice?.id === device.id ? 'connected' : device.status}`}>
                {selectedBtDevice?.id === device.id ? '● Connected' : device.status}
              </span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// ===== MAIN PHONE SIMULATOR =====
export default function PhoneSimulator({
  screenId,
  flowStep,
  selectedPhoto,
  onSelectPhoto,
  selectedContact,
  onSelectContact,
  onForward,
  onSend,
  onSuccessBack,
  soundState,
  setSoundState,
  wifiState,
  setWifiState,
  brightnessState,
  setBrightnessState,
  screenshotState,
  setScreenshotState,
  locationState,
  setLocationState,
  transferState,
  setTransferState,
  btFlowState,
  setBtFlowState,
  isListening,
  onFabClick,
  language,
  successInfo,
}) {
  const [soundTested, setSoundTested] = useState(false);

  function handleTestSound() {
    setSoundTested(true);
    setTimeout(() => setSoundTested(false), 2000);
  }

  const clock = getNow();

  function renderScreen() {
    switch (screenId) {
      case 'home':
        return <HomeScreen />;

      case 'gallery':
        return (
          <PhotoGalleryScreen
            selectedPhoto={selectedPhoto}
            onSelectPhoto={onSelectPhoto}
            currentStep={flowStep}
          />
        );

      case 'photo_view':
        return (
          <PhotoViewScreen
            photo={selectedPhoto}
            onForward={onForward}
            currentStep={flowStep}
          />
        );

      case 'contact_select':
        return (
          <ContactSelectScreen
            selectedContact={selectedContact}
            onSelectContact={onSelectContact}
            currentStep={flowStep}
          />
        );

      case 'confirm_send':
        return (
          <ConfirmScreen
            photo={selectedPhoto}
            contact={selectedContact}
            onSend={onSend}
            currentStep={flowStep}
          />
        );

      case 'success':
        return (
          <SuccessScreen
            title={successInfo?.title || 'Done!'}
            subtitle={successInfo?.subtitle || ''}
            disclaimer={successInfo?.disclaimer}
          />
        );

      case 'volume_settings':
        return (
          <VolumeScreen
            volumes={soundState.volumes}
            onVolumeChange={(key, val) => setSoundState((s) => ({ ...s, volumes: { ...s.volumes, [key]: val } }))}
            onTestSound={handleTestSound}
          />
        );

      case 'sound_mode':
        return (
          <SoundModeScreen
            soundMode={soundState.mode}
            onSoundModeChange={(mode) => setSoundState((s) => ({ ...s, mode }))}
          />
        );

      case 'dnd_settings':
        return (
          <DndScreen
            dndEnabled={soundState.dndEnabled}
            onToggleDnd={() => setSoundState((s) => ({ ...s, dndEnabled: !s.dndEnabled }))}
          />
        );

      case 'bt_sound_settings':
        return (
          <BluetoothScreen
            btEnabled={soundState.btEnabled}
            btDevices={soundState.btDevices}
            onToggleBt={() => setSoundState((s) => ({ ...s, btEnabled: !s.btEnabled }))}
            onToggleDevice={(id) =>
              setSoundState((s) => ({
                ...s,
                btDevices: s.btDevices.map((d) =>
                  d.id === id ? { ...d, status: d.status === 'connected' ? 'paired' : 'connected' } : d
                ),
              }))
            }
          />
        );

      case 'wifi_settings':
        return (
          <WifiScreen
            wifiEnabled={wifiState.enabled}
            selectedNetwork={wifiState.selectedNetwork}
            onToggleWifi={() => setWifiState((s) => ({ ...s, enabled: !s.enabled }))}
            onSelectNetwork={(net) => setWifiState((s) => ({ ...s, selectedNetwork: net }))}
            currentStep={flowStep}
          />
        );

      case 'brightness_settings':
        return (
          <BrightnessScreen
            brightness={brightnessState.value}
            onBrightnessChange={(val) => setBrightnessState(val)}
            currentStep={flowStep}
          />
        );

      case 'screenshot_screen':
        return (
          <ScreenshotScreen
            onTakeScreenshot={() => setScreenshotState({ taken: true })}
            screenshotTaken={screenshotState.taken}
          />
        );

      case 'location_screen':
        return (
          <LocationScreen
            onShareLocation={() => setLocationState((s) => ({ ...s, shared: true }))}
            shared={locationState.shared}
            selectedContact={selectedContact}
          />
        );

      case 'transfer_screen':
        return <TransferScreen progress={transferState.progress} />;

      case 'bt_connect_screen':
        return (
          <BluetoothConnectScreen
            btEnabled={btFlowState.enabled}
            btDevices={btFlowState.devices}
            selectedBtDevice={btFlowState.selectedDevice}
            onToggleBt={() => setBtFlowState((s) => ({ ...s, enabled: !s.enabled }))}
            onSelectDevice={(device) => setBtFlowState((s) => ({ ...s, selectedDevice: device }))}
            currentStep={flowStep}
          />
        );

      default:
        return <HomeScreen />;
    }
  }

  return (
    <div className="phone-wrap">
      <div
        className="phone-frame"
        style={screenId === 'brightness_settings' ? { filter: `brightness(${0.5 + (brightnessState?.value || 50) / 200})` } : {}}
      >
        <div className="phone-notch" />
        <div className="phone-status-bar">
          <span>{clock.time}</span>
          <div className="status-icons">
            <span>📶</span>
            <span>🔋</span>
            <span>86%</span>
          </div>
        </div>
        <div className="phone-screen">{renderScreen()}</div>
        <div className="phone-home-btn">
          <div className="home-pill" />
        </div>

        {/* Sarathi FAB on phone */}
        <button
          className={`sarathi-fab ${isListening ? 'listening' : ''}`}
          onClick={onFabClick}
          aria-label={isListening ? 'Stop listening' : 'Start voice help'}
          title="Sarathi Voice Assistant"
        >
          {isListening ? '🛑' : '🎙️'}
        </button>
      </div>
      <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center' }}>
        📱 Simulated Android Phone — no real access
      </div>
    </div>
  );
}
