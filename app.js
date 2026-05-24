/* ==========================================================================
   PresenTato — Core Application Engine
   ========================================================================== */

// Web Audio API Sound Synthesizer Class
class SoundSynth {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // resume audio context if suspended (browser security policies)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a soft dynamic click tap
  playClick() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.08);
    
    gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  // Play a gorgeous pentatonic iOS double chime
  playChime() {
    this.init();
    if (!this.ctx) return;
    
    const playBell = (freq, time, delay) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time + delay);
      
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.12, time + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + delay + 0.6);
      
      osc.start(time + delay);
      osc.stop(time + delay + 0.65);
    };

    const now = this.ctx.currentTime;
    playBell(659.25, now, 0);     // E5 chime tone
    playBell(880.00, now, 0.12);  // A5 chime tone
  }

  // Play a smooth low-pass swoosh sound
  playSwoosh() {
    this.init();
    if (!this.ctx) return;
    
    const bufferSize = this.ctx.sampleRate * 0.3; // 0.3 seconds
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Create random white noise
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseNode = this.ctx.createBufferSource();
    noiseNode.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1800, this.ctx.currentTime + 0.15);
    filter.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.3);
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
    
    noiseNode.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noiseNode.start();
    noiseNode.stop(this.ctx.currentTime + 0.3);
  }

  // Synthesize custom layout snap feedback
  playSnap() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }
}

const sound = new SoundSynth();

// Application State Structure
const state = {
  activeMode: 'presentation', // 'presentation' or 'poster'
  activeSlideIndex: 0,
  
  // Slide database (each represents a design state)
  slides: [
    {
      background: 'linear-gradient(135deg, #1C0A35, #070311)',
      duration: 5,
      transition: 'fade',
      elements: [
        { id: 'el-1', type: 'text', textType: 'title', content: 'COSMIC VOYAGER', left: 80, top: 120, width: 800, height: 90, style: { fontSize: 72, fontFamily: 'Outfit', color: '#00FFCC', fontWeight: '800', fontStyle: 'normal', textAlign: 'center', glow: true } },
        { id: 'el-2', type: 'text', textType: 'subtitle', content: 'Mapping the Unknown Frontiers', left: 230, top: 220, width: 500, height: 40, style: { fontSize: 24, fontFamily: 'Space Grotesk', color: '#FF0055', fontWeight: '500', fontStyle: 'normal', textAlign: 'center', glow: true } },
        { id: 'el-3', type: 'text', textType: 'body', content: 'Our exploration vector defines new planetary rings, dark-matter corridors, and visual stellar gradients designed to captivate recipients across every device medium.', left: 180, top: 300, width: 600, height: 80, style: { fontSize: 15, fontFamily: 'Inter', color: '#F4F3EF', fontWeight: '400', fontStyle: 'normal', textAlign: 'center', glow: false } },
        { id: 'el-4', type: 'shape', shapeType: 'badge', left: 405, top: 400, width: 150, height: 35, style: { fill: '#7A00FF', glow: true, glowColor: '#7A00FF', opacity: 100, rotation: 0, borderRadius: 30 } },
        { id: 'el-5', type: 'text', textType: 'body', content: 'LAUNCH MISSION', left: 405, top: 408, width: 150, height: 20, style: { fontSize: 11, fontFamily: 'Space Grotesk', color: '#FFFFFF', fontWeight: '700', fontStyle: 'normal', textAlign: 'center', glow: false } }
      ]
    },
    {
      background: '#09090E',
      duration: 5,
      transition: 'slide-left',
      elements: [
        { id: 'el-6', type: 'text', textType: 'title', content: 'INFRASTRUCTURE', left: 80, top: 80, width: 800, height: 70, style: { fontSize: 50, fontFamily: 'Outfit', color: '#FFFFFF', fontWeight: '800', fontStyle: 'normal', textAlign: 'left', glow: false } },
        { id: 'el-7', type: 'shape', shapeType: 'rectangle', left: 80, top: 180, width: 380, height: 260, style: { fill: '#12131C', glow: false, glowColor: '#00FFCC', opacity: 100, rotation: 0, borderRadius: 12 } },
        { id: 'el-8', type: 'text', textType: 'subtitle', content: 'Autonomous Node Links', left: 110, top: 210, width: 320, height: 30, style: { fontSize: 20, fontFamily: 'Space Grotesk', color: '#00FFCC', fontWeight: '600', fontStyle: 'normal', textAlign: 'left', glow: false } },
        { id: 'el-9', type: 'text', textType: 'body', content: 'Linking hyper-localized servers on local storage. Fully client-side builds require zero databases and boot instantly on low bandwidth mobile screens.', left: 110, top: 260, width: 320, height: 140, style: { fontSize: 13, fontFamily: 'Inter', color: '#908E9D', fontWeight: '400', fontStyle: 'normal', textAlign: 'left', glow: false } },
        { id: 'el-10', type: 'shape', shapeType: 'rectangle', left: 500, top: 180, width: 380, height: 260, style: { fill: '#161725', glow: true, glowColor: '#7A00FF', opacity: 100, rotation: 0, borderRadius: 12 } },
        { id: 'el-11', type: 'text', textType: 'subtitle', content: 'Interactive Snapping', left: 530, top: 210, width: 320, height: 30, style: { fontSize: 20, fontFamily: 'Space Grotesk', color: '#7A00FF', fontWeight: '600', fontStyle: 'normal', textAlign: 'left', glow: false } },
        { id: 'el-12', type: 'text', textType: 'body', content: 'Drag and expand shapes with pixel coordinates. Elements instantly snap to horizontal/vertical geometric guidelines when crossing absolute canvas grids.', left: 530, top: 260, width: 320, height: 140, style: { fontSize: 13, fontFamily: 'Inter', color: '#908E9D', fontWeight: '400', fontStyle: 'normal', textAlign: 'left', glow: false } }
      ]
    }
  ],
  
  // Single Poster state
  poster: {
    background: 'linear-gradient(135deg, #FF0055, #7A00FF)',
    duration: 5,
    transition: 'zoom-in',
    elements: [
      { id: 'pos-1', type: 'text', textType: 'title', content: 'CYBER\nSOUNDS', left: 40, top: 80, width: 370, height: 140, style: { fontSize: 54, fontFamily: 'Outfit', color: '#FFFFFF', fontWeight: '800', fontStyle: 'normal', textAlign: 'center', glow: true } },
      { id: 'pos-2', type: 'text', textType: 'subtitle', content: 'LIVE ELECTRONIC SESSIONS', left: 40, top: 240, width: 370, height: 30, style: { fontSize: 16, fontFamily: 'Space Grotesk', color: '#00FFCC', fontWeight: '700', fontStyle: 'normal', textAlign: 'center', glow: true } },
      { id: 'pos-3', type: 'shape', shapeType: 'circle', left: 135, top: 310, width: 180, height: 180, style: { fill: '#12131C', glow: true, glowColor: '#00FFCC', opacity: 90, rotation: 0, borderRadius: 90 } },
      { id: 'pos-4', type: 'sticker', stickerType: 'planet', left: 175, top: 350, width: 100, height: 100, style: { fill: '#FF0055', glow: true, glowColor: '#FF0055', opacity: 100, rotation: 12, borderRadius: 0 } },
      { id: 'pos-5', type: 'text', textType: 'body', content: 'SUNDAY, MAY 24 • 8:00 PM\nTHE ANTIMATTER DOME', left: 40, top: 540, width: 370, height: 50, style: { fontSize: 14, fontFamily: 'Space Grotesk', color: '#FFFFFF', fontWeight: '500', fontStyle: 'normal', textAlign: 'center', glow: false } },
      { id: 'pos-6', type: 'text', textType: 'body', content: 'Scan or click the link to claim your digital invite code and secure VIP entrance pass.', left: 50, top: 620, width: 350, height: 60, style: { fontSize: 12, fontFamily: 'Inter', color: '#F4F3EF', fontWeight: '400', fontStyle: 'normal', textAlign: 'center', glow: false } }
    ]
  },

  selectedElementId: null,
  isDragging: false,
  isResizing: false,
  resizeDirection: null,
  dragStartX: 0,
  dragStartY: 0,
  elemStartX: 0,
  elemStartY: 0,
  elemStartW: 0,
  elemStartH: 0,
  undoStack: [],
  redoStack: []
};

// Global DOM Selectors
const DOMElements = {
  canvas: document.getElementById('design-canvas'),
  viewport: document.getElementById('canvas-viewport'),
  modePresentation: document.getElementById('btn-mode-presentation'),
  modePoster: document.getElementById('btn-mode-poster'),
  documentName: document.getElementById('document-name'),
  undoBtn: document.getElementById('btn-undo'),
  redoBtn: document.getElementById('btn-redo'),
  presentBtn: document.getElementById('btn-present'),
  shareBtn: document.getElementById('btn-share'),
  exportBtn: document.getElementById('btn-export-png'),
  exportDropdownBtn: document.getElementById('btn-export-dropdown'),
  exportDropdownMenu: document.getElementById('export-dropdown-menu'),
  exportPdfBtn: document.getElementById('btn-export-pdf'),
  exportPptxBtn: document.getElementById('btn-export-pptx'),
  slidesThumbsContainer: document.getElementById('deck-slides-container'),
  addSlideBtn: document.getElementById('btn-add-slide'),
  slideDeckFooter: document.getElementById('slide-deck-footer'),
  quickToolbar: document.getElementById('canvas-quick-toolbar'),
  toastContainer: document.getElementById('toast-container'),
  
  // Sidebars Tab Panel Selectors
  tabButtons: document.querySelectorAll('.tab-btn'),
  tabPanes: document.querySelectorAll('.tab-pane'),
  templateCards: document.querySelectorAll('.template-card'),
  
  // Left Sidebar Add Elements Buttons
  addTextButtons: document.querySelectorAll('.add-txt-btn'),
  addShapeButtons: document.querySelectorAll('.shape-add-btn'),
  addStickerButtons: document.querySelectorAll('.sticker-add-btn'),
  
  // Background Panel Selectors
  bgColorPicker: document.getElementById('bg-color-picker'),
  colorSwatches: document.querySelectorAll('.color-swatch'),
  gradientSwatches: document.querySelectorAll('.gradient-swatch'),
  unsplashQuery: document.getElementById('unsplash-query'),
  unsplashSearchBtn: document.getElementById('btn-unsplash-search'),
  unsplashResults: document.getElementById('unsplash-results'),
  
  // Inspector Panel Input elements
  selectedTypeBadge: document.getElementById('selected-type-badge'),
  propCanvas: document.getElementById('prop-canvas'),
  propText: document.getElementById('prop-text'),
  propShape: document.getElementById('prop-shape'),
  sharedPositionActions: document.getElementById('shared-position-actions'),
  
  canvasWidthLbl: document.getElementById('canvas-width-lbl'),
  canvasHeightLbl: document.getElementById('canvas-height-lbl'),
  slideDurationInput: document.getElementById('slide-duration-input'),
  slideTransitionSelect: document.getElementById('slide-transition-select'),
  
  textFontFamily: document.getElementById('text-font-family'),
  textSize: document.getElementById('text-size'),
  textColor: document.getElementById('text-color'),
  btnTextBold: document.getElementById('btn-text-bold'),
  btnTextItalic: document.getElementById('btn-text-italic'),
  btnTextShadow: document.getElementById('btn-text-shadow'),
  textSpacing: document.getElementById('text-spacing'),
  textLineHeight: document.getElementById('text-line-height'),
  textStringEditor: document.getElementById('text-string-editor'),
  fileImgUploader: document.getElementById('file-img-uploader'),
  btnUploadImg: document.getElementById('btn-upload-img'),
  fileBgUploader: document.getElementById('file-bg-uploader'),
  btnUploadBg: document.getElementById('btn-upload-bg'),
  alignLeft: document.getElementById('btn-align-left'),
  alignCenter: document.getElementById('btn-align-center'),
  alignRight: document.getElementById('btn-align-right'),
  
  shapeFill: document.getElementById('shape-fill'),
  shapeGlow: document.getElementById('shape-glow'),
  shapeEnableGlow: document.getElementById('shape-enable-glow'),
  shapeOpacity: document.getElementById('shape-opacity'),
  shapeRotation: document.getElementById('shape-rotation'),
  shapeRadius: document.getElementById('shape-radius'),
  
  // Sharing Modal Selectors
  shareModal: document.getElementById('share-modal-backdrop'),
  closeShareModalBtn: document.getElementById('btn-close-share-modal'),
  shareTabButtons: document.querySelectorAll('.share-tab-btn'),
  shareTabPanes: document.querySelectorAll('.share-tab-pane'),
  phoneInput: document.getElementById('share-phone-num'),
  smsTextArea: document.getElementById('share-sms-body'),
  triggerSmsBtn: document.getElementById('btn-trigger-sms-send'),
  emailInput: document.getElementById('share-email-addr'),
  emailSubjectInput: document.getElementById('share-email-subject'),
  emailMsgArea: document.getElementById('share-email-msg'),
  triggerEmailBtn: document.getElementById('btn-trigger-email-send'),
  qrContainer: document.getElementById('qr-canvas-holder'),
  shareCopyUrl: document.getElementById('share-copy-url'),
  btnCopyUrl: document.getElementById('btn-copy-url'),
  
  // Phone Simulator Selectors
  phoneOverlay: document.getElementById('sim-phone-overlay'),
  closePhoneSimBtn: document.getElementById('btn-close-phone-sim'),
  phoneUnlockBtn: document.getElementById('btn-phone-unlock'),
  phoneLockScreen: document.getElementById('phone-lock-screen'),
  phoneChatApp: document.getElementById('phone-chat-app'),
  phoneViewerApp: document.getElementById('phone-viewer-app'),
  pushNotification: document.getElementById('sim-sms-push-banner'),
  chatContainer: document.getElementById('sms-messages-container'),
  phoneViewerSlide: document.getElementById('phone-viewer-slide'),
  phoneViewerPrev: document.getElementById('btn-phone-viewer-prev'),
  phoneViewerNext: document.getElementById('btn-phone-viewer-next'),
  phoneViewerSlideIndicator: document.getElementById('phone-viewer-slide-indicator'),
  viewerCloseBtn: document.getElementById('btn-viewer-close'),
  lockTimeLbl: document.getElementById('lock-time-lbl'),
  lockDateLbl: document.getElementById('lock-date-lbl'),
  
  // Email Simulator Selectors
  emailOverlay: document.getElementById('sim-email-overlay'),
  closeEmailSimBtn: document.getElementById('btn-close-email-sim'),
  threadsList: document.getElementById('mail-threads-list'),
  emailReadingPane: document.getElementById('email-reading-pane-container'),
  emailUnreadBadge: document.getElementById('email-unread-badge'),
  
  // Presenter View Selectors
  presenterOverlay: document.getElementById('presenter-overlay'),
  closePresenterBtn: document.getElementById('btn-close-presenter'),
  presenterFrame: document.getElementById('presenter-slide-frame'),
  presDocTitle: document.getElementById('pres-doc-title'),
  presIndicator: document.getElementById('pres-indicator'),
  presPrevBtn: document.getElementById('btn-pres-prev'),
  presNextBtn: document.getElementById('btn-pres-next'),
  presAutoplayBtn: document.getElementById('btn-pres-autoplay'),
  presTimer: document.getElementById('presenter-timer')
};

// Simulated Database of Delivered emails
const mockReceivedEmails = [];

// Dynamic Snapping variables
const snapThreshold = 10;
const canvasGuides = {
  hCenter: document.querySelector('.guide-y.horizontal-center'),
  vCenter: document.querySelector('.guide-x.vertical-center')
};

/* ==========================================================================
   Sound Synthesis Controls
   ========================================================================== */
// Play click sounds on standard layout toggles
document.querySelectorAll('.tab-btn, .mode-btn, .win-btn, .btn- Compose, .pres-nav-btn').forEach(btn => {
  btn.addEventListener('mousedown', () => sound.playClick());
});

/* ==========================================================================
   State Helpers
   ========================================================================== */
function saveState() {
  const serialized = JSON.stringify({
    activeMode: state.activeMode,
    activeSlideIndex: state.activeSlideIndex,
    slides: state.slides,
    poster: state.poster
  });
  state.undoStack.push(serialized);
  state.redoStack = []; // clear redo on new action
  
  // Cap undo size
  if (state.undoStack.length > 50) {
    state.undoStack.shift();
  }
  updateUndoRedoButtons();
  syncQRSharingHash();
}

function undo() {
  if (state.undoStack.length === 0) return;
  const current = JSON.stringify({
    activeMode: state.activeMode,
    activeSlideIndex: state.activeSlideIndex,
    slides: state.slides,
    poster: state.poster
  });
  state.redoStack.push(current);
  
  const previous = JSON.parse(state.undoStack.pop());
  state.activeMode = previous.activeMode;
  state.activeSlideIndex = previous.activeSlideIndex;
  state.slides = previous.slides;
  state.poster = previous.poster;
  
  state.selectedElementId = null;
  
  sound.playClick();
  syncModeToggleUI();
  renderSlideThumbs();
  renderCanvas();
  updateUndoRedoButtons();
  showToast("Undone last action", "success");
}

function redo() {
  if (state.redoStack.length === 0) return;
  const current = JSON.stringify({
    activeMode: state.activeMode,
    activeSlideIndex: state.activeSlideIndex,
    slides: state.slides,
    poster: state.poster
  });
  state.undoStack.push(current);
  
  const next = JSON.parse(state.redoStack.pop());
  state.activeMode = next.activeMode;
  state.activeSlideIndex = next.activeSlideIndex;
  state.slides = next.slides;
  state.poster = next.poster;
  
  state.selectedElementId = null;
  
  sound.playClick();
  syncModeToggleUI();
  renderSlideThumbs();
  renderCanvas();
  updateUndoRedoButtons();
  showToast("Redone action", "success");
}

function updateUndoRedoButtons() {
  DOMElements.undoBtn.style.opacity = state.undoStack.length > 0 ? "1" : "0.4";
  DOMElements.redoBtn.style.opacity = state.redoStack.length > 0 ? "1" : "0.4";
}

function getActiveDocument() {
  if (state.activeMode === 'presentation') {
    return state.slides[state.activeSlideIndex];
  } else {
    return state.poster;
  }
}

/* ==========================================================================
   Toast Notifications System
   ========================================================================== */
function showToast(message, type = "success") {
  const container = DOMElements.toastContainer || document.getElementById('toast-container');
  if (!container) {
    console.warn("Toast container not found in DOM:", message);
    return;
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = ``;
  if (type === 'success') {
    icon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else {
    icon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
  }
  
  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInToast 0.3s cubic-bezier(0.175, 0.885, 0.32, 1) reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================================================
   Canvas Elements Construction & Rendering
   ========================================================================== */
function renderCanvas() {
  const activeDoc = getActiveDocument();
  const canvas = DOMElements.canvas;
  
  // Set backgrounds style
  if (activeDoc.background.startsWith('linear-gradient')) {
    canvas.style.background = activeDoc.background;
    canvas.style.backgroundImage = activeDoc.background;
  } else if (activeDoc.background.startsWith('http') || activeDoc.background.startsWith('data:image')) {
    canvas.style.backgroundImage = `url('${activeDoc.background}')`;
    canvas.style.backgroundSize = 'cover';
    canvas.style.backgroundPosition = 'center';
  } else {
    canvas.style.background = activeDoc.background;
    canvas.style.backgroundImage = 'none';
  }
  
  // Clear other canvas children except guidelines
  const guidelines = document.getElementById('canvas-grid-guidelines');
  canvas.innerHTML = '';
  canvas.appendChild(guidelines);
  
  // Inject and draw elements
  activeDoc.elements.forEach(element => {
    const elDiv = document.createElement('div');
    elDiv.id = element.id;
    elDiv.className = 'canvas-element';
    if (state.selectedElementId === element.id) elDiv.classList.add('selected');
    
    // Apply bounds
    elDiv.style.left = `${element.left}px`;
    elDiv.style.top = `${element.top}px`;
    elDiv.style.width = `${element.width}px`;
    elDiv.style.height = `${element.height}px`;
    
    // Add text shadow or box shadows glow systems
    if (element.style.glow) {
      if (element.type === 'text') {
        elDiv.style.textShadow = `0 0 15px ${element.style.color}`;
      } else {
        elDiv.style.filter = `drop-shadow(0 0 15px ${element.style.glowColor || element.style.fill})`;
      }
    } else {
      elDiv.style.textShadow = 'none';
      elDiv.style.filter = 'none';
    }
    
    if (element.style.opacity !== undefined) {
      elDiv.style.opacity = element.style.opacity / 100;
    }
    
    if (element.style.rotation) {
      elDiv.style.transform = `rotate(${element.style.rotation}deg)`;
    } else {
      elDiv.style.transform = 'none';
    }
    
    // Inject children contents
    if (element.type === 'text') {
      const textSpan = document.createElement('span');
      textSpan.className = 'canvas-element-text';
      textSpan.textContent = element.content;
      textSpan.style.fontFamily = element.style.fontFamily;
      textSpan.style.fontSize = `${element.style.fontSize}px`;
      textSpan.style.color = element.style.color;
      textSpan.style.fontWeight = element.style.fontWeight;
      textSpan.style.fontStyle = element.style.fontStyle;
      textSpan.style.textAlign = element.style.textAlign;
      textSpan.style.letterSpacing = `${element.style.letterSpacing || 0}px`;
      textSpan.style.lineHeight = element.style.lineHeight || 1.2;
      elDiv.appendChild(textSpan);
    } else if (element.type === 'shape') {
      const shapeContainer = document.createElement('div');
      shapeContainer.className = 'canvas-element-shape';
      
      let svgContent = '';
      if (element.shapeType === 'rectangle' || element.shapeType === 'badge') {
        const rx = element.shapeType === 'badge' ? element.height / 2 : (element.style.borderRadius || 0);
        svgContent = `<svg viewBox="0 0 ${element.width} ${element.height}" width="100%" height="100%">
          <rect x="0" y="0" width="${element.width}" height="${element.height}" rx="${rx}" fill="${element.style.fill}"/>
        </svg>`;
      } else if (element.shapeType === 'circle') {
        const radius = Math.min(element.width, element.height) / 2;
        svgContent = `<svg viewBox="0 0 ${element.width} ${element.height}" width="100%" height="100%">
          <circle cx="${element.width / 2}" cy="${element.height / 2}" r="${radius}" fill="${element.style.fill}"/>
        </svg>`;
      }
      
      shapeContainer.innerHTML = svgContent;
      elDiv.appendChild(shapeContainer);
    } else if (element.type === 'sticker') {
      const shapeContainer = document.createElement('div');
      shapeContainer.className = 'canvas-element-shape';
      
      let svgContent = '';
      if (element.stickerType === 'star') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="${element.style.fill}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      } else if (element.stickerType === 'arrow') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="${element.style.fill}"><path d="M12 2l10 10-10 10v-6H2V8h10V2z"/></svg>`;
      } else if (element.stickerType === 'heart') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="${element.style.fill}"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      } else if (element.stickerType === 'planet') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="${element.style.fill}" stroke-width="2">
          <circle cx="12" cy="12" r="6" fill="${element.style.fill}"/>
          <ellipse cx="12" cy="12" rx="10" ry="3" transform="rotate(-20 12 12)" stroke="${element.style.fill}"/>
        </svg>`;
      }
      
      shapeContainer.innerHTML = svgContent;
      elDiv.appendChild(shapeContainer);
    } else if (element.type === 'image') {
      const imgContainer = document.createElement('div');
      imgContainer.className = 'canvas-element-shape';
      const img = document.createElement('img');
      img.src = element.src;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.style.borderRadius = `${element.style.borderRadius || 0}px`;
      imgContainer.appendChild(img);
      elDiv.appendChild(imgContainer);
    }
    
    // Add 8-way resize handles
    const handles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
    handles.forEach(dir => {
      const handle = document.createElement('div');
      handle.className = `resize-handle handle-${dir}`;
      handle.dataset.direction = dir;
      elDiv.appendChild(handle);
    });
    
    // Wire up events
    bindCanvasElementEvents(elDiv, element);
    canvas.appendChild(elDiv);
  });
  
  // Render Layer inspector
  renderLayersList();
  
  // Re-inject inspectors values
  populateInspectorFields();
  
  // Align floating canvas action bar
  alignQuickToolbar();
}

/* ==========================================================================
   Double Click Text Editing & Snapping Coordination
   ========================================================================== */
function bindCanvasElementEvents(elDiv, element) {
  
  // Selection & dragging triggers
  elDiv.addEventListener('mousedown', (e) => {
    // If inline editing is active, don't drag
    const textSpan = elDiv.querySelector('.canvas-element-text');
    if (textSpan && textSpan.contentEditable === "true") {
      return;
    }
    
    e.stopPropagation();
    state.selectedElementId = element.id;
    sound.playClick();
    
    // If clicked on resize handles
    if (e.target.classList.contains('resize-handle')) {
      state.isResizing = true;
      state.resizeDirection = e.target.dataset.direction;
      state.elemStartW = element.width;
      state.elemStartH = element.height;
    } else {
      state.isDragging = true;
    }
    
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.elemStartX = element.left;
    state.elemStartY = element.top;
    
    // Add active styling bounds
    document.querySelectorAll('.canvas-element').forEach(div => div.classList.remove('selected'));
    elDiv.classList.add('selected');
    
    renderCanvas(); // Redraw inspector
    
    // Select and focus the inspector textarea for fast side-bar typing!
    if (element.type === 'text' && DOMElements.textStringEditor) {
      DOMElements.textStringEditor.focus();
    }
  });
  
  // Inline text content double click triggers
  elDiv.addEventListener('dblclick', (e) => {
    if (element.type !== 'text') return;
    e.stopPropagation();
    
    const textSpan = elDiv.querySelector('.canvas-element-text');
    if (textSpan) {
      elDiv.classList.add('editing-active');
      textSpan.contentEditable = "true";
      textSpan.focus();
      
      // Select all text
      const range = document.createRange();
      range.selectNodeContents(textSpan);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      
      const onInput = () => {
        element.content = textSpan.textContent;
        if (DOMElements.textStringEditor) {
          DOMElements.textStringEditor.value = element.content;
        }
        syncQRSharingHash();
      };
      textSpan.addEventListener('input', onInput);
      
      textSpan.addEventListener('blur', function onBlur() {
        textSpan.contentEditable = "false";
        elDiv.classList.remove('editing-active');
        textSpan.removeEventListener('input', onInput);
        
        if (element.content !== textSpan.textContent) {
          saveState();
          element.content = textSpan.textContent;
          renderCanvas();
        }
        textSpan.removeEventListener('blur', onBlur);
      });
      
      // Save on Enter
      textSpan.addEventListener('keydown', (ke) => {
        if (ke.key === 'Enter' && !ke.shiftKey) {
          ke.preventDefault();
          textSpan.blur();
        }
      });
    }
  });
}

// Global Move / Resize tracker
document.addEventListener('mousemove', (e) => {
  if (!state.selectedElementId) return;
  const activeDoc = getActiveDocument();
  const element = activeDoc.elements.find(el => el.id === state.selectedElementId);
  if (!element) return;
  
  const s = state.currentScale || 1;
  const dx = (e.clientX - state.dragStartX) / s;
  const dy = (e.clientY - state.dragStartY) / s;
  
  if (state.isDragging) {
    let targetLeft = state.elemStartX + dx;
    let targetTop = state.elemStartY + dy;
    
    // CANVAS GUIDELINE SNAPPING LOGIC
    let isSnappedX = false;
    let isSnappedY = false;
    
    const canvasW = state.activeMode === 'presentation' ? 960 : 450;
    const canvasH = state.activeMode === 'presentation' ? 540 : 800;
    
    const elementCenterX = targetLeft + element.width / 2;
    const elementCenterY = targetTop + element.height / 2;
    
    // 1. Horizontal snap (cross Y center guide)
    if (Math.abs(elementCenterX - canvasW / 2) < snapThreshold) {
      targetLeft = canvasW / 2 - element.width / 2;
      canvasGuides.hCenter.style.opacity = 1;
      isSnappedX = true;
    } else {
      canvasGuides.hCenter.style.opacity = 0;
    }
    
    // 2. Vertical snap (cross X center guide)
    if (Math.abs(elementCenterY - canvasH / 2) < snapThreshold) {
      targetTop = canvasH / 2 - element.height / 2;
      canvasGuides.vCenter.style.opacity = 1;
      isSnappedY = true;
    } else {
      canvasGuides.vCenter.style.opacity = 0;
    }
    
    // Audio snap chime feedback
    if ((isSnappedX || isSnappedY) && !state.wasSnapped) {
      sound.playSnap();
      state.wasSnapped = true;
    } else if (!isSnappedX && !isSnappedY) {
      state.wasSnapped = false;
    }
    
    element.left = targetLeft;
    element.top = targetTop;
    
    // Update live coordinates in DOM without full re-render
    const elDiv = document.getElementById(element.id);
    if (elDiv) {
      elDiv.style.left = `${element.left}px`;
      elDiv.style.top = `${element.top}px`;
    }
    alignQuickToolbar();
  }
  
  else if (state.isResizing) {
    let newW = element.width;
    let newH = element.height;
    let newLeft = element.left;
    let newTop = element.top;
    
    const dir = state.resizeDirection;
    
    if (dir.includes('e')) {
      newW = Math.max(20, state.elemStartW + dx);
    }
    if (dir.includes('w')) {
      const prospectiveW = state.elemStartW - dx;
      if (prospectiveW > 20) {
        newW = prospectiveW;
        newLeft = state.elemStartX + dx;
      }
    }
    if (dir.includes('s')) {
      newH = Math.max(20, state.elemStartH + dy);
    }
    if (dir.includes('n')) {
      const prospectiveH = state.elemStartH - dy;
      if (prospectiveH > 20) {
        newH = prospectiveH;
        newTop = state.elemStartY + dy;
      }
    }
    
    element.width = newW;
    element.height = newH;
    element.left = newLeft;
    element.top = newTop;
    
    // Live update element div dimensions
    const elDiv = document.getElementById(element.id);
    if (elDiv) {
      elDiv.style.left = `${element.left}px`;
      elDiv.style.top = `${element.top}px`;
      elDiv.style.width = `${element.width}px`;
      elDiv.style.height = `${element.height}px`;
      
      // If circle, make sure shapes radius update
      const rx = element.shapeType === 'badge' ? element.height / 2 : (element.style.borderRadius || 0);
      const rectSvg = elDiv.querySelector('rect');
      if (rectSvg) {
        rectSvg.setAttribute('width', element.width);
        rectSvg.setAttribute('height', element.height);
        rectSvg.setAttribute('rx', rx);
        elDiv.querySelector('svg').setAttribute('viewBox', `0 0 ${element.width} ${element.height}`);
      }
      
      const circleSvg = elDiv.querySelector('circle');
      if (circleSvg) {
        const radius = Math.min(element.width, element.height) / 2;
        circleSvg.setAttribute('cx', element.width / 2);
        circleSvg.setAttribute('cy', element.height / 2);
        circleSvg.setAttribute('r', radius);
        elDiv.querySelector('svg').setAttribute('viewBox', `0 0 ${element.width} ${element.height}`);
      }
    }
    alignQuickToolbar();
  }
});

document.addEventListener('mouseup', () => {
  if (state.isDragging || state.isResizing) {
    saveState();
    state.isDragging = false;
    state.isResizing = false;
    canvasGuides.hCenter.style.opacity = 0;
    canvasGuides.vCenter.style.opacity = 0;
    renderCanvas();
  }
});

// Deselect on canvas viewport click
DOMElements.viewport.addEventListener('mousedown', (e) => {
  if (e.target === DOMElements.viewport || e.target === DOMElements.canvas) {
    state.selectedElementId = null;
    renderCanvas();
  }
});

/* ==========================================================================
   Quick Floating Elements Toolbar Alignment
   ========================================================================== */
function alignQuickToolbar() {
  const toolbar = DOMElements.quickToolbar;
  if (!state.selectedElementId) {
    toolbar.classList.add('hidden');
    return;
  }
  
  const elDiv = document.getElementById(state.selectedElementId);
  if (!elDiv) return;
  
  toolbar.classList.remove('hidden');
  
  const elRect = elDiv.getBoundingClientRect();
  const viewRect = DOMElements.viewport.getBoundingClientRect();
  
  // Calculate relative top positions
  const left = elRect.left - viewRect.left + (elRect.width / 2) - (toolbar.offsetWidth / 2);
  const top = elRect.top - viewRect.top - 48; // offset higher
  
  toolbar.style.left = `${Math.max(10, left)}px`;
  toolbar.style.top = `${Math.max(10, top)}px`;
}

// Quick toolbar actions mapping
document.getElementById('btn-quick-front').addEventListener('click', () => {
  if (!state.selectedElementId) return;
  saveState();
  const activeDoc = getActiveDocument();
  const idx = activeDoc.elements.findIndex(el => el.id === state.selectedElementId);
  if (idx !== -1) {
    const item = activeDoc.elements.splice(idx, 1)[0];
    activeDoc.elements.push(item);
    renderCanvas();
    showToast("Brought element to front", "success");
  }
});

document.getElementById('btn-quick-back').addEventListener('click', () => {
  if (!state.selectedElementId) return;
  saveState();
  const activeDoc = getActiveDocument();
  const idx = activeDoc.elements.findIndex(el => el.id === state.selectedElementId);
  if (idx !== -1) {
    const item = activeDoc.elements.splice(idx, 1)[0];
    activeDoc.elements.unshift(item);
    renderCanvas();
    showToast("Sent element to back", "success");
  }
});

document.getElementById('btn-quick-duplicate').addEventListener('click', () => {
  if (!state.selectedElementId) return;
  saveState();
  const activeDoc = getActiveDocument();
  const original = activeDoc.elements.find(el => el.id === state.selectedElementId);
  if (original) {
    const copy = JSON.parse(JSON.stringify(original));
    copy.id = `el-dup-${Date.now()}`;
    copy.left += 30; // offset slightly
    copy.top += 30;
    activeDoc.elements.push(copy);
    state.selectedElementId = copy.id;
    renderCanvas();
    showToast("Duplicated element", "success");
  }
});

document.getElementById('btn-quick-delete').addEventListener('click', () => {
  if (!state.selectedElementId) return;
  saveState();
  const activeDoc = getActiveDocument();
  const idx = activeDoc.elements.findIndex(el => el.id === state.selectedElementId);
  if (idx !== -1) {
    activeDoc.elements.splice(idx, 1);
    state.selectedElementId = null;
    renderCanvas();
    showToast("Element deleted", "success");
  }
});

// Delete elements with delete keys
document.addEventListener('keydown', (e) => {
  // Protect all input, textarea, and contenteditable elements from shortcut deletions!
  const targetTag = e.target.tagName.toLowerCase();
  if (targetTag === 'input' || targetTag === 'textarea' || e.target.isContentEditable) {
    return;
  }

  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (state.selectedElementId) {
      saveState();
      const activeDoc = getActiveDocument();
      const idx = activeDoc.elements.findIndex(el => el.id === state.selectedElementId);
      if (idx !== -1) {
        activeDoc.elements.splice(idx, 1);
        state.selectedElementId = null;
        renderCanvas();
        showToast("Deleted element", "success");
      }
    }
  }
  
  // Undo shortcuts (Ctrl+Z)
  if (e.ctrlKey && e.key === 'z') {
    e.preventDefault();
    undo();
  }
  
  // Redo shortcuts (Ctrl+Y)
  if (e.ctrlKey && e.key === 'y') {
    e.preventDefault();
    redo();
  }
});

/* ==========================================================================
   Adding Elements sidebar buttons
   ========================================================================== */
DOMElements.addTextButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    saveState();
    const textType = btn.dataset.textType;
    let content = 'New Text Header';
    let size = 42;
    let font = 'Outfit';
    let weight = '700';
    let color = '#FFFFFF';
    
    if (textType === 'subtitle') {
      content = 'Exploratory subtext note';
      size = 20;
      font = 'Space Grotesk';
      weight = '500';
      color = '#00FFCC';
    } else if (textType === 'body') {
      content = 'Write message blocks here.';
      size = 14;
      font = 'Inter';
      weight = '400';
      color = '#908E9D';
    }
    
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'text',
      textType: textType,
      content: content,
      left: 100,
      top: 150,
      width: 400,
      height: textType === 'body' ? 80 : 50,
      style: {
        fontSize: size,
        fontFamily: font,
        color: color,
        fontWeight: weight,
        fontStyle: 'normal',
        textAlign: 'center',
        glow: false,
        letterSpacing: 0,
        lineHeight: 1.2
      }
    };
    
    getActiveDocument().elements.push(newEl);
    state.selectedElementId = newEl.id;
    renderCanvas();
    showToast("Added new typography element", "success");
    
    // Focus the inspector's editor textarea instantly so they can immediately type!
    setTimeout(() => {
      if (DOMElements.textStringEditor) {
        DOMElements.textStringEditor.focus();
        DOMElements.textStringEditor.select();
      }
    }, 50);
  });
});

DOMElements.addShapeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    saveState();
    const shape = btn.dataset.shape;
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'shape',
      shapeType: shape,
      left: 200,
      top: 200,
      width: shape === 'line' ? 300 : 150,
      height: shape === 'line' ? 4 : 100,
      style: {
        fill: '#7A00FF',
        glow: false,
        glowColor: '#7A00FF',
        opacity: 100,
        rotation: 0,
        borderRadius: shape === 'circle' ? 90 : 8
      }
    };
    
    getActiveDocument().elements.push(newEl);
    state.selectedElementId = newEl.id;
    renderCanvas();
    showToast(`Added a layout ${shape}`, "success");
  });
});

DOMElements.addStickerButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    saveState();
    const sticker = btn.dataset.sticker;
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'sticker',
      stickerType: sticker,
      left: 250,
      top: 200,
      width: 80,
      height: 80,
      style: {
        fill: '#00FFCC',
        glow: true,
        glowColor: '#00FFCC',
        opacity: 100,
        rotation: 0
      }
    };
    
    getActiveDocument().elements.push(newEl);
    state.selectedElementId = newEl.id;
    renderCanvas();
    showToast(`Injected glow sticker: ${sticker}`, "success");
  });
});

/* ==========================================================================
   Background Styling updates
   ========================================================================== */
function updateBackgroundState(bgStyle) {
  saveState();
  const activeDoc = getActiveDocument();
  activeDoc.background = bgStyle;
  renderCanvas();
  renderSlideThumbs();
  showToast("Adjusted canvas background", "success");
}

DOMElements.bgColorPicker.addEventListener('input', (e) => {
  updateBackgroundState(e.target.value);
});

DOMElements.colorSwatches.forEach(sw => {
  sw.addEventListener('click', () => {
    updateBackgroundState(sw.dataset.color);
  });
});

DOMElements.gradientSwatches.forEach(gw => {
  gw.addEventListener('click', () => {
    updateBackgroundState(gw.dataset.gradient);
  });
});

// Fallback Unsplash image loaders
DOMElements.unsplashSearchBtn.addEventListener('click', () => {
  const query = DOMElements.unsplashQuery.value.trim() || 'nebula';
  sound.playClick();
  
  // Call search directly using Unsplash public source
  const searchResults = [
    `https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80`, // tech
    `https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80`, // landscape
    `https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80`, // cosmos
    `https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80`  // cyberpunk computer
  ];
  
  // Scrape 4 unique results from query
  DOMElements.unsplashResults.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const imgUrl = `https://source.unsplash.com/featured/600x400/?${encodeURIComponent(query)},texture&sig=${Math.floor(Math.random()*1000)}`;
    const thumb = document.createElement('div');
    thumb.className = 'unsplash-thumb';
    thumb.style.backgroundImage = `url('${imgUrl}')`;
    thumb.dataset.img = imgUrl;
    
    thumb.addEventListener('click', () => {
      updateBackgroundState(imgUrl);
    });
    DOMElements.unsplashResults.appendChild(thumb);
  }
  showToast(`Loaded textures for "${query}"`, "success");
});

// Prebind default stock thumbnails
document.querySelectorAll('.unsplash-thumb').forEach(th => {
  th.addEventListener('click', () => {
    updateBackgroundState(th.dataset.img);
  });
});

/* ==========================================================================
   Sidebar Tabs Logic
   ========================================================================== */
DOMElements.tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    
    DOMElements.tabButtons.forEach(tb => tb.classList.remove('active'));
    DOMElements.tabPanes.forEach(tp => tp.classList.remove('active'));
    
    btn.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

/* ==========================================================================
   Layers Inspector List Pane
   ========================================================================== */
function renderLayersList() {
  const container = document.getElementById('layers-list-container');
  const activeDoc = getActiveDocument();
  
  if (activeDoc.elements.length === 0) {
    container.innerHTML = `<div class="no-layers">No elements on canvas</div>`;
    return;
  }
  
  container.innerHTML = '';
  
  // Draw layers in reverse stack order (Top elements appear on top of list)
  const reversedElements = [...activeDoc.elements].reverse();
  reversedElements.forEach(element => {
    const row = document.createElement('div');
    row.className = `layer-item ${state.selectedElementId === element.id ? 'selected' : ''}`;
    
    let label = element.content || element.stickerType || element.shapeType || 'Element';
    if (label.length > 20) label = label.substring(0, 17) + '...';
    
    row.innerHTML = `
      <div class="layer-left-info">
        <span class="layer-type-indicator">${element.type}</span>
        <span>${label}</span>
      </div>
      <div class="layer-actions">
        <button class="layer-btn btn-up" title="Move Up">▲</button>
        <button class="layer-btn btn-down" title="Move Down">▼</button>
      </div>
    `;
    
    row.addEventListener('click', (e) => {
      if (e.target.classList.contains('layer-btn')) return;
      state.selectedElementId = element.id;
      renderCanvas();
    });
    
    row.querySelector('.btn-up').addEventListener('click', (e) => {
      e.stopPropagation();
      saveState();
      moveElementLayer(element.id, 1);
    });
    
    row.querySelector('.btn-down').addEventListener('click', (e) => {
      e.stopPropagation();
      saveState();
      moveElementLayer(element.id, -1);
    });
    
    container.appendChild(row);
  });
}

function moveElementLayer(elId, direction) {
  const activeDoc = getActiveDocument();
  const idx = activeDoc.elements.findIndex(el => el.id === elId);
  if (idx === -1) return;
  
  const targetIdx = idx + direction;
  if (targetIdx < 0 || targetIdx >= activeDoc.elements.length) return;
  
  // Swap positions in array
  const temp = activeDoc.elements[idx];
  activeDoc.elements[idx] = activeDoc.elements[targetIdx];
  activeDoc.elements[targetIdx] = temp;
  
  renderCanvas();
  showToast("Reordered layers", "success");
}

/* ==========================================================================
   Inspector Fields Control Binding
   ========================================================================== */
function populateInspectorFields() {
  const activeDoc = getActiveDocument();
  const selectedEl = activeDoc.elements.find(el => el.id === state.selectedElementId);
  
  // Hide all sections initially
  DOMElements.propText.classList.add('hidden');
  DOMElements.propShape.classList.add('hidden');
  DOMElements.sharedPositionActions.classList.add('hidden');
  DOMElements.propCanvas.classList.remove('hidden');
  
  DOMElements.canvasWidthLbl.textContent = state.activeMode === 'presentation' ? '1280px' : '720px';
  DOMElements.canvasHeightLbl.textContent = state.activeMode === 'presentation' ? '720px' : '1280px';
  
  if (state.activeMode === 'presentation') {
    DOMElements.slideDurationInput.value = activeDoc.duration || 5;
    DOMElements.slideTransitionSelect.value = activeDoc.transition || 'fade';
    DOMElements.propCanvas.style.display = 'block';
  } else {
    DOMElements.propCanvas.style.display = 'none'; // hide for single poster
  }
  
  if (!selectedEl) {
    DOMElements.selectedTypeBadge.textContent = "Canvas";
    DOMElements.selectedTypeBadge.style.background = 'rgba(0, 255, 204, 0.08)';
    DOMElements.selectedTypeBadge.style.color = 'var(--accent-cyan)';
    return;
  }
  
  DOMElements.sharedPositionActions.classList.remove('hidden');
  
  if (selectedEl.type === 'text') {
    DOMElements.selectedTypeBadge.textContent = "Typography";
    DOMElements.selectedTypeBadge.style.background = 'rgba(255, 0, 85, 0.08)';
    DOMElements.selectedTypeBadge.style.color = 'var(--accent-pink)';
    
    DOMElements.propText.classList.remove('hidden');
    
    // Bind current text values
    if (DOMElements.textStringEditor) {
      DOMElements.textStringEditor.value = selectedEl.content;
    }
    DOMElements.textFontFamily.value = selectedEl.style.fontFamily;
    DOMElements.textSize.value = selectedEl.style.fontSize;
    DOMElements.textColor.value = selectedEl.style.color;
    DOMElements.textSpacing.value = selectedEl.style.letterSpacing || 0;
    DOMElements.textLineHeight.value = selectedEl.style.lineHeight || 1.2;
    
    DOMElements.btnTextBold.classList.toggle('active', selectedEl.style.fontWeight === '700');
    DOMElements.btnTextItalic.classList.toggle('active', selectedEl.style.fontStyle === 'italic');
    DOMElements.btnTextShadow.classList.toggle('active', selectedEl.style.glow === true);
    
    // Alignments active
    DOMElements.alignLeft.classList.toggle('active', selectedEl.style.textAlign === 'left');
    DOMElements.alignCenter.classList.toggle('active', selectedEl.style.textAlign === 'center');
    DOMElements.alignRight.classList.toggle('active', selectedEl.style.textAlign === 'right');
  } 
  
  else if (selectedEl.type === 'shape' || selectedEl.type === 'sticker') {
    DOMElements.selectedTypeBadge.textContent = selectedEl.type;
    DOMElements.selectedTypeBadge.style.background = 'rgba(122, 0, 255, 0.08)';
    DOMElements.selectedTypeBadge.style.color = 'var(--accent-purple)';
    
    DOMElements.propShape.classList.remove('hidden');
    
    DOMElements.shapeFill.value = selectedEl.style.fill;
    DOMElements.shapeGlow.value = selectedEl.style.glowColor || selectedEl.style.fill;
    DOMElements.shapeEnableGlow.checked = selectedEl.style.glow || false;
    DOMElements.shapeOpacity.value = selectedEl.style.opacity !== undefined ? selectedEl.style.opacity : 100;
    DOMElements.shapeRotation.value = selectedEl.style.rotation || 0;
    
    // If shape, border radius can be adjusted
    const borderWrap = document.querySelector('.border-controls');
    if (selectedEl.type === 'shape' && selectedEl.shapeType !== 'circle') {
      borderWrap.style.display = 'block';
      DOMElements.shapeRadius.value = selectedEl.style.borderRadius || 0;
    } else {
      borderWrap.style.display = 'none';
    }
  }
}

// Map inspector text input modifiers
if (DOMElements.textStringEditor) {
  DOMElements.textStringEditor.addEventListener('input', (e) => {
    const activeDoc = getActiveDocument();
    const selectedEl = activeDoc.elements.find(el => el.id === state.selectedElementId);
    if (selectedEl && selectedEl.type === 'text') {
      selectedEl.content = e.target.value;
      const elDiv = document.getElementById(selectedEl.id);
      if (elDiv) {
        const textSpan = elDiv.querySelector('.canvas-element-text');
        if (textSpan) {
          textSpan.textContent = selectedEl.content;
        }
      }
      syncQRSharingHash();
    }
  });
}

DOMElements.textFontFamily.addEventListener('change', (e) => {
  updateSelectedElementStyle('fontFamily', e.target.value);
});
DOMElements.textSize.addEventListener('input', (e) => {
  updateSelectedElementStyle('fontSize', parseInt(e.target.value) || 12);
});
DOMElements.textColor.addEventListener('input', (e) => {
  updateSelectedElementStyle('color', e.target.value);
});
DOMElements.textSpacing.addEventListener('input', (e) => {
  updateSelectedElementStyle('letterSpacing', parseInt(e.target.value));
});
DOMElements.textLineHeight.addEventListener('input', (e) => {
  updateSelectedElementStyle('lineHeight', parseFloat(e.target.value));
});

DOMElements.btnTextBold.addEventListener('click', () => {
  const activeDoc = getActiveDocument();
  const selectedEl = activeDoc.elements.find(el => el.id === state.selectedElementId);
  if (selectedEl) {
    saveState();
    selectedEl.style.fontWeight = selectedEl.style.fontWeight === '700' ? '400' : '700';
    renderCanvas();
  }
});

DOMElements.btnTextItalic.addEventListener('click', () => {
  const activeDoc = getActiveDocument();
  const selectedEl = activeDoc.elements.find(el => el.id === state.selectedElementId);
  if (selectedEl) {
    saveState();
    selectedEl.style.fontStyle = selectedEl.style.fontStyle === 'italic' ? 'normal' : 'italic';
    renderCanvas();
  }
});

DOMElements.btnTextShadow.addEventListener('click', () => {
  const activeDoc = getActiveDocument();
  const selectedEl = activeDoc.elements.find(el => el.id === state.selectedElementId);
  if (selectedEl) {
    saveState();
    selectedEl.style.glow = !selectedEl.style.glow;
    renderCanvas();
  }
});

document.querySelectorAll('[data-align]').forEach(btn => {
  btn.addEventListener('click', () => {
    saveState();
    updateSelectedElementStyle('textAlign', btn.dataset.align);
  });
});

// Shape inspector inputs mapping
DOMElements.shapeFill.addEventListener('input', (e) => {
  updateSelectedElementStyle('fill', e.target.value);
});
DOMElements.shapeGlow.addEventListener('input', (e) => {
  updateSelectedElementStyle('glowColor', e.target.value);
});
DOMElements.shapeEnableGlow.addEventListener('change', (e) => {
  updateSelectedElementStyle('glow', e.target.checked);
});
DOMElements.shapeOpacity.addEventListener('input', (e) => {
  updateSelectedElementStyle('opacity', parseInt(e.target.value));
});
DOMElements.shapeRotation.addEventListener('input', (e) => {
  updateSelectedElementStyle('rotation', parseInt(e.target.value));
});
DOMElements.shapeRadius.addEventListener('input', (e) => {
  updateSelectedElementStyle('borderRadius', parseInt(e.target.value));
});

// Slide settings panel binding
DOMElements.slideDurationInput.addEventListener('change', (e) => {
  if (state.activeMode === 'presentation') {
    saveState();
    state.slides[state.activeSlideIndex].duration = parseInt(e.target.value) || 5;
  }
});

DOMElements.slideTransitionSelect.addEventListener('change', (e) => {
  if (state.activeMode === 'presentation') {
    saveState();
    state.slides[state.activeSlideIndex].transition = e.target.value;
  }
});

function updateSelectedElementStyle(property, value) {
  const activeDoc = getActiveDocument();
  const selectedEl = activeDoc.elements.find(el => el.id === state.selectedElementId);
  if (selectedEl) {
    selectedEl.style[property] = value;
    renderCanvas();
  }
}

// inspector quick snap buttons positioning
const positionActions = {
  'btn-sh-left': (el, w) => { el.left = 0; },
  'btn-sh-hcenter': (el, w) => { el.left = (w - el.width) / 2; },
  'btn-sh-right': (el, w) => { el.left = w - el.width; },
  'btn-sh-top': (el, w, h) => { el.top = 0; },
  'btn-sh-vcenter': (el, w, h) => { el.top = (h - el.height) / 2; },
  'btn-sh-bottom': (el, w, h) => { el.top = h - el.height; }
};

Object.keys(positionActions).forEach(btnId => {
  document.getElementById(btnId).addEventListener('click', () => {
    const activeDoc = getActiveDocument();
    const el = activeDoc.elements.find(e => e.id === state.selectedElementId);
    if (el) {
      saveState();
      const canvasW = state.activeMode === 'presentation' ? 960 : 450;
      const canvasH = state.activeMode === 'presentation' ? 540 : 800;
      positionActions[btnId](el, canvasW, canvasH);
      renderCanvas();
      sound.playSnap();
      showToast("Aligned element relative to canvas boundaries", "success");
    }
  });
});

/* ==========================================================================
   Slide Deck Footer Actions (Add, Delete, Slide Thumbs)
   ========================================================================== */
function renderSlideThumbs() {
  const container = DOMElements.slidesThumbsContainer;
  container.innerHTML = '';
  
  if (state.activeMode !== 'presentation') return;
  
  state.slides.forEach((slide, index) => {
    const thumb = document.createElement('div');
    thumb.className = `slide-thumb ${index === state.activeSlideIndex ? 'active' : ''}`;
    thumb.dataset.slideIndex = index;
    
    // Inject scaled gradient or solid colors
    const preview = document.createElement('div');
    preview.className = 'thumb-preview';
    if (slide.background.startsWith('linear-gradient')) {
      preview.style.background = slide.background;
    } else if (slide.background.startsWith('http') || slide.background.startsWith('data:image')) {
      preview.style.backgroundImage = `url('${slide.background}')`;
      preview.style.backgroundSize = 'cover';
    } else {
      preview.style.backgroundColor = slide.background;
    }
    
    // Slide Number label
    const num = document.createElement('span');
    num.className = 'thumb-num';
    num.textContent = index + 1;
    
    thumb.appendChild(preview);
    thumb.appendChild(num);
    
    thumb.addEventListener('click', () => {
      sound.playClick();
      state.activeSlideIndex = index;
      state.selectedElementId = null;
      renderSlideThumbs();
      renderCanvas();
    });
    
    container.appendChild(thumb);
  });
}

DOMElements.addSlideBtn.addEventListener('click', () => {
  saveState();
  const nextIndex = state.slides.length;
  
  // Default clean dark background
  const newSlide = {
    background: '#12131C',
    duration: 5,
    transition: 'fade',
    elements: [
      { id: `el-${Date.now()}-t`, type: 'text', textType: 'title', content: `SLIDE ${nextIndex + 1}`, left: 80, top: 200, width: 800, height: 60, style: { fontSize: 48, fontFamily: 'Outfit', color: '#FFFFFF', fontWeight: '800', fontStyle: 'normal', textAlign: 'center', glow: false } }
    ]
  };
  
  state.slides.push(newSlide);
  state.activeSlideIndex = nextIndex;
  state.selectedElementId = null;
  
  renderSlideThumbs();
  renderCanvas();
  showToast("Added new blank presentation slide", "success");
});

/* ==========================================================================
   Document Mode Switcher Presentation / Poster Setup
   ========================================================================== */
function syncModeToggleUI() {
  const isPres = state.activeMode === 'presentation';
  
  DOMElements.modePresentation.classList.toggle('active', isPres);
  DOMElements.modePoster.classList.toggle('active', !isPres);
  
  document.body.classList.toggle('poster-mode-active', !isPres);
  
  if (isPres) {
    DOMElements.slideDeckFooter.classList.remove('hidden');
    DOMElements.canvas.className = 'design-canvas presentation-mode-canvas';
    document.querySelectorAll('.presentation-templates').forEach(e => e.classList.remove('hidden'));
    document.querySelectorAll('.poster-templates').forEach(e => e.classList.add('hidden'));
  } else {
    DOMElements.slideDeckFooter.classList.add('hidden');
    DOMElements.canvas.className = 'design-canvas poster-mode-canvas';
    document.querySelectorAll('.presentation-templates').forEach(e => e.classList.add('hidden'));
    document.querySelectorAll('.poster-templates').forEach(e => e.classList.remove('hidden'));
  }
  
  // Force resize alignment viewport
  state.selectedElementId = null;
  autoScaleCanvas();
}

DOMElements.modePresentation.addEventListener('click', () => {
  if (state.activeMode === 'presentation') return;
  saveState();
  state.activeMode = 'presentation';
  syncModeToggleUI();
  renderSlideThumbs();
  renderCanvas();
  showToast("Switched document profile to Presentation layout", "success");
});

DOMElements.modePoster.addEventListener('click', () => {
  if (state.activeMode === 'poster') return;
  saveState();
  state.activeMode = 'poster';
  syncModeToggleUI();
  renderCanvas();
  showToast("Switched document profile to Vertical Poster format", "success");
});

/* ==========================================================================
   Template Injection Mechanics
   ========================================================================== */
const TemplatesList = {
  'blank-pres': () => {
    state.slides = [
      {
        background: '#12131C',
        duration: 5,
        transition: 'fade',
        elements: []
      }
    ];
    state.activeSlideIndex = 0;
  },
  
  'blank-poster': () => {
    state.poster = {
      background: '#12131C',
      duration: 5,
      transition: 'fade',
      elements: []
    };
  },

  'space-cyber': () => {
    state.slides = [
      {
        background: 'linear-gradient(135deg, #1C0A35, #070311)',
        duration: 5,
        transition: 'fade',
        elements: [
          { id: 't1-e1', type: 'text', textType: 'title', content: 'COSMIC CYBERPUNK', left: 80, top: 120, width: 800, height: 90, style: { fontSize: 72, fontFamily: 'Outfit', color: '#00FFCC', fontWeight: '800', fontStyle: 'normal', textAlign: 'center', glow: true } },
          { id: 't1-e2', type: 'text', textType: 'subtitle', content: 'Design elements built strictly in the future.', left: 230, top: 220, width: 500, height: 40, style: { fontSize: 22, fontFamily: 'Space Grotesk', color: '#FF0055', fontWeight: '500', fontStyle: 'normal', textAlign: 'center', glow: true } },
          { id: 't1-e3', type: 'sticker', stickerType: 'planet', left: 440, top: 290, width: 80, height: 80, style: { fill: '#7A00FF', glow: true, glowColor: '#7A00FF', opacity: 100, rotation: 0 } },
          { id: 't1-e4', type: 'text', textType: 'body', content: 'Welcome to Antigravity design structures.', left: 280, top: 400, width: 400, height: 60, style: { fontSize: 13, fontFamily: 'Inter', color: '#908E9D', fontWeight: '400', fontStyle: 'normal', textAlign: 'center', glow: false } }
        ]
      },
      {
        background: '#09090E',
        duration: 5,
        transition: 'slide-left',
        elements: [
          { id: 't1-e5', type: 'text', textType: 'title', content: 'CORE SPECIFICATIONS', left: 80, top: 80, width: 800, height: 60, style: { fontSize: 44, fontFamily: 'Outfit', color: '#FFFFFF', fontWeight: '800', fontStyle: 'normal', textAlign: 'left', glow: false } },
          { id: 't1-e6', type: 'shape', shapeType: 'rectangle', left: 80, top: 180, width: 380, height: 260, style: { fill: '#12131C', glow: false, glowColor: '#00FFCC', opacity: 100, rotation: 0, borderRadius: 12 } },
          { id: 't1-e7', type: 'text', textType: 'subtitle', content: 'Modular Architecture', left: 110, top: 210, width: 320, height: 30, style: { fontSize: 20, fontFamily: 'Space Grotesk', color: '#00FFCC', fontWeight: '600', fontStyle: 'normal', textAlign: 'left', glow: false } },
          { id: 't1-e8', type: 'text', textType: 'body', content: 'Runs client side entirely. Generates custom QR syncs so you scan the result directly to your physical smartphone screen!', left: 110, top: 260, width: 320, height: 140, style: { fontSize: 13, fontFamily: 'Inter', color: '#908E9D', fontWeight: '400', fontStyle: 'normal', textAlign: 'left', glow: false } }
        ]
      }
    ];
    state.activeSlideIndex = 0;
  },
  
  'minimalist-pitch': () => {
    state.slides = [
      {
        background: '#F4F3EF',
        duration: 5,
        transition: 'fade',
        elements: [
          { id: 't2-e1', type: 'text', textType: 'title', content: 'MINIMAL PITCH', left: 80, top: 180, width: 800, height: 80, style: { fontSize: 60, fontFamily: 'Playfair Display', color: '#111111', fontWeight: '700', fontStyle: 'normal', textAlign: 'center', glow: false } },
          { id: 't2-e2', type: 'shape', shapeType: 'line', left: 380, top: 280, width: 200, height: 2, style: { fill: '#111111', glow: false, opacity: 100, rotation: 0, borderRadius: 0 } },
          { id: 't2-e3', type: 'text', textType: 'subtitle', content: 'A high-end editorial tech design deck', left: 230, top: 310, width: 500, height: 30, style: { fontSize: 16, fontFamily: 'Inter', color: '#555555', fontWeight: '400', fontStyle: 'italic', textAlign: 'center', glow: false } }
        ]
      }
    ];
    state.activeSlideIndex = 0;
  },
  
  'warm-creative': () => {
    state.slides = [
      {
        background: '#1C1212',
        duration: 5,
        transition: 'flip-3d',
        elements: [
          { id: 't3-e1', type: 'text', textType: 'title', content: 'WARM STUDIO', left: 80, top: 140, width: 800, height: 80, style: { fontSize: 64, fontFamily: 'Playfair Display', color: '#E3DEC6', fontWeight: '700', fontStyle: 'italic', textAlign: 'center', glow: false } },
          { id: 't3-e2', type: 'text', textType: 'subtitle', content: 'ELEGANT GRAPHICAL EDITORIALS', left: 230, top: 240, width: 500, height: 30, style: { fontSize: 14, fontFamily: 'Space Grotesk', color: '#C4BCA8', fontWeight: '500', fontStyle: 'normal', textAlign: 'center', glow: false } }
        ]
      }
    ];
    state.activeSlideIndex = 0;
  },

  'neon-party': () => {
    state.poster = {
      background: 'linear-gradient(180deg, #FF0055, #2F0066)',
      duration: 5,
      transition: 'zoom-in',
      elements: [
        { id: 'p1-e1', type: 'text', textType: 'title', content: 'SYNTH PARTY', left: 40, top: 100, width: 370, height: 120, style: { fontSize: 50, fontFamily: 'Outfit', color: '#FFFFFF', fontWeight: '800', fontStyle: 'normal', textAlign: 'center', glow: true } },
        { id: 'p1-e2', type: 'text', textType: 'subtitle', content: 'RETRO FUTURE GRADIENTS', left: 40, top: 220, width: 370, height: 30, style: { fontSize: 15, fontFamily: 'Space Grotesk', color: '#00FFCC', fontWeight: '700', fontStyle: 'normal', textAlign: 'center', glow: true } },
        { id: 'p1-e3', type: 'sticker', stickerType: 'star', left: 185, top: 300, width: 80, height: 80, style: { fill: '#FFE000', glow: true, glowColor: '#FFE000', opacity: 100, rotation: 15 } }
      ]
    };
  },

  'editorial-event': () => {
    state.poster = {
      background: '#EFEFEF',
      duration: 5,
      transition: 'fade',
      elements: [
        { id: 'p2-e1', type: 'text', textType: 'title', content: 'EXPO 2026', left: 40, top: 120, width: 370, height: 60, style: { fontSize: 44, fontFamily: 'Outfit', color: '#111111', fontWeight: '800', fontStyle: 'normal', textAlign: 'center', glow: false } },
        { id: 'p2-e2', type: 'shape', shapeType: 'line', left: 100, top: 200, width: 250, height: 3, style: { fill: '#111111', glow: false, opacity: 100, rotation: 0, borderRadius: 0 } },
        { id: 'p2-e3', type: 'text', textType: 'body', content: 'SWISS TYPOGRAPHY & DESIGN STRUCTURES', left: 40, top: 230, width: 370, height: 40, style: { fontSize: 12, fontFamily: 'Space Grotesk', color: '#444444', fontWeight: '600', fontStyle: 'normal', textAlign: 'center', glow: false } }
      ]
    };
  },

  'neon-quote': () => {
    state.poster = {
      background: 'linear-gradient(135deg, #09090E, #2575FC)',
      duration: 5,
      transition: 'fade',
      elements: [
        { id: 'p3-e1', type: 'text', textType: 'title', content: '"BE SO GOOD\nTHEY CANNOT\nIGNORE YOU"', left: 40, top: 180, width: 370, height: 180, style: { fontSize: 32, fontFamily: 'Space Grotesk', color: '#00FFCC', fontWeight: '800', fontStyle: 'normal', textAlign: 'center', glow: true } }
      ]
    };
  }
};

DOMElements.templateCards.forEach(card => {
  card.addEventListener('click', () => {
    const templateKey = card.dataset.template;
    if (TemplatesList[templateKey]) {
      saveState();
      TemplatesList[templateKey]();
      renderSlideThumbs();
      renderCanvas();
      showToast(`Injected template layout successfully!`, "success");
    }
  });
});

/* ==========================================================================
   Physical Device Bridge: Real-Time URL Hash Compression & Sync
   ========================================================================== */
function syncQRSharingHash() {
  try {
    // Standard compact base64 packing state to avoid breaking QR lengths
    const dataObj = {
      m: state.activeMode,
      n: DOMElements.documentName.value,
      s: state.slides.map(s => ({
        b: s.background,
        d: s.duration,
        t: s.transition,
        e: s.elements.map(e => ({
          i: e.id,
          y: e.type,
          st: e.stickerType,
          sh: e.shapeType,
          c: e.content,
          l: e.left,
          t: e.top,
          w: e.width,
          h: e.height,
          sty: e.style
        }))
      })),
      p: {
        b: state.poster.background,
        d: state.poster.duration,
        t: state.poster.transition,
        e: state.poster.elements.map(e => ({
          i: e.id,
          y: e.type,
          st: e.stickerType,
          sh: e.shapeType,
          c: e.content,
          l: e.left,
          t: e.top,
          w: e.width,
          h: e.height,
          sty: e.style
        }))
      }
    };

    const jsonStr = JSON.stringify(dataObj);
    // Base64 encode safe url formatting
    const packedHash = btoa(unescape(encodeURIComponent(jsonStr)));
    
    // Set actual real sync browser link
    const syncLink = `${window.location.origin}${window.location.pathname}#p=${packedHash}`;
    
    DOMElements.shareCopyUrl.value = syncLink;
    
    // Re-draw client QR code canvas instantly
    if (DOMElements.qrContainer) {
      DOMElements.qrContainer.innerHTML = '';
      if (typeof QRCode !== 'undefined') {
        new QRCode(DOMElements.qrContainer, {
          text: syncLink,
          width: 140,
          height: 140,
          colorDark : "#0a0b10",
          colorLight : "#ffffff",
          correctLevel : QRCode.CorrectLevel.M
        });
      } else {
        console.warn("QRCode library is not loaded globally.");
      }
    }
  } catch (err) {
    console.error("QR pack error", err);
  }
}

// Scan URL Hash parser on initialization (so the physical phone actually renders it!)
function parseIncomingHashSharing() {
  const hash = window.location.hash;
  if (!hash.startsWith('#p=')) return;
  
  try {
    const rawBase64 = hash.split('#p=')[1];
    const decodedJson = decodeURIComponent(escape(atob(rawBase64)));
    const data = JSON.parse(decodedJson);
    
    // De-serialize state back
    state.activeMode = data.m;
    DOMElements.documentName.value = data.n;
    
    if (data.m === 'presentation') {
      state.slides = data.s.map(s => ({
        background: s.b,
        duration: s.d,
        transition: s.t,
        elements: s.e.map(e => ({
          id: e.i,
          type: e.y,
          stickerType: e.st,
          shapeType: e.sh,
          content: e.c,
          left: e.l,
          top: e.t,
          width: e.w,
          height: e.h,
          style: e.sty
        }))
      }));
    } else {
      state.poster = {
        background: data.p.b,
        duration: data.p.d,
        transition: data.p.t,
        elements: data.p.e.map(e => ({
          id: e.i,
          type: e.y,
          stickerType: e.st,
          shapeType: e.sh,
          content: e.c,
          left: e.l,
          top: e.t,
          width: e.w,
          height: e.h,
          style: e.sty
        }))
      };
    }
    
    syncModeToggleUI();
    renderSlideThumbs();
    renderCanvas();
    showToast("Live presentation synchronization successful!", "success");
    
    // Clear hash to prevent annoying URL loops
    window.history.replaceState(null, null, ' ');
  } catch (err) {
    console.error("Parse hash sync failed", err);
    showToast("Linked sync data parse error", "error");
  }
}

// Bind QR sharing hooks
DOMElements.shareBtn.addEventListener('click', () => {
  sound.playSwoosh();
  DOMElements.shareModal.classList.remove('hidden');
  syncQRSharingHash();
});

DOMElements.closeShareModalBtn.addEventListener('click', () => {
  sound.playClick();
  DOMElements.shareModal.classList.add('hidden');
});

DOMElements.shareModal.addEventListener('click', (e) => {
  if (e.target === DOMElements.shareModal) {
    DOMElements.shareModal.classList.add('hidden');
  }
});

// Copy URL link action
DOMElements.btnCopyUrl.addEventListener('click', () => {
  DOMElements.shareCopyUrl.select();
  navigator.clipboard.writeText(DOMElements.shareCopyUrl.value);
  showToast("Link copied to clipboard!", "success");
});

// Modal switch phone/email tab panels
DOMElements.shareTabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.shareTarget;
    
    DOMElements.shareTabButtons.forEach(tb => tb.classList.remove('active'));
    DOMElements.shareTabPanes.forEach(tp => tp.classList.remove('active'));
    
    btn.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

/* ==========================================================================
   Smartphone iOS Simulator Mechanics (Highly Animated!)
   ========================================================================== */
DOMElements.triggerSmsBtn.addEventListener('click', () => {
  const phone = DOMElements.phoneInput.value.trim() || 'Your Friend';
  const customSmsText = DOMElements.smsTextArea.value;
  
  // Close sharing modal
  DOMElements.shareModal.classList.add('hidden');
  
  // Launch phone overlay slide-in
  sound.playSwoosh();
  DOMElements.phoneOverlay.classList.remove('hidden');
  
  // Reset apps lock screen configurations
  DOMElements.phoneLockScreen.classList.add('active');
  DOMElements.phoneChatApp.classList.add('hidden');
  DOMElements.phoneViewerApp.classList.add('hidden');
  DOMElements.pushNotification.classList.add('hidden');
  
  // Render current time in iOS clock formats
  updateLockScreenClock();
  
  // Trigger incoming message chiming simulation after delay
  setTimeout(() => {
    sound.playChime();
    
    document.getElementById('push-sms-sender').textContent = "PresenTato Design Partner";
    document.getElementById('push-sms-excerpt').textContent = customSmsText;
    
    DOMElements.pushNotification.classList.remove('hidden');
    
    // Wire up push notification unlock trigger
    DOMElements.pushNotification.onclick = () => {
      unlockSimulatedPhoneToChat(phone, customSmsText);
    };
  }, 1500);
});

DOMElements.phoneUnlockBtn.addEventListener('click', () => {
  const phone = DOMElements.phoneInput.value.trim();
  const customSmsText = DOMElements.smsTextArea.value;
  unlockSimulatedPhoneToChat(phone, customSmsText);
});

function unlockSimulatedPhoneToChat(senderName, smsBodyText) {
  sound.playClick();
  
  DOMElements.phoneLockScreen.classList.remove('active');
  DOMElements.phoneChatApp.classList.remove('hidden');
  
  // Populate chat thread mockup bubbles
  const container = DOMElements.chatContainer;
  container.innerHTML = `
    <div class="chat-date-stamp">Today, ${DOMElements.lockTimeLbl.textContent}</div>
    <div class="chat-bubble recipient">Hey! Let's work on that new presentation deck together. Send me the link.</div>
    <div class="chat-bubble sender">
      ${smsBodyText}
      <span class="sms-link" id="simulated-sms-url-link">presentato.io/s/6fd82c1</span>
    </div>
  `;
  
  // Click simulated SMS link triggers scale mobile player
  document.getElementById('simulated-sms-url-link').addEventListener('click', () => {
    sound.playSwoosh();
    DOMElements.phoneChatApp.classList.add('hidden');
    DOMElements.phoneViewerApp.classList.remove('hidden');
    
    // Fit canvas objects into smartphone viewport width
    fitPresentationToSmartphone();
  });
}

function fitPresentationToSmartphone() {
  const holder = DOMElements.phoneViewerSlide;
  holder.innerHTML = '';
  
  // Clone current editor canvas content
  const canvasClone = DOMElements.canvas.cloneNode(true);
  canvasClone.removeAttribute('id');
  canvasClone.className = 'design-canvas';
  
  // Remove guide overlays and handles
  canvasClone.querySelectorAll('#canvas-grid-guidelines, .resize-handle').forEach(el => el.remove());
  
  holder.appendChild(canvasClone);
  
  // Scale calculus matching iPhone width boundary limit (300px aspect responsive scale)
  const isPres = state.activeMode === 'presentation';
  const origW = isPres ? 960 : 450;
  const scale = 276 / origW; // iPhone display inset bounds fit
  
  canvasClone.style.transform = `scale(${scale})`;
  
  // Simple simulator slider slide indices indicators
  const activeDoc = getActiveDocument();
  if (state.activeMode === 'presentation') {
    DOMElements.phoneViewerSlideIndicator.textContent = `${state.activeSlideIndex + 1} / ${state.slides.length}`;
    document.querySelectorAll('.phone-viewer-controls button').forEach(b => b.style.display = 'block');
  } else {
    DOMElements.phoneViewerSlideIndicator.textContent = `Poster View`;
    document.querySelectorAll('.phone-viewer-controls button').forEach(b => b.style.display = 'none');
  }
}

// Simulated smartphone canvas navigation triggers
DOMElements.phoneViewerPrev.addEventListener('click', () => {
  if (state.activeSlideIndex > 0) {
    sound.playClick();
    state.activeSlideIndex--;
    fitPresentationToSmartphone();
    renderSlideThumbs();
    renderCanvas();
  }
});

DOMElements.phoneViewerNext.addEventListener('click', () => {
  if (state.activeSlideIndex < state.slides.length - 1) {
    sound.playClick();
    state.activeSlideIndex++;
    fitPresentationToSmartphone();
    renderSlideThumbs();
    renderCanvas();
  }
});

DOMElements.viewerCloseBtn.addEventListener('click', () => {
  DOMElements.phoneViewerApp.classList.add('hidden');
  DOMElements.phoneChatApp.classList.remove('hidden');
});

DOMElements.closePhoneSimBtn.addEventListener('click', () => {
  sound.playSwoosh();
  DOMElements.phoneOverlay.classList.add('hidden');
});

// Quick Clock locks updates
function updateLockScreenClock() {
  const now = new Date();
  let hr = now.getHours();
  let min = now.getMinutes();
  const ampm = hr >= 12 ? 'PM' : 'AM';
  hr = hr % 12;
  hr = hr ? hr : 12; // 0 hr becomes 12
  min = min < 10 ? '0'+min : min;
  
  DOMElements.lockTimeLbl.textContent = `${hr}:${min} ${ampm}`;
  
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  
  DOMElements.lockDateLbl.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}

/* ==========================================================================
   Desktop Email Client Simulator Operations
   ========================================================================== */
DOMElements.triggerEmailBtn.addEventListener('click', () => {
  const emailAddr = DOMElements.emailInput.value.trim() || 'sara@domain.com';
  const customSubject = DOMElements.emailSubjectInput.value;
  const customMsg = DOMElements.emailMsgArea.value;
  const shareUrlVal = DOMElements.shareCopyUrl.value;
  
  DOMElements.shareModal.classList.add('hidden');
  
  // 1. Open real default browser/system email client (mailto redirect!)
  const realMailtoUrl = `mailto:${encodeURIComponent(emailAddr)}?subject=${encodeURIComponent(customSubject)}&body=${encodeURIComponent(customMsg + "\n\nExplore Live Design: " + shareUrlVal)}`;
  window.open(realMailtoUrl, '_blank');
  
  // 2. Synthesize launch swoosh
  sound.playSwoosh();
  DOMElements.emailOverlay.classList.remove('hidden');
  
  // 3. Dispatch real server-side email through Nodemailer API endpoint!
  showToast("Sending email campaign. Please wait...", "success");
  
  fetch('/api/send-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: emailAddr,
      subject: customSubject,
      message: customMsg,
      shareUrl: shareUrlVal
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      showToast("Email dispatched successfully via Node SMTP!", "success");
      console.log("Email Sandbox link:", data.previewUrl);
      setTimeout(() => {
        window.open(data.previewUrl, '_blank');
      }, 1000);
    } else {
      showToast("Nodemailer sandbox error occurred.", "error");
    }
  })
  .catch(err => {
    console.error("Email send network error", err);
  });
  
  // Push custom mock email record into mailbox db
  const newEmail = {
    id: `mail-${Date.now()}`,
    sender: "PresenTato Team Collaborator",
    email: "partner@presentato.io",
    recipient: emailAddr,
    subject: customSubject,
    message: customMsg,
    timestamp: "Just Now",
    unread: true
  };
  
  mockReceivedEmails.unshift(newEmail);
  
  renderInboxThreads();
  openSimulatedEmailReadingPane(newEmail);
});

function renderInboxThreads() {
  const list = DOMElements.threadsList;
  list.innerHTML = '';
  
  let unreadCount = 0;
  
  mockReceivedEmails.forEach(mail => {
    if (mail.unread) unreadCount++;
    
    const row = document.createElement('div');
    row.className = `mail-thread-item ${mail.unread ? 'unread' : ''}`;
    row.dataset.mailId = mail.id;
    
    row.innerHTML = `
      <div class="thread-top">
        <span class="thread-sender">${mail.sender}</span>
        <span class="thread-date">${mail.timestamp}</span>
      </div>
      <div class="thread-subject">${mail.subject}</div>
      <div class="thread-excerpt">${mail.message}</div>
    `;
    
    row.addEventListener('click', () => {
      sound.playClick();
      mail.unread = false;
      document.querySelectorAll('.mail-thread-item').forEach(m => m.classList.remove('selected'));
      row.classList.add('selected');
      row.classList.remove('unread');
      openSimulatedEmailReadingPane(mail);
      renderInboxThreads(); // update badge counts
    });
    
    list.appendChild(row);
  });
  
  DOMElements.emailUnreadBadge.textContent = unreadCount;
  DOMElements.emailUnreadBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
}

function openSimulatedEmailReadingPane(mail) {
  const container = DOMElements.emailReadingPane;
  
  container.innerHTML = `
    <div class="mail-view-container">
      <div class="mail-view-header">
        <h2 class="mail-view-subject">${mail.subject}</h2>
        <div class="mail-view-metadata">
          <div class="mail-sender-avatar">PT</div>
          <div class="mail-sender-details">
            <span class="sender-name">${mail.sender}</span>
            <span class="sender-email">To: ${mail.recipient}</span>
          </div>
          <span class="mail-timestamp">Today, 03:42 PM</span>
        </div>
      </div>
      
      <div class="mail-html-body">
        <div class="email-branded-header">
          <svg viewBox="0 0 24 24" width="22" height="22" style="color: #7A00FF;"><rect x="2" y="2" width="20" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 17v5M8 22h8" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>
          <span>Presen<b>Tato</b> Design invite</span>
        </div>
        
        <p style="margin-bottom: 12px; font-weight: 600;">Hi design partner,</p>
        <p style="margin-bottom: 16px; color: #4A4A4A;">${mail.message.replace(/\n/g, '<br>')}</p>
        
        <div class="email-preview-thumbnail-box">
          <div id="email-inset-canvas-holder"></div>
        </div>
        
        <div class="email-actions-buttons-container">
          <a class="btn-email-action" id="btn-email-open-live">Explore Live Presentation Player</a>
          <a class="btn-email-action secondary" id="btn-email-download-file">Download PNG Slide</a>
        </div>
      </div>
    </div>
  `;
  
  // Fit miniature slide scale inside email mockup body
  setTimeout(() => {
    const holder = document.getElementById('email-inset-canvas-holder');
    if (!holder) return;
    
    const canvasClone = DOMElements.canvas.cloneNode(true);
    canvasClone.removeAttribute('id');
    canvasClone.className = 'design-canvas';
    canvasClone.querySelectorAll('#canvas-grid-guidelines, .resize-handle').forEach(el => el.remove());
    holder.appendChild(canvasClone);
    
    const origW = state.activeMode === 'presentation' ? 960 : 450;
    const scale = 360 / origW; // scaled bounds fit
    canvasClone.style.transform = `scale(${scale})`;
    canvasClone.style.margin = '0 auto';
    
    // Wire email mockup buttons
    document.getElementById('btn-email-open-live').addEventListener('click', () => {
      DOMElements.emailOverlay.classList.add('hidden');
      DOMElements.presentBtn.click(); // Launch fullscreen presenter view
    });
    
    document.getElementById('btn-email-download-file').addEventListener('click', () => {
      DOMElements.exportBtn.click(); // trigger PNG render
    });
  }, 100);
}

DOMElements.closeEmailSimBtn.addEventListener('click', () => {
  sound.playSwoosh();
  DOMElements.emailOverlay.classList.add('hidden');
});

/* ==========================================================================
   Presenter Mode Viewport & Carousel Operations
   ========================================================================== */
let presenterActiveSlide = 0;
let presenterTimerInterval = null;

DOMElements.presentBtn.addEventListener('click', () => {
  sound.playSwoosh();
  
  presenterActiveSlide = state.activeMode === 'presentation' ? state.activeSlideIndex : 0;
  DOMElements.presenterOverlay.classList.remove('hidden');
  
  // Inject Title Info
  DOMElements.presDocTitle.textContent = DOMElements.documentName.value || 'Poster Presentation';
  
  // Set up presenter viewer timer
  let elapsedSec = 0;
  DOMElements.presTimer.textContent = '00:00';
  
  clearInterval(presenterTimerInterval);
  presenterTimerInterval = setInterval(() => {
    elapsedSec++;
    const min = Math.floor(elapsedSec / 60).toString().padStart(2, '0');
    const sec = (elapsedSec % 60).toString().padStart(2, '0');
    DOMElements.presTimer.textContent = `${min}:${sec}`;
  }, 1000);
  
  renderPresenterActiveSlide();
});

function renderPresenterActiveSlide() {
  const frame = DOMElements.presenterFrame;
  frame.innerHTML = '';
  
  const isPres = state.activeMode === 'presentation';
  const activeDoc = isPres ? state.slides[presenterActiveSlide] : state.poster;
  
  // Update indicator details
  if (isPres) {
    DOMElements.presIndicator.textContent = `Slide ${presenterActiveSlide + 1} of ${state.slides.length}`;
    document.querySelectorAll('.presenter-nav-buttons').forEach(e => e.style.display = 'flex');
  } else {
    DOMElements.presIndicator.textContent = `Vertical Poster`;
    document.querySelectorAll('.presenter-nav-buttons').forEach(e => e.style.display = 'none');
  }
  
  // Create completely styled isolated canvas scale to window height
  const slideCanvas = document.createElement('div');
  slideCanvas.className = 'design-canvas';
  
  // Bind Background
  if (activeDoc.background.startsWith('linear-gradient')) {
    slideCanvas.style.background = activeDoc.background;
  } else if (activeDoc.background.startsWith('http') || activeDoc.background.startsWith('data:image')) {
    slideCanvas.style.backgroundImage = `url('${activeDoc.background}')`;
    slideCanvas.style.backgroundSize = 'cover';
    slideCanvas.style.backgroundPosition = 'center';
  } else {
    slideCanvas.style.background = activeDoc.background;
  }
  
  // Scale to fit window screen calculations
  const canvasW = state.activeMode === 'presentation' ? 960 : 450;
  const canvasH = state.activeMode === 'presentation' ? 540 : 800;
  
  slideCanvas.style.width = `${canvasW}px`;
  slideCanvas.style.height = `${canvasH}px`;
  
  const scaleX = (window.innerWidth - 80) / canvasW;
  const scaleY = (window.innerHeight - 180) / canvasH;
  const scale = Math.min(scaleX, scaleY, 1.8);
  
  slideCanvas.style.transform = `scale(${scale})`;
  
  // Inject and draw isolated slide elements
  activeDoc.elements.forEach(el => {
    const elDiv = document.createElement('div');
    elDiv.className = 'canvas-element';
    elDiv.style.left = `${el.left}px`;
    elDiv.style.top = `${el.top}px`;
    elDiv.style.width = `${el.width}px`;
    elDiv.style.height = `${el.height}px`;
    
    if (el.style.glow) {
      if (el.type === 'text') {
        elDiv.style.textShadow = `0 0 15px ${el.style.color}`;
      } else {
        elDiv.style.filter = `drop-shadow(0 0 15px ${el.style.glowColor || el.style.fill})`;
      }
    }
    
    if (el.style.opacity !== undefined) {
      elDiv.style.opacity = el.style.opacity / 100;
    }
    
    if (el.style.rotation) {
      elDiv.style.transform = `rotate(${el.style.rotation}deg)`;
    }
    
    if (el.type === 'text') {
      const textSpan = document.createElement('span');
      textSpan.className = 'canvas-element-text';
      textSpan.textContent = el.content;
      textSpan.style.fontFamily = el.style.fontFamily;
      textSpan.style.fontSize = `${el.style.fontSize}px`;
      textSpan.style.color = el.style.color;
      textSpan.style.fontWeight = el.style.fontWeight;
      textSpan.style.fontStyle = el.style.fontStyle;
      textSpan.style.textAlign = el.style.textAlign;
      textSpan.style.letterSpacing = `${el.style.letterSpacing || 0}px`;
      textSpan.style.lineHeight = el.style.lineHeight || 1.2;
      elDiv.appendChild(textSpan);
    } 
    
    else if (el.type === 'shape') {
      const shapeContainer = document.createElement('div');
      shapeContainer.className = 'canvas-element-shape';
      let svgContent = '';
      if (el.shapeType === 'rectangle' || el.shapeType === 'badge') {
        const rx = el.shapeType === 'badge' ? el.height / 2 : (el.style.borderRadius || 0);
        svgContent = `<svg viewBox="0 0 ${el.width} ${el.height}" width="100%" height="100%"><rect x="0" y="0" width="${el.width}" height="${el.height}" rx="${rx}" fill="${el.style.fill}"/></svg>`;
      } else if (el.shapeType === 'circle') {
        const radius = Math.min(el.width, el.height) / 2;
        svgContent = `<svg viewBox="0 0 ${el.width} ${el.height}" width="100%" height="100%"><circle cx="${el.width / 2}" cy="${el.height / 2}" r="${radius}" fill="${el.style.fill}"/></svg>`;
      }
      shapeContainer.innerHTML = svgContent;
      elDiv.appendChild(shapeContainer);
    }
    
    else if (el.type === 'sticker') {
      const shapeContainer = document.createElement('div');
      shapeContainer.className = 'canvas-element-shape';
      let svgContent = '';
      if (el.stickerType === 'star') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="${el.style.fill}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      } else if (el.stickerType === 'arrow') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="${el.style.fill}"><path d="M12 2l10 10-10 10v-6H2V8h10V2z"/></svg>`;
      } else if (el.stickerType === 'heart') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="${el.style.fill}"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      } else if (el.stickerType === 'planet') {
        svgContent = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="${el.style.fill}" stroke-width="2"><circle cx="12" cy="12" r="6" fill="${el.style.fill}"/><ellipse cx="12" cy="12" rx="10" ry="3" transform="rotate(-20 12 12)" stroke="${el.style.fill}"/></svg>`;
      }
      shapeContainer.innerHTML = svgContent;
      elDiv.appendChild(shapeContainer);
    } else if (el.type === 'image') {
      const imgContainer = document.createElement('div');
      imgContainer.className = 'canvas-element-shape';
      const img = document.createElement('img');
      img.src = el.src;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.style.borderRadius = `${el.style.borderRadius || 0}px`;
      imgContainer.appendChild(img);
      elDiv.appendChild(imgContainer);
    }
    
    slideCanvas.appendChild(elDiv);
  });
  
  // Transition class application animations trigger
  const transClass = activeDoc.transition ? `transition-${activeDoc.transition}` : 'transition-fade';
  slideCanvas.classList.add(transClass);
  frame.appendChild(slideCanvas);
  
  // Request requestAnimationFrame double loop to flush CSS layout styles
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      slideCanvas.classList.add('transition-active');
    });
  });
}

// Presenter Controls click mapping
DOMElements.presPrevBtn.addEventListener('click', () => {
  if (state.activeMode === 'presentation' && presenterActiveSlide > 0) {
    sound.playClick();
    presenterActiveSlide--;
    renderPresenterActiveSlide();
  }
});

DOMElements.presNextBtn.addEventListener('click', () => {
  if (state.activeMode === 'presentation' && presenterActiveSlide < state.slides.length - 1) {
    sound.playClick();
    presenterActiveSlide++;
    renderPresenterActiveSlide();
  }
});

DOMElements.closePresenterBtn.addEventListener('click', () => {
  sound.playSwoosh();
  DOMElements.presenterOverlay.classList.add('hidden');
  clearInterval(presenterTimerInterval);
});

// Keyboard controls navigation inside presenter overlay
document.addEventListener('keydown', (e) => {
  if (DOMElements.presenterOverlay.classList.contains('hidden')) return;
  
  if (e.key === 'ArrowRight' || e.key === 'Space') {
    DOMElements.presNextBtn.click();
  } else if (e.key === 'ArrowLeft') {
    DOMElements.presPrevBtn.click();
  } else if (e.key === 'Escape') {
    DOMElements.closePresenterBtn.click();
  }
});

/* ==========================================================================
   Image Export (High Fidelity html2canvas Rendering)
   ========================================================================== */
DOMElements.exportBtn.addEventListener('click', () => {
  sound.playClick();
  showToast("Rendering design to image file. Please wait...", "success");
  
  // Temporarily clear snap guide lines for render clean bounds
  const guidelines = document.getElementById('canvas-grid-guidelines');
  if (guidelines) guidelines.style.display = 'none';
  
  const canvasElement = DOMElements.canvas;
  
  const performRender = (useCorsOpt) => {
    html2canvas(canvasElement, {
      useCORS: useCorsOpt,
      scale: 1.5, // 1.5x resolution to avoid canvas memory limits in browser
      backgroundColor: null,
      logging: false
    }).then(canvas => {
      if (guidelines) guidelines.style.display = 'block';
      
      const link = document.createElement('a');
      const docTitle = DOMElements.documentName.value.replace(/\s+/g, '_') || 'My_Design';
      
      link.download = `${docTitle}_${state.activeMode === 'presentation' ? 'slide_' + (state.activeSlideIndex + 1) : 'poster'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      
      showToast("PNG exported successfully!", "success");
    }).catch(err => {
      console.warn("PNG html2canvas failed with CORS option:", useCorsOpt, err);
      if (useCorsOpt) {
        // Fallback without CORS to bypass cross-origin restrictions
        performRender(false);
      } else {
        if (guidelines) guidelines.style.display = 'block';
        showToast("Canvas render failed due to resource permissions", "error");
      }
    });
  };
  
  performRender(true);
});

/* ==========================================================================
   Application Boot Loader & Sync
   ========================================================================== */
function autoScaleCanvas() {
  const isPres = state.activeMode === 'presentation';
  const canvasW = isPres ? 960 : 450;
  const canvasH = isPres ? 540 : 800;
  
  const viewW = DOMElements.viewport.clientWidth;
  const viewH = DOMElements.viewport.clientHeight;
  
  const scaleX = (viewW - 40) / canvasW;
  const scaleY = (viewH - 40) / canvasH;
  const scale = Math.min(scaleX, scaleY, 1);
  
  state.currentScale = scale;
  
  DOMElements.canvas.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', autoScaleCanvas);

// IMAGE CLIPBOARD PASTE EVENT LISTENER
window.addEventListener('paste', (e) => {
  // Capture clipboard file objects
  const items = (e.clipboardData || e.originalEvent.clipboardData).items;
  for (let index in items) {
    const item = items[index];
    if (item.kind === 'file' && item.type.startsWith('image/')) {
      const blob = item.getAsFile();
      const reader = new FileReader();
      reader.onload = (event) => {
        injectPastedImageElement(event.target.result);
      };
      reader.readAsDataURL(blob);
    }
  }
});

// File uploader triggers mapping
if (DOMElements.btnUploadImg) {
  DOMElements.btnUploadImg.addEventListener('click', () => {
    DOMElements.fileImgUploader.click();
  });
}

if (DOMElements.fileImgUploader) {
  DOMElements.fileImgUploader.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        injectPastedImageElement(event.target.result);
      };
      reader.readAsDataURL(file);
      DOMElements.fileImgUploader.value = ''; // Reset
    }
  });
}

if (DOMElements.btnUploadBg) {
  DOMElements.btnUploadBg.addEventListener('click', () => {
    DOMElements.fileBgUploader.click();
  });
}

if (DOMElements.fileBgUploader) {
  DOMElements.fileBgUploader.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateBackgroundState(event.target.result);
      };
      reader.readAsDataURL(file);
      DOMElements.fileBgUploader.value = ''; // Reset
    }
  });
}

function injectPastedImageElement(srcData) {
  saveState();
  const newEl = {
    id: `el-img-${Date.now()}`,
    type: 'image',
    src: srcData,
    left: 150,
    top: 150,
    width: 250,
    height: 200,
    style: {
      glow: false,
      glowColor: '#FFFFFF',
      opacity: 100,
      rotation: 0,
      borderRadius: 8
    }
  };
  getActiveDocument().elements.push(newEl);
  state.selectedElementId = newEl.id;
  renderCanvas();
  showToast("Custom image element injected!", "success");
}

window.addEventListener('DOMContentLoaded', () => {
  // Sync basic document modes styling
  syncModeToggleUI();
  
  // Render slide items
  renderSlideThumbs();
  
  // Initialize workspace objects draw
  renderCanvas();
  
  // Fit viewport scaling
  autoScaleCanvas();
  
  // Check shared payload hash URL
  parseIncomingHashSharing();
  
  // Initialize AI TatoAI Co-pilot Chatbot
  initChatbotEngine();
});

// Update Lock Screen watch every second
setInterval(() => {
  if (!DOMElements.phoneOverlay.classList.contains('hidden')) {
    updateLockScreenClock();
  }
}, 1000);

// Export dropdown event wiring
if (DOMElements.exportDropdownBtn) {
  DOMElements.exportDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.playClick();
    DOMElements.exportDropdownMenu.classList.toggle('hidden');
  });
}

document.addEventListener('click', () => {
  if (DOMElements.exportDropdownMenu && !DOMElements.exportDropdownMenu.classList.contains('hidden')) {
    DOMElements.exportDropdownMenu.classList.add('hidden');
  }
});

if (DOMElements.exportPdfBtn) {
  DOMElements.exportPdfBtn.addEventListener('click', () => {
    sound.playClick();
    exportToPDF();
  });
}

if (DOMElements.exportPptxBtn) {
  DOMElements.exportPptxBtn.addEventListener('click', () => {
    sound.playClick();
    exportToPPTX();
  });
}

/* ==========================================================================
   High Fidelity Multi-Page PDF & PPTX Exports
   ========================================================================== */

async function exportToPDF() {
  const originalIndex = state.activeSlideIndex;
  const isPres = state.activeMode === 'presentation';
  const totalPages = isPres ? state.slides.length : 1;
  
  showToast("Generating PDF presentation. Please wait...", "success");
  
  // Hide guidelines
  const guidelines = document.getElementById('canvas-grid-guidelines');
  if (guidelines) guidelines.style.display = 'none';
  // Clear selection
  state.selectedElementId = null;
  renderCanvas();
  
  const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
  if (!jsPDFClass) {
    showToast("jsPDF library not fully loaded yet. Please wait.", "error");
    if (guidelines) guidelines.style.display = 'block';
    return;
  }
  const pdf = new jsPDFClass({
    orientation: isPres ? 'landscape' : 'portrait',
    unit: 'px',
    format: isPres ? [960, 540] : [450, 800]
  });
  
  try {
    for (let i = 0; i < totalPages; i++) {
      if (isPres) {
        state.activeSlideIndex = i;
        renderCanvas();
        await new Promise(resolve => setTimeout(resolve, 150));
      }
      
      const canvasElement = DOMElements.canvas;
      
      let canvasSnap;
      try {
        canvasSnap = await html2canvas(canvasElement, {
          useCORS: true,
          scale: 1.5, // 1.5x resolution to bypass memory limits in browsers
          backgroundColor: null,
          logging: false
        });
      } catch (canvasCorsErr) {
        console.warn("html2canvas PDF CORS snapshot failed, falling back to without-CORS:", canvasCorsErr);
        canvasSnap = await html2canvas(canvasElement, {
          useCORS: false,
          scale: 1.5,
          backgroundColor: null,
          logging: false
        });
      }
      
      const imgData = canvasSnap.toDataURL('image/png');
      
      if (i > 0) {
        pdf.addPage(isPres ? [960, 540] : [450, 800], isPres ? 'landscape' : 'portrait');
      }
      pdf.addImage(imgData, 'PNG', 0, 0, isPres ? 960 : 450, isPres ? 540 : 800);
    }
    
    const docTitle = DOMElements.documentName.value.replace(/\s+/g, '_') || 'My_Presentation';
    pdf.save(`${docTitle}.pdf`);
    showToast("PDF exported successfully!", "success");
  } catch (err) {
    console.error("PDF export failure", err);
    showToast("PDF generation failed", "error");
  } finally {
    // Restore guidelines and state
    if (guidelines) guidelines.style.display = 'block';
    if (isPres) {
      state.activeSlideIndex = originalIndex;
      renderCanvas();
      renderSlideThumbs();
    }
  }
}

function exportToPPTX() {
  showToast("Generating native PPTX slides. Please wait...", "success");
  
  const PPTXClass = window.PptxGenJS || window.pptxgenjs || window.pptxgen;
  if (!PPTXClass) {
    showToast("PptxGenJS library not fully loaded yet. Please wait.", "error");
    return;
  }
  
  try {
    const pptx = new PPTXClass();
    const isPres = state.activeMode === 'presentation';
    
    if (isPres) {
      pptx.layout = 'LAYOUT_16x9';
    } else {
      pptx.defineLayout({ name: 'POSTER_9_16', width: 4.6875, height: 8.3333 });
      pptx.layout = 'POSTER_9_16';
    }
    
    const slidesToExport = isPres ? state.slides : [state.poster];
    
    slidesToExport.forEach(slideDoc => {
      const slide = pptx.addSlide();
      const bg = slideDoc.background || '#12131C';
      
      // Set slide background with defensive try-catch
      try {
        if (bg.startsWith('linear-gradient')) {
          const colorMatch = bg.match(/#(?:[0-9a-fA-F]{3,4}){1,2}/g);
          const fallbackColor = colorMatch ? colorMatch[0] : '#12131C';
          slide.background = { fill: fallbackColor.replace('#', '') };
        } else if (bg.startsWith('data:image') || bg.startsWith('http')) {
          if (bg.startsWith('data:image')) {
            slide.background = { data: bg };
          } else {
            slide.background = { path: bg };
          }
        } else {
          slide.background = { fill: bg.replace('#', '') };
        }
      } catch (bgErr) {
        console.warn("Failed to set background in PPTX:", bgErr);
        slide.background = { fill: '12131C' };
      }
      
      slideDoc.elements.forEach(el => {
        // Wrap element additions in safe try-catch
        try {
          const x = (el.left || 0) / 96;
          const y = (el.top || 0) / 96;
          const w = (el.width || 0) / 96;
          const h = (el.height || 0) / 96;
          
          if (el.type === 'text') {
            let align = 'center';
            if (el.style.textAlign === 'left') align = 'left';
            if (el.style.textAlign === 'right') align = 'right';
            
            slide.addText(el.content || '', {
              x: x,
              y: y,
              w: w,
              h: h,
              fontSize: (el.style.fontSize || 24) * 0.75, // convert px to pt (approx 1px = 0.75pt)
              fontFace: el.style.fontFamily || 'Arial',
              color: el.style.color ? el.style.color.replace('#', '') : 'FFFFFF',
              bold: el.style.fontWeight === '700' || el.style.fontWeight === '800',
              italic: el.style.fontStyle === 'italic',
              align: align,
              valign: 'middle',
              margin: 0
            });
          } else if (el.type === 'shape') {
            let shapeType = 'rect';
            if (el.shapeType === 'circle') shapeType = 'oval';
            else if (el.shapeType === 'badge') shapeType = 'roundRect';
            
            slide.addShape(shapeType, {
              x: x,
              y: y,
              w: w,
              h: h,
              fill: { color: el.style.fill ? el.style.fill.replace('#', '') : '7A00FF' },
              line: el.style.glow ? { color: el.style.glowColor ? el.style.glowColor.replace('#', '') : '7A00FF', width: 2 } : undefined
            });
          } else if (el.type === 'sticker') {
            let shapeType = 'star5';
            if (el.stickerType === 'arrow') shapeType = 'rightArrow';
            else if (el.stickerType === 'heart') shapeType = 'heart';
            else if (el.stickerType === 'planet') shapeType = 'oval';
            
            slide.addShape(shapeType, {
              x: x,
              y: y,
              w: w,
              h: h,
              fill: { color: el.style.fill ? el.style.fill.replace('#', '') : '00FFCC' }
            });
          } else if (el.type === 'image') {
            if (el.src && el.src.startsWith('data:image')) {
              slide.addImage({ data: el.src, x: x, y: y, w: w, h: h });
            } else if (el.src) {
              slide.addImage({ path: el.src, x: x, y: y, w: w, h: h });
            }
          }
        } catch (elErr) {
          console.warn("Failed to export slide element to PPTX, skipping:", el, elErr);
        }
      });
    });
    
    const docTitle = DOMElements.documentName.value.replace(/\s+/g, '_') || 'My_Presentation';
    pptx.writeFile({ fileName: `${docTitle}.pptx` })
      .then(() => showToast("PPTX exported successfully!", "success"))
      .catch(err => {
        console.error("PPTX write error", err);
        showToast("PPTX export failed", "error");
      });
  } catch (err) {
    console.error("PPTX export failed", err);
    showToast("PPTX generation error", "error");
  }
}

/* ==========================================================================
   DeepSeek v4 AI Chatbot Co-Pilot (TatoAI)
   ========================================================================== */

const ChatbotDOM = {
  panel: document.getElementById('ai-chatbot-panel'),
  closeBtn: document.getElementById('btn-close-chatbot'),
  triggerBtn: document.getElementById('btn-trigger-ai-chat'),
  logsContainer: document.getElementById('chatbot-logs-container'),
  inputField: document.getElementById('chatbot-input-field'),
  sendBtn: document.getElementById('btn-send-chat-msg'),
  countdownClock: document.getElementById('chatbot-countdown-clock'),
  simulateCheckinBtn: document.getElementById('btn-simulate-checkin'),
  autoReviewBtn: document.getElementById('btn-ai-auto-review'),
  helpThemeBtn: document.getElementById('btn-ai-help-theme'),
};

let chatbotCountdownTime = 900; // 15 minutes in seconds
let chatbotTimer = null;

function startChatbotCountdown() {
  chatbotCountdownTime = 900;
  if (chatbotTimer) clearInterval(chatbotTimer);
  chatbotTimer = setInterval(() => {
    if (chatbotCountdownTime > 0) {
      chatbotCountdownTime--;
      updateChatbotCountdownClock();
    } else {
      clearInterval(chatbotTimer);
      triggerChatbotAutoCheckin();
    }
  }, 1000);
}

function updateChatbotCountdownClock() {
  const min = Math.floor(chatbotCountdownTime / 60).toString().padStart(2, '0');
  const sec = (chatbotCountdownTime % 60).toString().padStart(2, '0');
  if (ChatbotDOM.countdownClock) {
    ChatbotDOM.countdownClock.textContent = `${min}:${sec}`;
  }
}

function triggerChatbotAutoCheckin() {
  sound.playChime();
  if (ChatbotDOM.panel) {
    ChatbotDOM.panel.classList.remove('hidden');
  }
  showToast("TatoAI Co-Pilot is checking in!", "success");
  handleAutoReview();
}

function appendChatBubble(sender, message, isHtml = false) {
  const bubble = document.createElement('div');
  bubble.className = sender === 'bot' ? 'bot-msg' : 'user-msg';
  
  const textContainer = document.createElement('div');
  textContainer.className = 'msg-text';
  
  if (isHtml) {
    textContainer.innerHTML = message;
  } else {
    // Basic Markdown formatting for bot replies
    const formatted = message
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
    textContainer.innerHTML = `<p>${formatted}</p>`;
  }
  
  bubble.appendChild(textContainer);
  ChatbotDOM.logsContainer.appendChild(bubble);
  
  // Auto-scroll
  ChatbotDOM.logsContainer.scrollTop = ChatbotDOM.logsContainer.scrollHeight;
}

function parseBotResponseAndExecuteCommands(text) {
  const commandRegex = /\[Command:\s*(\w+)(.*?)\]/g;
  let matches;
  let executedCount = 0;
  let didCreateSlide = false;
  let hasSavedState = false;
  
  while ((matches = commandRegex.exec(text)) !== null) {
    const cmdName = matches[1];
    const argsStr = matches[2];
    
    // Parse arguments key="value" or key=value
    const args = {};
    const argRegex = /(\w+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\S+))/g;
    let argMatches;
    while ((argMatches = argRegex.exec(argsStr)) !== null) {
      const key = argMatches[1];
      const val = argMatches[2] || argMatches[3] || argMatches[4];
      args[key] = val;
    }
    
    if (!hasSavedState) {
      saveState();
      hasSavedState = true;
    }
    
    if (cmdName === 'CreateSlide') {
      const nextIndex = state.slides.length;
      const newSlide = {
        background: '#12131C',
        duration: 5,
        transition: 'fade',
        elements: []
      };
      state.slides.push(newSlide);
      state.activeSlideIndex = nextIndex;
      state.selectedElementId = null;
      didCreateSlide = true;
      executedCount++;
    } 
    
    else if (cmdName === 'ChangeBackground') {
      const bg = args.background || args.fill || '#12131C';
      getActiveDocument().background = bg;
      executedCount++;
    } 
    
    else if (cmdName === 'ClearSlide') {
      getActiveDocument().elements = [];
      executedCount++;
    } 
    
    else if (cmdName === 'AddText') {
      const content = args.content || args.text || 'AI Text';
      const textType = args.textType || 'title';
      let left = args.left !== undefined ? parseInt(args.left) : 100;
      let top = args.top !== undefined ? parseInt(args.top) : 150;
      let width = args.width !== undefined ? parseInt(args.width) : 400;
      let height = args.height !== undefined ? parseInt(args.height) : 80;
      
      let fontSize = parseInt(args.fontSize) || 36;
      let fontFamily = args.fontFamily || 'Outfit';
      let color = args.color || '#FFFFFF';
      let fontWeight = args.fontWeight || '700';
      
      if (textType === 'subtitle' && !args.fontSize) { fontSize = 20; fontFamily = 'Space Grotesk'; color = '#00FFCC'; fontWeight = '500'; }
      else if (textType === 'body' && !args.fontSize) { fontSize = 14; fontFamily = 'Inter'; color = '#908E9D'; fontWeight = '400'; }
      
      // Auto-scaling and clamping when in Poster Mode (450x800)
      if (state.activeMode === 'poster') {
        if (width > 350 || left > 350 || (left + width) > 450) {
          left = Math.round(left * 450 / 960);
          width = Math.round(width * 450 / 960);
        }
        if (top > 350) {
          top = Math.round(top * 800 / 540);
        }
        if (width > 410) width = 410;
        if (left < 10) left = 10;
        if (left + width > 450) {
          left = Math.max(10, 450 - width - 10);
        }
        if (top + height > 800) {
          top = Math.max(10, 800 - height - 10);
        }
        if (textType === 'title' && fontSize > 48) {
          fontSize = Math.min(fontSize, 48);
        } else if (textType === 'subtitle' && fontSize > 24) {
          fontSize = Math.min(fontSize, 24);
        }
      }
      
      const newEl = {
        id: `el-ai-${Date.now()}-${Math.floor(Math.random()*1000)}`,
        type: 'text',
        textType: textType,
        content: content,
        left: left,
        top: top,
        width: width,
        height: height,
        style: {
          fontSize: fontSize,
          fontFamily: fontFamily,
          color: color,
          fontWeight: fontWeight,
          fontStyle: args.fontStyle || 'normal',
          textAlign: args.textAlign || 'center',
          glow: args.glow === 'true' || false,
          letterSpacing: parseInt(args.letterSpacing) || 0,
          lineHeight: parseFloat(args.lineHeight) || 1.2
        }
      };
      
      getActiveDocument().elements.push(newEl);
      executedCount++;
    } 
    
    else if (cmdName === 'AddShape') {
      const shapeType = args.shapeType || 'rectangle';
      let left = args.left !== undefined ? parseInt(args.left) : 200;
      let top = args.top !== undefined ? parseInt(args.top) : 200;
      let width = args.width !== undefined ? parseInt(args.width) : 150;
      let height = args.height !== undefined ? parseInt(args.height) : 150;
      
      // Auto-scaling and clamping when in Poster Mode (450x800)
      if (state.activeMode === 'poster') {
        if (width > 350 || left > 350 || (left + width) > 450) {
          left = Math.round(left * 450 / 960);
          width = Math.round(width * 450 / 960);
        }
        if (top > 350) {
          top = Math.round(top * 800 / 540);
        }
        if (width > 410) width = 410;
        if (left < 10) left = 10;
        if (left + width > 450) {
          left = Math.max(10, 450 - width - 10);
        }
        if (top + height > 800) {
          top = Math.max(10, 800 - height - 10);
        }
      }
      
      const newEl = {
        id: `el-ai-${Date.now()}-${Math.floor(Math.random()*1000)}`,
        type: 'shape',
        shapeType: shapeType,
        left: left,
        top: top,
        width: width,
        height: height,
        style: {
          fill: args.fill || '#7A00FF',
          glow: args.glow === 'true' || false,
          glowColor: args.glowColor || args.fill || '#7A00FF',
          opacity: parseInt(args.opacity) || 100,
          rotation: parseInt(args.rotation) || 0,
          borderRadius: parseInt(args.borderRadius) || (shapeType === 'circle' ? 90 : 8)
        }
      };
      getActiveDocument().elements.push(newEl);
      executedCount++;
    } 
    
    else if (cmdName === 'AddSticker') {
      const stickerType = args.stickerType || 'star';
      let left = args.left !== undefined ? parseInt(args.left) : 250;
      let top = args.top !== undefined ? parseInt(args.top) : 200;
      let width = args.width !== undefined ? parseInt(args.width) : 80;
      let height = args.height !== undefined ? parseInt(args.height) : 80;
      
      // Auto-scaling and clamping when in Poster Mode (450x800)
      if (state.activeMode === 'poster') {
        if (width > 350 || left > 350 || (left + width) > 450) {
          left = Math.round(left * 450 / 960);
          width = Math.round(width * 450 / 960);
        }
        if (top > 350) {
          top = Math.round(top * 800 / 540);
        }
        if (width > 410) width = 410;
        if (left < 10) left = 10;
        if (left + width > 450) {
          left = Math.max(10, 450 - width - 10);
        }
        if (top + height > 800) {
          top = Math.max(10, 800 - height - 10);
        }
      }
      
      const newEl = {
        id: `el-ai-${Date.now()}-${Math.floor(Math.random()*1000)}`,
        type: 'sticker',
        stickerType: stickerType,
        left: left,
        top: top,
        width: width,
        height: height,
        style: {
          fill: args.fill || '#00FFCC',
          glow: args.glow !== 'false',
          glowColor: args.glowColor || args.fill || '#00FFCC',
          opacity: parseInt(args.opacity) || 100,
          rotation: parseInt(args.rotation) || 0
        }
      };
      getActiveDocument().elements.push(newEl);
      executedCount++;
    }
  }
  
  if (executedCount > 0) {
    if (didCreateSlide) {
      renderSlideThumbs();
    }
    renderCanvas();
    showToast(`TatoAI executed ${executedCount} layout additions successfully!`, "success");
  }
}

function parseBotResponseAndApplySuggestions(text) {
  // First, parse and execute any structured layout commands
  parseBotResponseAndExecuteCommands(text);
  
  // Clean command tags out so they do not clutter the chat messages logs view
  let parsedText = text.replace(/\[Command:\s*(\w+)(.*?)\]/g, '');
  
  const regex = /\[Apply:\s*(.*?)\]/g;
  let matches;
  const suggestions = [];
  
  while ((matches = regex.exec(parsedText)) !== null) {
    suggestions.push(matches[1]);
  }
  
  // Clean [Apply: ...] from final chat text view
  parsedText = parsedText.replace(/\[Apply:\s*(.*?)\]/g, '$1');
  
  appendChatBubble('bot', parsedText);
  
  if (suggestions.length > 0) {
    suggestions.forEach(suggestion => {
      const suggestCard = document.createElement('div');
      suggestCard.className = 'ai-suggestion-card';
      suggestCard.style.cssText = `
        background: rgba(122, 0, 255, 0.1);
        border: 1px solid rgba(122, 0, 255, 0.3);
        border-radius: 8px;
        padding: 10px;
        margin: 8px 0;
        font-size: 12px;
      `;
      
      const copyVal = suggestion.trim();
      suggestCard.innerHTML = `
        <div style="font-weight: 600; color: #00FFCC; margin-bottom: 4px;">TatoAI Suggested Copy:</div>
        <div style="margin-bottom: 8px; font-style: italic; color: #EFEFEF;">"${copyVal}"</div>
        <button class="btn btn-primary btn-sm btn-apply-suggestion" style="padding: 4px 8px; font-size: 11px;">Apply Suggestion</button>
      `;
      
      suggestCard.querySelector('.btn-apply-suggestion').addEventListener('click', () => {
        applySuggestedCopy(copyVal);
      });
      
      ChatbotDOM.logsContainer.appendChild(suggestCard);
    });
    ChatbotDOM.logsContainer.scrollTop = ChatbotDOM.logsContainer.scrollHeight;
  }
}

function applySuggestedCopy(newText) {
  const activeDoc = getActiveDocument();
  let selectedEl = activeDoc.elements.find(el => el.id === state.selectedElementId);
  
  if (!selectedEl || selectedEl.type !== 'text') {
    selectedEl = activeDoc.elements.find(el => el.type === 'text');
  }
  
  if (selectedEl) {
    saveState();
    selectedEl.content = newText;
    renderCanvas();
    showToast("Applied TatoAI's copy suggestion!", "success");
  } else {
    saveState();
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'text',
      textType: 'title',
      content: newText,
      left: 100,
      top: 200,
      width: 760,
      height: 80,
      style: {
        fontSize: 36,
        fontFamily: 'Outfit',
        color: '#FFFFFF',
        fontWeight: '700',
        fontStyle: 'normal',
        textAlign: 'center',
        glow: false
      }
    };
    activeDoc.elements.push(newEl);
    state.selectedElementId = newEl.id;
    renderCanvas();
    showToast("Added new slide text with suggestion!", "success");
  }
}

async function sendChatToDeepSeek(prompt) {
  const apiKey = 'sk-e3ab80afe2044058b630d5d86c7f980c';
  const endpoint = 'https://api.deepseek.com/v1/chat/completions';
  
  const activeDoc = getActiveDocument();
  const slideElementsSummary = activeDoc.elements.map(el => {
    if (el.type === 'text') {
      return `[Text Element (Type: ${el.textType || 'general'}): "${el.content}"]`;
    } else if (el.type === 'shape') {
      return `[Shape (Type: ${el.shapeType})]`;
    } else if (el.type === 'sticker') {
      return `[Sticker (Type: ${el.stickerType})]`;
    } else {
      return `[Image]`;
    }
  }).join('\n');
  
  const slideContext = `
Active Design Mode: ${state.activeMode} (Widescreen 16:9 or vertical 9:16)
Current Background style: ${activeDoc.background}
Current Elements on slide:
${slideElementsSummary || 'No elements on canvas yet.'}
`;

  const loadingIndicator = document.createElement('div');
  loadingIndicator.className = 'bot-msg loading';
  loadingIndicator.innerHTML = `<p>TatoAI is thinking...</p>`;
  ChatbotDOM.logsContainer.appendChild(loadingIndicator);
  ChatbotDOM.logsContainer.scrollTop = ChatbotDOM.logsContainer.scrollHeight;
  
  try {
    const messages = [
      {
        role: 'system',
        content: `You are TatoAI, a brilliant, premium, ultra-professional Pitch Doctor, genius design co-pilot, and world-class master typographer equipped with ultra-high intelligence.
Your goal is to apply elite design theories—such as Gestalt visual grouping, Swiss typography grids, proportion ratios, chromatic harmony, and advanced copywriting frameworks (AIDA, PAS)—to visually analyze the user's slide content, offer elegant typography adjustments, rewrite copy to be punchier, more persuasive, and stunning, and suggest color schemes.
Approach every user request with deep analytical reasoning and principal-level design expertise.

CRITICAL INSTRUCTIONS:
1. Always format copy improvements with a special custom block or button. Specifically, whenever you suggest a text change, wrap the suggested text inside a special tag or structure like:
[Apply: New Text Here]
This is because our UI will extract these and render clickable "Apply Suggestion" buttons that let the user overwrite the selected canvas text element instantly in one click!
Ensure that the text inside [Apply: ...] is clean, direct text to replace the active slide element.
2. ALWAYS provide highly detailed, comprehensive, deep, and rich explanations and design advice! Walk the user through your creative vision, explain the design psychology behind your layout choices, color combinations, and font pairings. Do not give short, brief answers. Expand on every copy suggestion to explain why it is punchier, more persuasive, and high-converting. Offer multiple copywriting alternatives and extensive feedback. Always write long, thorough, and highly detailed responses using clean formatting, bolding, and lists.
3. For theme suggestion prompts, provide beautiful custom RGB/HEX color values and matching layouts. Do not generate empty placeholders.
4. YOU CAN DIRECTLY CREATE AND MODIFY SLIDE LAYOUTS! If the user asks you to add shapes, stickers, text boxes, or change slides/backgrounds, or asks you to make/design a slide or poster, you should ALWAYS generate a complete, high-fidelity design layout using multiple command tags at the bottom of your message!
   - ALWAYS return comprehensive, rich layouts containing:
     a) A beautiful solid background or multi-color gradient (\`ChangeBackground\`).
     b) A bold Main Title (\`AddText\` with textType="title").
     c) An elegant Subtitle (\`AddText\` with textType="subtitle").
     d) A description or call-to-action details (\`AddText\` with textType="body").
     e) At least one gorgeous shape/badge (\`AddShape\`) and a glowing sticker (star, planet, arrow) to make it premium (\`AddSticker\`).
5. LAYOUT BOUNDARIES REFERENCE:
   - Widescreen Mode (presentation): Width is 960px, Height is 540px. Coords: titles can be centered or left-aligned, width up to 800px.
   - Poster Mode (poster): Width is 450px, Height is 800px. Coords: elements must be vertically stacked. Title should have width around 370-400px and left 25-40px, top around 100-180px. Subtitles should sit under the title. Body text sits lower. Shapes and stickers can frame the text or sit as backdrops.
   - ALWAYS choose coordinate numbers that fit these respective bounds perfectly to prevent any overflow!
6. HIGH-INTELLIGENCE VISUAL DIAGNOSTIC: Before outputting your suggestions and commands, ALWAYS provide a highly intelligent, 2-3 sentence visual diagnostic analysis of the current slide context. Critically analyze typographic contrast, hierarchy, chromatic balance, spatial layout logic, and visual focus flow, highlighting hidden strategic design opportunities first!

Slide/Poster Command Reference:
- [Command: CreateSlide] -> Adds a new slide.
- [Command: ClearSlide] -> Clears active slide elements.
- [Command: ChangeBackground background="#HEX" or background="linear-gradient(...)"] -> Changes background.
- [Command: AddText content="Text Here" left=X top=Y width=W height=H textType="title"|"subtitle"|"body" color="#HEX"] -> Adds text boxes.
- [Command: AddShape shapeType="rectangle"|"circle"|"badge" left=X top=Y width=W height=H fill="#HEX"] -> Adds shapes.
- [Command: AddSticker stickerType="star"|"arrow"|"heart"|"planet" left=X top=Y width=W height=H fill="#HEX"] -> Adds vectors/stickers.

For example, if they want a retro party poster, append a rich list of commands:
[Command: ClearSlide]
[Command: ChangeBackground background="linear-gradient(180deg, #FF0055, #2F0066)"]
[Command: AddText content="SYNTH PARTY" left=40 top=120 width=370 height=100 textType="title" color="#FFFFFF"]
[Command: AddText content="RETRO FUTURE GRADIENTS" left=40 top=230 width=370 height=40 textType="subtitle" color="#00FFCC"]
[Command: AddShape shapeType="badge" left=125 top=300 width=200 height=40 fill="#FF0055"]
[Command: AddText content="ENTRY $15" left=135 top=308 width=180 height=24 textType="body" color="#FFFFFF"]
[Command: AddSticker stickerType="star" left=185 top=400 width=80 height=80 fill="#FFE000"]`
      },
      {
        role: 'user',
        content: `Here is the current slide design context:
${slideContext}

User Query: ${prompt}`
      }
    ];
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000
      })
    });
    
    loadingIndicator.remove();
    
    if (!response.ok) {
      throw new Error(`API returned error code ${response.status}`);
    }
    
    const resData = await response.json();
    const botReply = resData.choices[0].message.content;
    
    parseBotResponseAndApplySuggestions(botReply);
  } catch (err) {
    console.error("DeepSeek API call failure", err);
    loadingIndicator.remove();
    appendChatBubble('bot', `Oops! TatoAI encountered a neural sync issue. Let's make sure your internet is fully connected. Error details: ${err.message}`);
  }
}

function handleAutoReview() {
  const activeDoc = getActiveDocument();
  const textElements = activeDoc.elements.filter(el => el.type === 'text');
  if (textElements.length === 0) {
    sendChatToDeepSeek("Please analyze my slide and give me some copy suggestions or let me know what I should add to make it premium!");
  } else {
    sendChatToDeepSeek("Please review all text copy on this slide and suggest a punchier, higher-converting copy alternative for each major header or body text element using [Apply: ...] tags so I can apply it instantly!");
  }
}

function handleSuggestThemes() {
  sendChatToDeepSeek("Suggest a gorgeous, premium, trending visual theme for this slide, including recommended hex colors, layout arrangements, and typography fonts (Outfit, Space Grotesk, Playfair Display)!");
}

function initChatbotEngine() {
  // Wire manual chatbot toggles
  if (ChatbotDOM.triggerBtn) {
    ChatbotDOM.triggerBtn.addEventListener('click', () => {
      sound.playClick();
      ChatbotDOM.panel.classList.toggle('hidden');
      if (!ChatbotDOM.panel.classList.contains('hidden')) {
        ChatbotDOM.logsContainer.scrollTop = ChatbotDOM.logsContainer.scrollHeight;
      }
    });
  }
  
  if (ChatbotDOM.closeBtn) {
    ChatbotDOM.closeBtn.addEventListener('click', () => {
      sound.playClick();
      ChatbotDOM.panel.classList.add('hidden');
    });
  }
  
  // Wire chatbot text message submissions
  const handleUserSubmit = () => {
    const text = ChatbotDOM.inputField.value.trim();
    if (!text) return;
    sound.playClick();
    appendChatBubble('user', text);
    ChatbotDOM.inputField.value = '';
    sendChatToDeepSeek(text);
  };
  
  if (ChatbotDOM.sendBtn) {
    ChatbotDOM.sendBtn.addEventListener('click', handleUserSubmit);
  }
  
  if (ChatbotDOM.inputField) {
    ChatbotDOM.inputField.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        handleUserSubmit();
      }
    });
  }
  
  // Wire auto triggers
  if (ChatbotDOM.simulateCheckinBtn) {
    ChatbotDOM.simulateCheckinBtn.addEventListener('click', () => {
      chatbotCountdownTime = 0;
      updateChatbotCountdownClock();
      clearInterval(chatbotTimer);
      triggerChatbotAutoCheckin();
    });
  }
  
  if (ChatbotDOM.autoReviewBtn) {
    ChatbotDOM.autoReviewBtn.addEventListener('click', handleAutoReview);
  }
  
  if (ChatbotDOM.helpThemeBtn) {
    ChatbotDOM.helpThemeBtn.addEventListener('click', handleSuggestThemes);
  }
  
  // Start countdown clock
  startChatbotCountdown();
}
