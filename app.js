(() => {
  'use strict';

  const STORAGE_KEY = 'gymBoardTimerState_v1';

  /* ==========================================================================
     Dot-Matrix 9x9 LED Pictograms (1 = lit LED dot, 0 = off)
     ========================================================================== */
  const DOT_ICONS = [
    {
      id: 'barbell',
      name: '바벨',
      grid: [
        '000000000',
        '010000010',
        '110000011',
        '111111111',
        '111111111',
        '110000011',
        '010000010',
        '000000000',
        '000000000'
      ]
    },
    {
      id: 'dumbbell',
      name: '덤벨',
      grid: [
        '000000000',
        '011000110',
        '111000111',
        '111111111',
        '111111111',
        '111000111',
        '011000110',
        '000000000',
        '000000000'
      ]
    },
    {
      id: 'fire',
      name: '불꽃',
      grid: [
        '000010000',
        '000110000',
        '001111000',
        '011011100',
        '011111110',
        '111101110',
        '111000110',
        '011111100',
        '001111000'
      ]
    },
    {
      id: 'headphones',
      name: '헤드폰',
      grid: [
        '001111100',
        '011000110',
        '110000011',
        '100000001',
        '110000011',
        '111000111',
        '111000111',
        '011000110',
        '000000000'
      ]
    },
    {
      id: 'handshake',
      name: '파트너',
      grid: [
        '011000110',
        '011000110',
        '000000000',
        '111101111',
        '101111101',
        '101111101',
        '001101100',
        '001000100',
        '001000100'
      ]
    },
    {
      id: 'bolt',
      name: '번개',
      grid: [
        '000011000',
        '000110000',
        '001100000',
        '011111100',
        '000111100',
        '000011000',
        '000110000',
        '001100000',
        '010000000'
      ]
    },
    {
      id: 'heart',
      name: '심박',
      grid: [
        '000000000',
        '011000110',
        '111101111',
        '111111111',
        '111111111',
        '011111110',
        '001111100',
        '000111000',
        '000010000'
      ]
    },
    {
      id: 'trophy',
      name: '트로피',
      grid: [
        '011111110',
        '111111111',
        '101111101',
        '011111110',
        '001111100',
        '000111000',
        '000010000',
        '001111100',
        '011111110'
      ]
    },
    {
      id: 'shield',
      name: '주의',
      grid: [
        '000010000',
        '000111000',
        '001101100',
        '011101110',
        '011101110',
        '111101111',
        '111111111',
        '111101111',
        '111111111'
      ]
    },
    {
      id: 'clock',
      name: '타이머',
      grid: [
        '001111100',
        '010000010',
        '100010001',
        '100010001',
        '100011101',
        '100000001',
        '100000001',
        '010000010',
        '001111100'
      ]
    }
  ];

  const QUICK_EMOJIS = [
    '🔥', '🤝', '🎧', '💪', '⚡', '🏋️',
    '⏱️', '🛑', '✅', '🚀', '🦾', '💧',
    '🥊', '🏆', '⚠️', '🎵', '🧘', '🫡'
  ];

  const ACCENT_HEX = {
    amber: '#ffb000',
    green: '#39ff14',
    white: '#ffffff',
    red: '#ff3b30',
    cyan: '#00e5ff'
  };

  function createDefaultState() {
    return {
      version: 1,
      soundEnabled: true,
      oledShiftEnabled: true,
      autoStartPreset: true,
      timerMode: 'rest',
      restDurationSec: 90,
      intervalConfig: {
        preset: 'tabata',
        workSec: 20,
        restSec: 10,
        rounds: 8
      },
      activePresetIndex: 0,
      boardExpanded: false,
      presets: [
        {
          id: 'slot-1',
          slotLabel: '중량중',
          tag: 'HEAVY SET · RACK',
          mainText: '중량 훈련 중 · 3세트 남음',
          subText: '교대 사용 원하시면 편하게 말씀해 주세요!',
          accent: 'amber',
          fontSize: 'md',
          marquee: false,
          iconType: 'emoji',
          emoji: '🔥',
          dotId: 'barbell',
          imageData: ''
        },
        {
          id: 'slot-2',
          slotLabel: '같이운동',
          tag: 'OPEN TO WORK IN',
          mainText: '같이 운동 환영!',
          subText: '보조(스팟) 필요하거나 루틴 팁 나누실 분 말 걸어주세요',
          accent: 'green',
          fontSize: 'md',
          marquee: false,
          iconType: 'emoji',
          emoji: '🤝',
          dotId: 'handshake',
          imageData: ''
        },
        {
          id: 'slot-3',
          slotLabel: '집중모드',
          tag: 'NOISE CANCELING',
          mainText: '집중 모드 (노이즈 캔슬링 중)',
          subText: '급한 용무는 손짓해 주세요',
          accent: 'white',
          fontSize: 'md',
          marquee: false,
          iconType: 'emoji',
          emoji: '🎧',
          dotId: 'headphones',
          imageData: ''
        },
        {
          id: 'slot-4',
          slotLabel: '커스텀 A',
          tag: 'CUSTOM PRESET A',
          mainText: '프리웨이트 진행 중 · 금방 끝납니다',
          subText: '필요하시면 바로 교대 사용 가능합니다',
          accent: 'cyan',
          fontSize: 'md',
          marquee: false,
          iconType: 'dot',
          emoji: '💪',
          dotId: 'dumbbell',
          imageData: ''
        },
        {
          id: 'slot-5',
          slotLabel: '커스텀 B',
          tag: 'CUSTOM PRESET B',
          mainText: '잠시 물/화장실 다녀옵니다 · 3분 내 복귀',
          subText: '바벨 및 장비 세팅 유지 중입니다',
          accent: 'amber',
          fontSize: 'md',
          marquee: true,
          iconType: 'dot',
          emoji: '⚡',
          dotId: 'bolt',
          imageData: ''
        }
      ]
    };
  }

  function loadState() {
    const defaults = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaults;

      const merged = {
        ...defaults,
        ...parsed,
        intervalConfig: {
          ...defaults.intervalConfig,
          ...(parsed.intervalConfig || {})
        }
      };

      if (Array.isArray(parsed.presets) && parsed.presets.length >= 5) {
        merged.presets = parsed.presets.slice(0, 5).map((p, i) => ({
          ...defaults.presets[i],
          ...p
        }));
      } else {
        merged.presets = defaults.presets;
      }

      if (merged.activePresetIndex < 0 || merged.activePresetIndex >= merged.presets.length) {
        merged.activePresetIndex = 0;
      }

      return merged;
    } catch (err) {
      console.warn('Failed to parse saved state, using defaults.', err);
      return defaults;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Failed to save state:', err);
      showToast('저장 용량이 부족합니다. 업로드 이미지를 줄여 주세요.');
    }
  }

  /* ==========================================================================
     DOM References
     ========================================================================== */
  const el = {
    appShell: document.getElementById('appShell'),
    flashOverlay: document.getElementById('flashOverlay'),
    wakeFallbackHost: document.getElementById('wakeFallbackHost'),
    wakeBadgeBtn: document.getElementById('wakeBadgeBtn'),
    wakeBadgeText: document.getElementById('wakeBadgeText'),
    clockChip: document.getElementById('clockChip'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    soundIcon: document.getElementById('soundIcon'),
    boardExpandBtn: document.getElementById('boardExpandBtn'),
    expandLabel: document.getElementById('expandLabel'),
    settingsBtn: document.getElementById('settingsBtn'),

    timerPanel: document.getElementById('timerPanel'),
    modeTabs: Array.from(document.querySelectorAll('.mode-tab')),
    phasePill: document.getElementById('phasePill'),
    roundInfo: document.getElementById('roundInfo'),
    timerDigits: document.getElementById('timerDigits'),
    timerSubDigits: document.getElementById('timerSubDigits'),
    progressFill: document.getElementById('progressFill'),

    restSubPanel: document.getElementById('restSubPanel'),
    restPresetBtns: Array.from(document.querySelectorAll('#restPresetRow [data-seconds]')),
    customRestBtn: document.getElementById('customRestBtn'),

    stopwatchSubPanel: document.getElementById('stopwatchSubPanel'),
    lapsList: document.getElementById('lapsList'),
    clearLapsBtn: document.getElementById('clearLapsBtn'),

    intervalSubPanel: document.getElementById('intervalSubPanel'),
    intervalPresetBtns: Array.from(document.querySelectorAll('#intervalSubPanel [data-interval-preset]')),
    customIntervalBtn: document.getElementById('customIntervalBtn'),

    startPauseBtn: document.getElementById('startPauseBtn'),
    lapBtn: document.getElementById('lapBtn'),
    resetBtn: document.getElementById('resetBtn'),

    boardPanel: document.getElementById('boardPanel'),
    miniTimerBar: document.getElementById('miniTimerBar'),
    miniPhaseDot: document.getElementById('miniPhaseDot'),
    miniTimerDigits: document.getElementById('miniTimerDigits'),
    miniTimerMode: document.getElementById('miniTimerMode'),
    miniStartPauseBtn: document.getElementById('miniStartPauseBtn'),
    miniExitExpandBtn: document.getElementById('miniExitExpandBtn'),

    boardTag: document.getElementById('boardTag'),
    editCurrentPresetBtn: document.getElementById('editCurrentPresetBtn'),
    boardStage: document.getElementById('boardStage'),
    boardVisual: document.getElementById('boardVisual'),
    boardMainWrap: document.getElementById('boardMainWrap'),
    boardMainText: document.getElementById('boardMainText'),
    boardSubText: document.getElementById('boardSubText'),
    presetSlots: document.getElementById('presetSlots'),

    // Modals
    customRestModal: document.getElementById('customRestModal'),
    customRestMin: document.getElementById('customRestMin'),
    customRestSec: document.getElementById('customRestSec'),
    applyCustomRestBtn: document.getElementById('applyCustomRestBtn'),

    customIntervalModal: document.getElementById('customIntervalModal'),
    intervalWorkSec: document.getElementById('intervalWorkSec'),
    intervalRestSec: document.getElementById('intervalRestSec'),
    intervalRounds: document.getElementById('intervalRounds'),
    applyCustomIntervalBtn: document.getElementById('applyCustomIntervalBtn'),

    presetEditorModal: document.getElementById('presetEditorModal'),
    editSlotLabel: document.getElementById('editSlotLabel'),
    editTagText: document.getElementById('editTagText'),
    editMainText: document.getElementById('editMainText'),
    editSubText: document.getElementById('editSubText'),
    editAccentColor: document.getElementById('editAccentColor'),
    editFontSize: document.getElementById('editFontSize'),
    editMarqueeToggle: document.getElementById('editMarqueeToggle'),
    iconTypeTabs: Array.from(document.querySelectorAll('#iconTypeTabs [data-icon-type]')),
    emojiPickerPanel: document.getElementById('emojiPickerPanel'),
    editEmojiInput: document.getElementById('editEmojiInput'),
    emojiQuickGrid: document.getElementById('emojiQuickGrid'),
    dotPickerPanel: document.getElementById('dotPickerPanel'),
    dotPickerGrid: document.getElementById('dotPickerGrid'),
    imagePickerPanel: document.getElementById('imagePickerPanel'),
    editImagePreview: document.getElementById('editImagePreview'),
    editImageFile: document.getElementById('editImageFile'),
    clearImageBtn: document.getElementById('clearImageBtn'),
    savePresetBtn: document.getElementById('savePresetBtn'),

    settingsModal: document.getElementById('settingsModal'),
    wakeDetailText: document.getElementById('wakeDetailText'),
    retryWakeLockBtn: document.getElementById('retryWakeLockBtn'),
    toggleFallbackBtn: document.getElementById('toggleFallbackBtn'),
    oledShiftToggle: document.getElementById('oledShiftToggle'),
    autoStartPresetToggle: document.getElementById('autoStartPresetToggle'),
    exportJsonBtn: document.getElementById('exportJsonBtn'),
    copyJsonBtn: document.getElementById('copyJsonBtn'),
    importJsonFile: document.getElementById('importJsonFile'),
    importJsonText: document.getElementById('importJsonText'),
    applyJsonTextBtn: document.getElementById('applyJsonTextBtn'),
    resetAllBtn: document.getElementById('resetAllBtn'),

    toast: document.getElementById('toast')
  };

  /* ==========================================================================
     Toast Helper
     ========================================================================== */
  let toastTimeout = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  /* ==========================================================================
     Web Audio API Sound Engine (Clean Digital Gym Beeps)
     ========================================================================== */
  let audioCtx = null;

  function ensureAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, durationMs, type = 'sine', volume = 0.24, delaySec = 0) {
    if (!state.soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.02);
  }

  function playSound(kind) {
    if (!state.soundEnabled) return;
    switch (kind) {
      case 'tick':
        playTone(880, 95, 'triangle', 0.28, 0);
        break;
      case 'done':
        playTone(1046.5, 160, 'sine', 0.3, 0);
        playTone(1318.5, 280, 'sine', 0.32, 0.16);
        break;
      case 'work':
        playTone(1174.6, 120, 'square', 0.16, 0);
        playTone(1567.9, 180, 'sine', 0.26, 0.13);
        break;
      case 'rest':
        playTone(659.2, 180, 'triangle', 0.24, 0);
        playTone(523.2, 220, 'triangle', 0.22, 0.16);
        break;
      case 'lap':
        playTone(987.7, 50, 'sine', 0.16, 0);
        break;
      default:
        break;
    }
  }

  /* ==========================================================================
     Visual Flash Helper (3-2-1 Countdown & Completion)
     ========================================================================== */
  let flashTimer = null;
  function triggerFlash(className, durationMs = 260) {
    el.flashOverlay.className = 'flash-overlay ' + className;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => {
      el.flashOverlay.className = 'flash-overlay';
    }, durationMs);
  }

  /* ==========================================================================
     Screen Wake Lock API + 1px Silent Fallback Manager
     ========================================================================== */
  const wakeManager = {
    sentinel: null,
    fallbackActive: false,
    fallbackVideo: null,
    fallbackInterval: null,
    lastReason: '초기화 중...',

    updateUI() {
      const badge = el.wakeBadgeBtn;
      badge.classList.remove('is-fallback', 'is-off');

      if (this.sentinel && !this.sentinel.released) {
        el.wakeBadgeText.textContent = 'AWAKE ON';
        el.wakeDetailText.textContent =
          'Screen Wake Lock API가 활성화되어 화면 자동 잠금이 차단되고 있습니다. 탭 전환 후 복귀 시에도 자동 재요청됩니다.';
      } else if (this.fallbackActive) {
        badge.classList.add('is-fallback');
        el.wakeBadgeText.textContent = 'AWAKE FB';
        el.wakeDetailText.textContent =
          `네이티브 Wake Lock이 제한되어(${this.lastReason}) 1px 무음/무화면 폴백 유지 모드가 작동 중입니다.`;
      } else {
        badge.classList.add('is-off');
        el.wakeBadgeText.textContent = 'AWAKE OFF';
        el.wakeDetailText.textContent =
          `현재 화면 유지가 비활성 상태입니다(${this.lastReason}). 화면을 한 번 터치하거나 아래 버튼으로 다시 요청하세요.`;
      }
    },

    async requestWakeLock() {
      if (!('wakeLock' in navigator) || !navigator.wakeLock || !navigator.wakeLock.request) {
        this.lastReason = '브라우저 미지원';
        this.startFallback();
        this.updateUI();
        return false;
      }

      if (document.visibilityState !== 'visible') {
        this.lastReason = '백그라운드 대기';
        this.updateUI();
        return false;
      }

      try {
        if (this.sentinel && !this.sentinel.released) {
          this.updateUI();
          return true;
        }
        const sentinel = await navigator.wakeLock.request('screen');
        this.sentinel = sentinel;
        this.lastReason = '정상 활성';
        sentinel.addEventListener('release', () => {
          this.sentinel = null;
          this.lastReason = '시스템에 의해 해제됨';
          this.updateUI();
          if (document.visibilityState === 'visible') {
            // Attempt automatic recovery after a short delay
            setTimeout(() => {
              if (document.visibilityState === 'visible' && !this.sentinel) {
                this.requestWakeLock();
              }
            }, 800);
          }
        });
        this.updateUI();
        return true;
      } catch (err) {
        this.lastReason = err && err.name ? err.name : '권한/저전력 제한';
        this.startFallback();
        this.updateUI();
        return false;
      }
    },

    startFallback() {
      if (this.fallbackActive) return;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 2;
        canvas.height = 2;
        const ctx = canvas.getContext('2d');
        let toggle = false;
        const paint = () => {
          if (!ctx) return;
          ctx.fillStyle = toggle ? '#000000' : '#010101';
          ctx.fillRect(0, 0, 2, 2);
          toggle = !toggle;
        };
        paint();

        const video = document.createElement('video');
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');
        video.muted = true;
        video.loop = true;
        video.autoplay = true;
        video.width = 1;
        video.height = 1;

        if (typeof canvas.captureStream === 'function') {
          video.srcObject = canvas.captureStream(1);
          el.wakeFallbackHost.innerHTML = '';
          el.wakeFallbackHost.appendChild(video);
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
          this.fallbackVideo = video;
          this.fallbackInterval = setInterval(paint, 10000);
          this.fallbackActive = true;
        } else {
          // Minimal timer ping fallback when captureStream is unavailable
          this.fallbackInterval = setInterval(paint, 10000);
          this.fallbackActive = true;
        }
      } catch (err) {
        this.fallbackActive = false;
      }
      this.updateUI();
    },

    stopFallback() {
      if (this.fallbackInterval) {
        clearInterval(this.fallbackInterval);
        this.fallbackInterval = null;
      }
      if (this.fallbackVideo) {
        try {
          this.fallbackVideo.pause();
          this.fallbackVideo.srcObject = null;
        } catch (_) {}
        this.fallbackVideo = null;
      }
      el.wakeFallbackHost.innerHTML = '';
      this.fallbackActive = false;
      this.updateUI();
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      wakeManager.requestWakeLock();
    }
  });

  // First user gesture ensures both AudioContext and Wake Lock unlock on iOS Safari
  const unlockOnGesture = () => {
    ensureAudioContext();
    if (!wakeManager.sentinel) {
      wakeManager.requestWakeLock();
    }
  };
  document.addEventListener('pointerdown', unlockOnGesture, { passive: true });

  /* ==========================================================================
     Timer Engine (REST / STOPWATCH / INTERVAL)
     ========================================================================== */
  const timer = {
    running: false,
    rafId: null,
    lastWarnSec: null,

    // Rest Countdown state
    restTotalMs: state.restDurationSec * 1000,
    restRemainingMs: state.restDurationSec * 1000,
    restEndTime: 0,
    restFinished: false,

    // Stopwatch state
    swElapsedMs: 0,
    swStartTime: 0,
    swLastLapMs: 0,
    laps: [],

    // Interval state
    intPhase: 'work', // 'work' | 'rest' | 'done'
    intRound: 1,
    intPhaseTotalMs: state.intervalConfig.workSec * 1000,
    intRemainingMs: state.intervalConfig.workSec * 1000,
    intEndTime: 0
  };

  function formatMMSS(ms) {
    const clamped = Math.max(0, ms);
    const totalSec = Math.ceil(clamped / 1000);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatStopwatchParts(ms) {
    const clamped = Math.max(0, ms);
    const totalCs = Math.floor(clamped / 10);
    const cs = totalCs % 100;
    const totalSec = Math.floor(totalCs / 100);
    const secs = totalSec % 60;
    const mins = Math.floor(totalSec / 60);
    return {
      main: `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
      sub: `.${String(cs).padStart(2, '0')}`
    };
  }

  function stopLoop() {
    timer.running = false;
    if (timer.rafId) {
      cancelAnimationFrame(timer.rafId);
      timer.rafId = null;
    }
  }

  function resetCurrentTimer(keepRunning = false) {
    stopLoop();
    timer.lastWarnSec = null;

    if (state.timerMode === 'rest') {
      timer.restTotalMs = state.restDurationSec * 1000;
      timer.restRemainingMs = timer.restTotalMs;
      timer.restFinished = false;
    } else if (state.timerMode === 'stopwatch') {
      timer.swElapsedMs = 0;
      timer.swLastLapMs = 0;
      timer.laps = [];
      renderLaps();
    } else if (state.timerMode === 'interval') {
      timer.intPhase = 'work';
      timer.intRound = 1;
      timer.intPhaseTotalMs = Math.max(1000, state.intervalConfig.workSec * 1000);
      timer.intRemainingMs = timer.intPhaseTotalMs;
    }

    renderTimerUI();
    if (keepRunning) {
      startTimer();
    }
  }

  function startTimer() {
    ensureAudioContext();
    wakeManager.requestWakeLock();

    const now = performance.now();

    if (state.timerMode === 'rest') {
      if (timer.restFinished || timer.restRemainingMs <= 0) {
        timer.restRemainingMs = state.restDurationSec * 1000;
        timer.restTotalMs = timer.restRemainingMs;
        timer.restFinished = false;
      }
      timer.restEndTime = now + timer.restRemainingMs;
    } else if (state.timerMode === 'stopwatch') {
      timer.swStartTime = now - timer.swElapsedMs;
    } else if (state.timerMode === 'interval') {
      if (timer.intPhase === 'done') {
        timer.intPhase = 'work';
        timer.intRound = 1;
        timer.intPhaseTotalMs = Math.max(1000, state.intervalConfig.workSec * 1000);
        timer.intRemainingMs = timer.intPhaseTotalMs;
      }
      timer.intEndTime = now + timer.intRemainingMs;
    }

    timer.running = true;
    timer.lastWarnSec = null;
    renderTimerUI();
    tickLoop();
  }

  function pauseTimer() {
    if (!timer.running) return;
    const now = performance.now();
    if (state.timerMode === 'rest') {
      timer.restRemainingMs = Math.max(0, timer.restEndTime - now);
    } else if (state.timerMode === 'stopwatch') {
      timer.swElapsedMs = Math.max(0, now - timer.swStartTime);
    } else if (state.timerMode === 'interval') {
      timer.intRemainingMs = Math.max(0, timer.intEndTime - now);
    }
    stopLoop();
    renderTimerUI();
  }

  function toggleStartPause() {
    if (timer.running) {
      pauseTimer();
    } else {
      startTimer();
    }
  }

  function handleCountdownWarning(remainingMs) {
    const secLeft = Math.ceil(remainingMs / 1000);
    if (secLeft >= 1 && secLeft <= 3 && secLeft !== timer.lastWarnSec) {
      timer.lastWarnSec = secLeft;
      playSound('tick');
      triggerFlash(secLeft === 1 ? 'flash-danger' : 'flash-warn', 260);
    }
  }

  function tickLoop() {
    if (!timer.running) return;
    const now = performance.now();

    if (state.timerMode === 'rest') {
      timer.restRemainingMs = Math.max(0, timer.restEndTime - now);
      if (timer.restRemainingMs > 0) {
        handleCountdownWarning(timer.restRemainingMs);
      } else {
        timer.restRemainingMs = 0;
        timer.restFinished = true;
        stopLoop();
        playSound('done');
        triggerFlash('flash-done', 600);
      }
    } else if (state.timerMode === 'stopwatch') {
      timer.swElapsedMs = Math.max(0, now - timer.swStartTime);
    } else if (state.timerMode === 'interval') {
      timer.intRemainingMs = Math.max(0, timer.intEndTime - now);
      if (timer.intRemainingMs > 0) {
        handleCountdownWarning(timer.intRemainingMs);
      } else {
        advanceIntervalPhase(now);
      }
    }

    renderTimerUI();
    if (timer.running) {
      timer.rafId = requestAnimationFrame(tickLoop);
    }
  }

  function advanceIntervalPhase(now) {
    const cfg = state.intervalConfig;
    timer.lastWarnSec = null;

    if (timer.intPhase === 'work') {
      if (cfg.restSec > 0) {
        // Move to REST (unless last round? In Tabata/HIIT finish after final work or rest; finish after final round's rest if rest > 0, or on last work?)
        if (timer.intRound >= cfg.rounds) {
          timer.intPhase = 'done';
          timer.intRemainingMs = 0;
          stopLoop();
          playSound('done');
          triggerFlash('flash-done', 650);
          return;
        }
        timer.intPhase = 'rest';
        timer.intPhaseTotalMs = cfg.restSec * 1000;
        timer.intRemainingMs = timer.intPhaseTotalMs;
        timer.intEndTime = now + timer.intRemainingMs;
        playSound('rest');
        triggerFlash('flash-warn', 350);
      } else {
        // EMOM (restSec === 0)
        if (timer.intRound >= cfg.rounds) {
          timer.intPhase = 'done';
          timer.intRemainingMs = 0;
          stopLoop();
          playSound('done');
          triggerFlash('flash-done', 650);
          return;
        }
        timer.intRound += 1;
        timer.intPhase = 'work';
        timer.intPhaseTotalMs = Math.max(1000, cfg.workSec * 1000);
        timer.intRemainingMs = timer.intPhaseTotalMs;
        timer.intEndTime = now + timer.intRemainingMs;
        playSound('work');
        triggerFlash('flash-done', 300);
      }
    } else if (timer.intPhase === 'rest') {
      timer.intRound += 1;
      timer.intPhase = 'work';
      timer.intPhaseTotalMs = Math.max(1000, cfg.workSec * 1000);
      timer.intRemainingMs = timer.intPhaseTotalMs;
      timer.intEndTime = now + timer.intRemainingMs;
      playSound('work');
      triggerFlash('flash-done', 320);
    }
  }

  function recordLap() {
    if (state.timerMode !== 'stopwatch') return;
    const totalMs = timer.running ? Math.max(0, performance.now() - timer.swStartTime) : timer.swElapsedMs;
    if (totalMs <= 0) return;

    const splitMs = totalMs - timer.swLastLapMs;
    timer.swLastLapMs = totalMs;
    timer.laps.unshift({
      num: timer.laps.length + 1,
      splitMs,
      totalMs
    });
    playSound('lap');
    renderLaps();
  }

  function renderLaps() {
    if (timer.laps.length === 0) {
      el.lapsList.innerHTML = '<li class="laps-empty">LAP 버튼을 눌러 세트/구간 시간을 기록하세요</li>';
      return;
    }
    el.lapsList.innerHTML = timer.laps
      .map((lap) => {
        const split = formatStopwatchParts(lap.splitMs);
        const total = formatStopwatchParts(lap.totalMs);
        return `
          <li class="lap-item">
            <span class="lap-num">SET #${lap.num}</span>
            <span class="lap-split">+${split.main}${split.sub}</span>
            <span class="lap-total">${total.main}${total.sub}</span>
          </li>
        `;
      })
      .join('');
  }

  function renderTimerUI() {
    const mode = state.timerMode;

    // Mode tabs & sub-panels
    el.modeTabs.forEach((btn) => {
      const isActive = btn.dataset.mode === mode;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    el.restSubPanel.hidden = mode !== 'rest';
    el.stopwatchSubPanel.hidden = mode !== 'stopwatch';
    el.intervalSubPanel.hidden = mode !== 'interval';
    el.lapBtn.hidden = mode !== 'stopwatch';

    // Reset dynamic classes
    el.timerPanel.classList.remove('state-running', 'state-rest-phase', 'state-warning');
    el.timerDigits.classList.remove('color-amber', 'color-red', 'color-white');
    el.phasePill.classList.remove('phase-amber', 'phase-red');
    el.progressFill.classList.remove('fill-amber', 'fill-red');

    let miniText = '00:00';
    let miniModeLabel = 'REST';
    let miniColor = 'var(--neon-green)';

    if (mode === 'rest') {
      const formatted = formatMMSS(timer.restRemainingMs);
      el.timerDigits.textContent = formatted;
      el.timerSubDigits.hidden = true;
      miniText = formatted;
      miniModeLabel = 'REST';

      const pct = timer.restTotalMs > 0 ? (timer.restRemainingMs / timer.restTotalMs) * 100 : 0;
      el.progressFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;

      const secLeft = Math.ceil(timer.restRemainingMs / 1000);
      if (timer.restFinished) {
        el.phasePill.textContent = 'REST COMPLETE';
        el.roundInfo.textContent = 'GO NEXT SET!';
        el.timerDigits.classList.add('color-white');
        miniColor = 'var(--text-white)';
      } else if (timer.running && secLeft <= 3 && secLeft > 0) {
        el.phasePill.textContent = 'GET READY!';
        el.phasePill.classList.add('phase-red');
        el.roundInfo.textContent = `${secLeft}s LEFT`;
        el.timerDigits.classList.add('color-red');
        el.progressFill.classList.add('fill-red');
        el.timerPanel.classList.add('state-warning');
        miniColor = 'var(--neon-red)';
      } else {
        el.phasePill.textContent = 'REST COUNTDOWN';
        el.roundInfo.textContent = timer.running ? 'RUNNING' : `SET ${formatMMSS(timer.restTotalMs)}`;
        if (timer.running) el.timerPanel.classList.add('state-running');
      }

      // Highlight matching rest preset chip
      let matched = false;
      el.restPresetBtns.forEach((btn) => {
        const sec = Number(btn.dataset.seconds);
        const isMatch = sec === state.restDurationSec;
        btn.classList.toggle('active', isMatch);
        if (isMatch) matched = true;
      });
      el.customRestBtn.classList.toggle('active', !matched);
    } else if (mode === 'stopwatch') {
      const parts = formatStopwatchParts(timer.swElapsedMs);
      el.timerDigits.textContent = parts.main;
      el.timerSubDigits.textContent = parts.sub;
      el.timerSubDigits.hidden = false;
      miniText = parts.main;
      miniModeLabel = 'SW';

      el.phasePill.textContent = 'SET STOPWATCH';
      el.roundInfo.textContent = timer.laps.length > 0 ? `${timer.laps.length} LAPS` : (timer.running ? 'RUNNING' : 'READY');
      el.progressFill.style.width = timer.running ? `${((timer.swElapsedMs % 60000) / 60000) * 100}%` : '0%';
      if (timer.running) el.timerPanel.classList.add('state-running');
    } else if (mode === 'interval') {
      const cfg = state.intervalConfig;
      const formatted = formatMMSS(timer.intRemainingMs);
      el.timerDigits.textContent = formatted;
      el.timerSubDigits.hidden = true;
      miniText = formatted;

      const pct = timer.intPhaseTotalMs > 0 ? (timer.intRemainingMs / timer.intPhaseTotalMs) * 100 : 0;
      el.progressFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;

      const secLeft = Math.ceil(timer.intRemainingMs / 1000);
      el.roundInfo.textContent = `ROUND ${timer.intRound} / ${cfg.rounds}`;

      if (timer.intPhase === 'done') {
        el.phasePill.textContent = 'INTERVAL COMPLETE';
        el.timerDigits.classList.add('color-white');
        miniModeLabel = 'DONE';
        miniColor = 'var(--text-white)';
      } else if (timer.running && secLeft <= 3 && secLeft > 0) {
        el.phasePill.textContent = timer.intPhase === 'work' ? 'WORK · ALMOST DONE' : 'REST · GET READY';
        el.phasePill.classList.add('phase-red');
        el.timerDigits.classList.add('color-red');
        el.progressFill.classList.add('fill-red');
        el.timerPanel.classList.add('state-warning');
        miniModeLabel = timer.intPhase.toUpperCase();
        miniColor = 'var(--neon-red)';
      } else if (timer.intPhase === 'rest') {
        el.phasePill.textContent = 'INTERVAL REST';
        el.phasePill.classList.add('phase-amber');
        el.timerDigits.classList.add('color-amber');
        el.progressFill.classList.add('fill-amber');
        el.timerPanel.classList.add('state-rest-phase');
        miniModeLabel = `R${timer.intRound} REST`;
        miniColor = 'var(--neon-amber)';
      } else {
        el.phasePill.textContent = cfg.restSec === 0 ? 'EMOM WORK' : 'INTERVAL WORK';
        if (timer.running) el.timerPanel.classList.add('state-running');
        miniModeLabel = `R${timer.intRound} WORK`;
      }

      // Highlight matching interval preset chip
      el.intervalPresetBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.intervalPreset === cfg.preset);
      });
      el.customIntervalBtn.classList.toggle('active', cfg.preset === 'custom');
    }

    // Start / Pause buttons (main + mini)
    el.startPauseBtn.textContent = timer.running ? 'PAUSE' : 'START';
    el.startPauseBtn.classList.toggle('is-running', timer.running);

    el.miniTimerDigits.textContent = miniText;
    el.miniTimerDigits.style.color = miniColor;
    el.miniPhaseDot.style.background = miniColor;
    el.miniTimerMode.textContent = miniModeLabel;
    el.miniStartPauseBtn.textContent = timer.running ? 'PAUSE' : 'START';
    el.miniStartPauseBtn.classList.toggle('is-running', timer.running);
  }

  /* ==========================================================================
     Dot-Matrix SVG Renderer
     ========================================================================== */
  function renderDotMatrixSVG(dotId) {
    const icon = DOT_ICONS.find((d) => d.id === dotId) || DOT_ICONS[0];
    const dots = [];
    for (let r = 0; r < icon.grid.length; r++) {
      const row = icon.grid[r];
      for (let c = 0; c < row.length; c++) {
        const lit = row[c] === '1';
        const cx = 6 + c * 10;
        const cy = 6 + r * 10;
        dots.push(
          `<circle cx="${cx}" cy="${cy}" r="${lit ? 3.9 : 1.7}" fill="${lit ? 'currentColor' : 'rgba(255,255,255,0.1)'}" />`
        );
      }
    }
    return `<svg viewBox="0 0 92 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${dots.join('')}</svg>`;
  }

  function renderPresetVisualHTML(preset) {
    if (preset.iconType === 'image' && preset.imageData) {
      return `<img src="${preset.imageData}" alt="커스텀 로고" />`;
    }
    if (preset.iconType === 'dot') {
      return renderDotMatrixSVG(preset.dotId);
    }
    return `<span>${escapeHTML(preset.emoji || '🔥')}</span>`;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==========================================================================
     Signboard Rendering & Expand Mode
     ========================================================================== */
  function renderBoard() {
    const preset = state.presets[state.activePresetIndex] || state.presets[0];

    el.boardTag.textContent = preset.tag || 'GYM BOARD';
    el.boardStage.dataset.accent = preset.accent || 'amber';
    el.boardStage.dataset.size = preset.fontSize || 'md';

    el.boardVisual.innerHTML = renderPresetVisualHTML(preset);
    el.boardMainText.textContent = preset.mainText || '';
    el.boardSubText.textContent = preset.subText || '';
    el.boardSubText.hidden = !preset.subText;

    el.boardMainWrap.classList.toggle('is-marquee', Boolean(preset.marquee));

    // Render 5 one-touch preset slots
    el.presetSlots.innerHTML = state.presets
      .map((item, idx) => {
        const isActive = idx === state.activePresetIndex;
        const slotColor = ACCENT_HEX[item.accent] || ACCENT_HEX.amber;
        return `
          <button
            class="slot-btn ${isActive ? 'active' : ''}"
            data-slot-index="${idx}"
            role="radio"
            aria-checked="${isActive}"
            type="button"
            style="--slot-color:${slotColor}; color:${slotColor};"
          >
            <span class="slot-icon">${renderPresetVisualHTML(item)}</span>
            <span class="slot-label">${escapeHTML(item.slotLabel || `슬롯 ${idx + 1}`)}</span>
          </button>
        `;
      })
      .join('');

    el.presetSlots.querySelectorAll('.slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slotIndex);
        if (idx === state.activePresetIndex) return;
        state.activePresetIndex = idx;
        saveState();
        renderBoard();
      });
    });

    // Apply expanded state
    document.body.classList.toggle('board-expanded', Boolean(state.boardExpanded));
    el.miniTimerBar.hidden = !state.boardExpanded;
    el.boardExpandBtn.classList.toggle('is-active', Boolean(state.boardExpanded));
    el.expandLabel.textContent = state.boardExpanded ? 'SPLIT' : 'BOARD';
  }

  /* ==========================================================================
     Top Bar & Controls Wiring
     ========================================================================== */
  function updateSoundUI() {
    el.soundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
    el.soundToggleBtn.classList.toggle('is-muted', !state.soundEnabled);
    el.soundToggleBtn.classList.toggle('is-active', state.soundEnabled);
  }

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    el.clockChip.textContent = `${hh}:${mm}`;
  }

  // Mode tab switching
  el.modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextMode = tab.dataset.mode;
      if (nextMode === state.timerMode) return;
      stopLoop();
      state.timerMode = nextMode;
      saveState();
      resetCurrentTimer(false);
    });
  });

  // Rest presets
  el.restPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.restDurationSec = Number(btn.dataset.seconds);
      saveState();
      resetCurrentTimer(state.autoStartPreset);
    });
  });

  // Interval presets
  const INTERVAL_PRESETS = {
    tabata: { preset: 'tabata', workSec: 20, restSec: 10, rounds: 8 },
    emom: { preset: 'emom', workSec: 60, restSec: 0, rounds: 10 },
    hiit: { preset: 'hiit', workSec: 40, restSec: 20, rounds: 8 }
  };

  el.intervalPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.intervalPreset;
      const presetCfg = INTERVAL_PRESETS[key];
      if (!presetCfg) return;
      state.intervalConfig = { ...presetCfg };
      saveState();
      resetCurrentTimer(state.autoStartPreset);
    });
  });

  // Main Timer Controls
  el.startPauseBtn.addEventListener('click', toggleStartPause);
  el.miniStartPauseBtn.addEventListener('click', toggleStartPause);
  el.resetBtn.addEventListener('click', () => resetCurrentTimer(false));
  el.lapBtn.addEventListener('click', recordLap);
  el.clearLapsBtn.addEventListener('click', () => {
    timer.laps = [];
    timer.swLastLapMs = timer.running ? Math.max(0, performance.now() - timer.swStartTime) : timer.swElapsedMs;
    renderLaps();
  });

  // Top bar actions
  el.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    updateSoundUI();
    if (state.soundEnabled) playSound('lap');
    showToast(state.soundEnabled ? '타이머 비프음 ON' : '타이머 무음 모드');
  });

  function toggleBoardExpand() {
    state.boardExpanded = !state.boardExpanded;
    saveState();
    renderBoard();
  }

  el.boardExpandBtn.addEventListener('click', toggleBoardExpand);
  el.miniExitExpandBtn.addEventListener('click', toggleBoardExpand);

  el.wakeBadgeBtn.addEventListener('click', async () => {
    if (!wakeManager.sentinel) {
      const ok = await wakeManager.requestWakeLock();
      if (ok) {
        showToast('화면 꺼짐 방지(Wake Lock) 활성화됨');
        return;
      }
    }
    openSettingsModal();
  });

  /* ==========================================================================
     Modals Helpers
     ========================================================================== */
  function openModal(modalEl) {
    modalEl.hidden = false;
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.closeModal;
      const target = document.getElementById(id);
      if (target) closeModal(target);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  // Custom Rest Time Modal
  el.customRestBtn.addEventListener('click', () => {
    el.customRestMin.value = Math.floor(state.restDurationSec / 60);
    el.customRestSec.value = state.restDurationSec % 60;
    openModal(el.customRestModal);
  });

  el.customRestModal.querySelectorAll('[data-add-sec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.dataset.addSec);
      const cur = (Number(el.customRestMin.value) || 0) * 60 + (Number(el.customRestSec.value) || 0);
      const next = Math.max(5, Math.min(5999, cur + delta));
      el.customRestMin.value = Math.floor(next / 60);
      el.customRestSec.value = next % 60;
    });
  });

  el.applyCustomRestBtn.addEventListener('click', () => {
    const mins = Math.max(0, Math.min(99, Number(el.customRestMin.value) || 0));
    const secs = Math.max(0, Math.min(59, Number(el.customRestSec.value) || 0));
    const total = Math.max(5, mins * 60 + secs);
    state.restDurationSec = total;
    saveState();
    closeModal(el.customRestModal);
    resetCurrentTimer(false);
    showToast(`휴식 시간 ${formatMMSS(total * 1000)} 설정됨`);
  });

  // Custom Interval Modal
  el.customIntervalBtn.addEventListener('click', () => {
    el.intervalWorkSec.value = state.intervalConfig.workSec;
    el.intervalRestSec.value = state.intervalConfig.restSec;
    el.intervalRounds.value = state.intervalConfig.rounds;
    openModal(el.customIntervalModal);
  });

  el.applyCustomIntervalBtn.addEventListener('click', () => {
    const workSec = Math.max(5, Math.min(3600, Number(el.intervalWorkSec.value) || 30));
    const restSec = Math.max(0, Math.min(3600, Number(el.intervalRestSec.value) || 0));
    const rounds = Math.max(1, Math.min(99, Number(el.intervalRounds.value) || 5));
    state.intervalConfig = { preset: 'custom', workSec, restSec, rounds };
    saveState();
    closeModal(el.customIntervalModal);
    resetCurrentTimer(false);
    showToast(`커스텀 인터벌 ${workSec}s/${restSec}s × ${rounds}R 적용됨`);
  });

  /* ==========================================================================
     Board Preset Editor Modal
     ========================================================================== */
  let editorDraft = {
    iconType: 'emoji',
    dotId: 'barbell',
    imageData: ''
  };

  function buildEditorPickers() {
    el.emojiQuickGrid.innerHTML = QUICK_EMOJIS.map(
      (em) => `<button class="emoji-choice" data-emoji="${em}" type="button">${em}</button>`
    ).join('');

    el.emojiQuickGrid.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        el.editEmojiInput.value = btn.dataset.emoji;
        highlightEditorPickers();
      });
    });

    el.dotPickerGrid.innerHTML = DOT_ICONS.map(
      (ic) => `
        <button class="dot-choice" data-dot-id="${ic.id}" type="button">
          ${renderDotMatrixSVG(ic.id)}
          <span>${ic.name}</span>
        </button>
      `
    ).join('');

    el.dotPickerGrid.querySelectorAll('.dot-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        editorDraft.dotId = btn.dataset.dotId;
        highlightEditorPickers();
      });
    });
  }

  function highlightEditorPickers() {
    el.iconTypeTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.iconType === editorDraft.iconType);
    });
    el.emojiPickerPanel.hidden = editorDraft.iconType !== 'emoji';
    el.dotPickerPanel.hidden = editorDraft.iconType !== 'dot';
    el.imagePickerPanel.hidden = editorDraft.iconType !== 'image';

    el.emojiQuickGrid.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.emoji === el.editEmojiInput.value.trim());
    });

    el.dotPickerGrid.querySelectorAll('.dot-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.dotId === editorDraft.dotId);
    });

    if (editorDraft.imageData) {
      el.editImagePreview.src = editorDraft.imageData;
      el.editImagePreview.hidden = false;
    } else {
      el.editImagePreview.hidden = true;
      el.editImagePreview.removeAttribute('src');
    }
  }

  el.iconTypeTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      editorDraft.iconType = btn.dataset.iconType;
      highlightEditorPickers();
    });
  });

  el.editCurrentPresetBtn.addEventListener('click', () => {
    const preset = state.presets[state.activePresetIndex];
    el.editSlotLabel.value = preset.slotLabel || '';
    el.editTagText.value = preset.tag || '';
    el.editMainText.value = preset.mainText || '';
    el.editSubText.value = preset.subText || '';
    el.editAccentColor.value = preset.accent || 'amber';
    el.editFontSize.value = preset.fontSize || 'md';
    el.editMarqueeToggle.checked = Boolean(preset.marquee);
    el.editEmojiInput.value = preset.emoji || '🔥';

    editorDraft = {
      iconType: preset.iconType || 'emoji',
      dotId: preset.dotId || 'barbell',
      imageData: preset.imageData || ''
    };
    highlightEditorPickers();
    openModal(el.presetEditorModal);
  });

  // Resize uploaded image to max 280px Base64 JPEG for safe localStorage persistence
  el.editImageFile.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 280;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        editorDraft.imageData = canvas.toDataURL('image/jpeg', 0.82);
        editorDraft.iconType = 'image';
        highlightEditorPickers();
        showToast('커스텀 이미지가 로드되었습니다');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  el.clearImageBtn.addEventListener('click', () => {
    editorDraft.imageData = '';
    highlightEditorPickers();
  });

  el.savePresetBtn.addEventListener('click', () => {
    const idx = state.activePresetIndex;
    const current = state.presets[idx];
    const nextIconType =
      editorDraft.iconType === 'image' && !editorDraft.imageData ? 'emoji' : editorDraft.iconType;

    state.presets[idx] = {
      ...current,
      slotLabel: el.editSlotLabel.value.trim() || `슬롯 ${idx + 1}`,
      tag: el.editTagText.value.trim() || 'GYM BOARD',
      mainText: el.editMainText.value.trim() || '운동 진행 중',
      subText: el.editSubText.value.trim(),
      accent: el.editAccentColor.value,
      fontSize: el.editFontSize.value,
      marquee: el.editMarqueeToggle.checked,
      iconType: nextIconType,
      emoji: el.editEmojiInput.value.trim() || '🔥',
      dotId: editorDraft.dotId,
      imageData: editorDraft.imageData
    };

    saveState();
    renderBoard();
    closeModal(el.presetEditorModal);
    showToast('전광판 프리셋이 저장되었습니다');
  });

  /* ==========================================================================
     Settings & JSON Backup / Restore Modal
     ========================================================================== */
  function openSettingsModal() {
    el.oledShiftToggle.checked = Boolean(state.oledShiftEnabled);
    el.autoStartPresetToggle.checked = Boolean(state.autoStartPreset);
    el.importJsonText.value = '';
    wakeManager.updateUI();
    openModal(el.settingsModal);
  }

  el.settingsBtn.addEventListener('click', openSettingsModal);

  el.retryWakeLockBtn.addEventListener('click', async () => {
    const ok = await wakeManager.requestWakeLock();
    showToast(ok ? 'Wake Lock 활성화 성공' : 'Wake Lock 제한됨 — 폴백 유지 활성');
  });

  el.toggleFallbackBtn.addEventListener('click', () => {
    if (wakeManager.fallbackActive) {
      wakeManager.stopFallback();
      showToast('폴백 유지 비활성화');
    } else {
      wakeManager.startFallback();
      showToast('1px 무음 폴백 유지 활성화');
    }
  });

  el.oledShiftToggle.addEventListener('change', () => {
    state.oledShiftEnabled = el.oledShiftToggle.checked;
    if (!state.oledShiftEnabled) {
      el.appShell.style.transform = 'translate(0px, 0px)';
    }
    saveState();
  });

  el.autoStartPresetToggle.addEventListener('change', () => {
    state.autoStartPreset = el.autoStartPresetToggle.checked;
    saveState();
  });

  el.exportJsonBtn.addEventListener('click', () => {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    a.href = url;
    a.download = `gym-board-backup-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('JSON 백업 파일이 다운로드되었습니다');
  });

  el.copyJsonBtn.addEventListener('click', async () => {
    const payload = JSON.stringify(state, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      showToast('백업 JSON이 클립보드에 복사되었습니다');
    } catch (_) {
      el.importJsonText.value = payload;
      el.importJsonText.select();
      showToast('아래 입력창에 JSON을 표시했습니다. 복사해서 보관하세요.');
    }
  });

  function restoreFromJSON(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.presets) || parsed.presets.length === 0) {
        throw new Error('유효한 Gym Board 백업 형식이 아닙니다.');
      }
      const defaults = createDefaultState();
      state = {
        ...defaults,
        ...parsed,
        intervalConfig: {
          ...defaults.intervalConfig,
          ...(parsed.intervalConfig || {})
        },
        presets: defaults.presets.map((def, i) => ({
          ...def,
          ...(parsed.presets[i] || {})
        }))
      };
      if (state.activePresetIndex < 0 || state.activePresetIndex >= state.presets.length) {
        state.activePresetIndex = 0;
      }
      saveState();
      updateSoundUI();
      resetCurrentTimer(false);
      renderBoard();
      closeModal(el.settingsModal);
      showToast('백업 데이터가 성공적으로 복원되었습니다');
    } catch (err) {
      showToast('복원 실패: 올바른 JSON 파일인지 확인해 주세요');
    }
  }

  el.importJsonFile.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => restoreFromJSON(String(reader.result || ''));
    reader.readAsText(file);
    e.target.value = '';
  });

  el.applyJsonTextBtn.addEventListener('click', () => {
    const raw = el.importJsonText.value.trim();
    if (!raw) {
      showToast('복원할 JSON 텍스트를 입력해 주세요');
      return;
    }
    restoreFromJSON(raw);
  });

  el.resetAllBtn.addEventListener('click', () => {
    if (!window.confirm('모든 전광판 프리셋과 타이머 설정을 초기값으로 되돌릴까요?')) return;
    state = createDefaultState();
    saveState();
    updateSoundUI();
    resetCurrentTimer(false);
    renderBoard();
    closeModal(el.settingsModal);
    showToast('초기 설정으로 되돌렸습니다');
  });

  /* ==========================================================================
     Subtle OLED Burn-in Pixel Shift (Every 3 Minutes, ±2px)
     ========================================================================== */
  const SHIFT_OFFSETS = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
    [0, -1]
  ];
  let shiftIdx = 0;
  setInterval(() => {
    if (!state.oledShiftEnabled) return;
    shiftIdx = (shiftIdx + 1) % SHIFT_OFFSETS.length;
    const [dx, dy] = SHIFT_OFFSETS[shiftIdx];
    el.appShell.style.transform = `translate(${dx}px, ${dy}px)`;
  }, 180000);

  /* ==========================================================================
     Service Worker Registration & App Bootstrap
     ========================================================================== */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
          console.warn('SW registration failed:', err);
        });
      });
    }
  }

  function init() {
    buildEditorPickers();
    updateSoundUI();
    updateClock();
    setInterval(updateClock, 15000);
    resetCurrentTimer(false);
    renderBoard();
    wakeManager.requestWakeLock();
    registerServiceWorker();
  }

  init();
})();
