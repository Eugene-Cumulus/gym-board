(() => {
  'use strict';

  const STORAGE_KEY_V2 = 'gymBoardTimerState_v2';
  const STORAGE_KEY_V1 = 'gymBoardTimerState_v1';
  const MAX_PRESETS = 15;
  const IDLE_HIDE_MS = 3000;
  const I18N = window.GymI18n;

  function t(key, vars) {
    return I18N.t(state ? state.language : 'auto', key, vars);
  }

  function getLangPack() {
    return I18N.getPack(state ? state.language : 'auto');
  }

  /* ==========================================================================
     Dot-Matrix 9x9 LED Pictograms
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
        '111111111',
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

  const DOT_ANIMATIONS = [
    {
      id: 'barbell-lift',
      name: '바벨 리프팅',
      frames: [
        [
          '000000000',
          '000000000',
          '000000000',
          '010000010',
          '110000011',
          '111111111',
          '110000011',
          '010000010',
          '000000000'
        ],
        [
          '000000000',
          '000000000',
          '010000010',
          '110000011',
          '111111111',
          '110000011',
          '010000010',
          '000000000',
          '000000000'
        ],
        [
          '010000010',
          '110000011',
          '111111111',
          '110000011',
          '010000010',
          '000000000',
          '000010000',
          '000111000',
          '000000000'
        ],
        [
          '000000000',
          '000000000',
          '010000010',
          '110000011',
          '111111111',
          '110000011',
          '010000010',
          '000000000',
          '000000000'
        ]
      ]
    },
    {
      id: 'flame-flicker',
      name: '타오르는 불꽃',
      frames: [
        [
          '000010000',
          '000110000',
          '001111000',
          '011011100',
          '011111110',
          '111101110',
          '111000110',
          '011111100',
          '001111000'
        ],
        [
          '000001000',
          '000111000',
          '001101100',
          '011111100',
          '111011110',
          '111101110',
          '011000110',
          '011111100',
          '001111000'
        ],
        [
          '000100000',
          '000110000',
          '001111000',
          '011101100',
          '011111110',
          '111010110',
          '111000110',
          '011111100',
          '001111000'
        ],
        [
          '000010000',
          '001011000',
          '001111000',
          '011111100',
          '011011110',
          '111101110',
          '111000110',
          '011111100',
          '001111000'
        ]
      ]
    },
    {
      id: 'equalizer',
      name: '이퀄라이저',
      frames: [
        [
          '000000000',
          '000100000',
          '000100010',
          '010100010',
          '010101010',
          '010101010',
          '010101010',
          '010101010',
          '010101010'
        ],
        [
          '000001000',
          '010001000',
          '010001000',
          '010101000',
          '010101010',
          '010101010',
          '010101010',
          '010101010',
          '010101010'
        ],
        [
          '000000010',
          '000000010',
          '000100010',
          '000101010',
          '010101010',
          '010101010',
          '010101010',
          '010101010',
          '010101010'
        ],
        [
          '010000000',
          '010100000',
          '010101000',
          '010101000',
          '010101010',
          '010101010',
          '010101010',
          '010101010',
          '010101010'
        ]
      ]
    },
    {
      id: 'pulse-heart',
      name: '심박 펄스',
      frames: [
        [
          '000000000',
          '011000110',
          '111101111',
          '111111111',
          '111111111',
          '011111110',
          '001111100',
          '000111000',
          '000010000'
        ],
        [
          '000000000',
          '000000000',
          '001101100',
          '011111110',
          '011111110',
          '001111100',
          '000111000',
          '000010000',
          '000000000'
        ],
        [
          '011000110',
          '111101111',
          '111111111',
          '111111111',
          '111111111',
          '011111110',
          '001111100',
          '000111000',
          '000010000'
        ],
        [
          '000000000',
          '000000000',
          '001101100',
          '011111110',
          '011111110',
          '001111100',
          '000111000',
          '000010000',
          '000000000'
        ]
      ]
    },
    {
      id: 'bolt-charge',
      name: '에너지 충전',
      frames: [
        [
          '000000000',
          '000011000',
          '000110000',
          '001100000',
          '011111100',
          '000111000',
          '000010000',
          '000000000',
          '000000000'
        ],
        [
          '000011000',
          '000110000',
          '001100000',
          '011111100',
          '000111100',
          '000011000',
          '000110000',
          '001100000',
          '010000000'
        ],
        [
          '100011001',
          '000110000',
          '001100000',
          '011111100',
          '000111100',
          '000011000',
          '000110000',
          '001100000',
          '110000001'
        ],
        [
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
      ]
    },
    {
      id: 'wave-welcome',
      name: '환영 웨이브',
      frames: [
        [
          '000000000',
          '001000000',
          '000100000',
          '000010000',
          '000001000',
          '000010000',
          '000100000',
          '001000000',
          '000000000'
        ],
        [
          '000000000',
          '010010000',
          '001001000',
          '000100100',
          '000010010',
          '000100100',
          '001001000',
          '010010000',
          '000000000'
        ],
        [
          '000000000',
          '001001000',
          '000100100',
          '000010010',
          '000001001',
          '000010010',
          '000100100',
          '001001000',
          '000000000'
        ],
        [
          '000000000',
          '000010010',
          '000001001',
          '000000100',
          '000000010',
          '000000100',
          '000001001',
          '000010010',
          '000000000'
        ]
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

  const QUICK_ROUNDS = {
    tabata: { workSec: 20, restSec: 10, rounds: 8 },
    emom: { workSec: 60, restSec: 0, rounds: 10 },
    hiit: { workSec: 40, restSec: 20, rounds: 8 }
  };

  function createDefaultState(langPref = 'auto') {
    const pack = I18N.getPack(langPref);
    const dp = pack.defaultPresets;
    return {
      version: 2,
      language: langPref,
      soundEnabled: true,
      oledShiftEnabled: true,
      paneCount: 2,
      activePresetIndex: 0,
      panes: [
        {
          id: 'pane-1',
          type: 'countdown',
          theme: 'black',
          durationSec: 90,
          workSec: 20,
          restSec: 10,
          rounds: 8,
          label: '',
          digitColor: 'auto',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'clean',
          effect: 'none',
          iconType: 'none',
          emoji: '⏱️',
          dotId: 'clock',
          dotAnimId: 'flame-flicker',
          boardPresetIndex: 1
        },
        {
          id: 'pane-2',
          type: 'board',
          theme: 'black',
          durationSec: 90,
          workSec: 20,
          restSec: 10,
          rounds: 8,
          label: '',
          digitColor: 'auto',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'clean',
          effect: 'none',
          iconType: 'none',
          emoji: '⏱️',
          dotId: 'clock',
          dotAnimId: 'barbell-lift',
          boardPresetIndex: 0
        },
        {
          id: 'pane-3',
          type: 'stopwatch',
          theme: 'teal',
          durationSec: 60,
          workSec: 20,
          restSec: 10,
          rounds: 8,
          label: '',
          digitColor: 'auto',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'clean',
          effect: 'none',
          iconType: 'none',
          emoji: '⏱️',
          dotId: 'clock',
          dotAnimId: 'pulse-heart',
          boardPresetIndex: 2
        },
        {
          id: 'pane-4',
          type: 'rounds',
          theme: 'crimson',
          durationSec: 60,
          workSec: 20,
          restSec: 10,
          rounds: 8,
          label: '',
          digitColor: 'auto',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'clean',
          effect: 'none',
          iconType: 'none',
          emoji: '🔥',
          dotId: 'fire',
          dotAnimId: 'bolt-charge',
          boardPresetIndex: 3
        }
      ],
      presets: [
        {
          id: 'slot-1',
          slotLabel: dp[0].slotLabel,
          tag: dp[0].tag,
          mainText: dp[0].mainText,
          subText: dp[0].subText,
          accent: 'amber',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'clean',
          effect: 'none',
          iconType: 'emoji',
          emoji: '🔥',
          dotId: 'barbell',
          dotAnimId: 'flame-flicker',
          imageData: ''
        },
        {
          id: 'slot-2',
          slotLabel: dp[1].slotLabel,
          tag: dp[1].tag,
          mainText: dp[1].mainText,
          subText: dp[1].subText,
          accent: 'green',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'clean',
          effect: 'none',
          iconType: 'emoji',
          emoji: '🤝',
          dotId: 'handshake',
          dotAnimId: 'wave-welcome',
          imageData: ''
        },
        {
          id: 'slot-3',
          slotLabel: dp[2].slotLabel,
          tag: dp[2].tag,
          mainText: dp[2].mainText,
          subText: dp[2].subText,
          accent: 'white',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'led',
          effect: 'none',
          iconType: 'dotAnim',
          emoji: '🎧',
          dotId: 'headphones',
          dotAnimId: 'equalizer',
          imageData: ''
        },
        {
          id: 'slot-4',
          slotLabel: dp[3].slotLabel,
          tag: dp[3].tag,
          mainText: dp[3].mainText,
          subText: dp[3].subText,
          accent: 'cyan',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'led',
          effect: 'scan',
          iconType: 'dotAnim',
          emoji: '💪',
          dotId: 'dumbbell',
          dotAnimId: 'barbell-lift',
          imageData: ''
        },
        {
          id: 'slot-5',
          slotLabel: dp[4].slotLabel,
          tag: dp[4].tag,
          mainText: dp[4].mainText,
          subText: dp[4].subText,
          accent: 'amber',
          fontSize: 'md',
          align: 'center',
          displayStyle: 'led',
          effect: 'marquee',
          iconType: 'dotAnim',
          emoji: '⚡',
          dotId: 'bolt',
          dotAnimId: 'bolt-charge',
          imageData: ''
        }
      ]
    };
  }

  function loadState() {
    const defaults = createDefaultState();
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        return mergeState(defaults, parsed);
      }
      // Migrate presets gracefully from v1 if present
      const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
      if (rawV1) {
        const v1 = JSON.parse(rawV1);
        if (v1 && Array.isArray(v1.presets)) {
          return mergeState(defaults, {
            soundEnabled: v1.soundEnabled,
            oledShiftEnabled: v1.oledShiftEnabled,
            activePresetIndex: v1.activePresetIndex,
            presets: v1.presets
          });
        }
      }
      return defaults;
    } catch (err) {
      console.warn('State parse fallback:', err);
      return defaults;
    }
  }

  function mergeState(defaults, parsed) {
    if (!parsed || typeof parsed !== 'object') return defaults;
    const validLangs = ['auto', ...I18N.SUPPORTED_LANGS];
    const merged = {
      ...defaults,
      language: validLangs.includes(parsed.language) ? parsed.language : 'auto',
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : defaults.soundEnabled,
      oledShiftEnabled: typeof parsed.oledShiftEnabled === 'boolean' ? parsed.oledShiftEnabled : defaults.oledShiftEnabled,
      paneCount: [1, 2, 3, 4].includes(Number(parsed.paneCount)) ? Number(parsed.paneCount) : defaults.paneCount,
      activePresetIndex: Number.isInteger(parsed.activePresetIndex) ? parsed.activePresetIndex : defaults.activePresetIndex
    };

    if (Array.isArray(parsed.panes) && parsed.panes.length >= 4) {
      merged.panes = parsed.panes.slice(0, 4).map((p, idx) => {
        const base = {
          ...defaults.panes[idx],
          ...p,
          id: p.id || defaults.panes[idx].id
        };
        if (!['md', 'lg', 'xl'].includes(base.fontSize)) {
          base.fontSize = 'md';
        }
        if (base.boardData && typeof base.boardData === 'object') {
          base.boardData = normalizeBoardPreset(base.boardData, defaults.presets[idx % defaults.presets.length]);
        }
        return base;
      });
    } else {
      merged.panes = defaults.panes;
    }

    if (Array.isArray(parsed.presets) && parsed.presets.length >= 1) {
      merged.presets = parsed.presets.slice(0, MAX_PRESETS).map((p, idx) =>
        normalizeBoardPreset(p, defaults.presets[idx % defaults.presets.length])
      );
    } else {
      merged.presets = defaults.presets;
    }

    if (merged.activePresetIndex < 0 || merged.activePresetIndex >= merged.presets.length) {
      merged.activePresetIndex = 0;
    }

    // Ensure every pane has its own independent boardData copy (migrating from old global activePresetIndex cleanly)
    merged.panes.forEach((pane, idx) => {
      if (!pane.boardData) {
        const presetIdx = Number.isInteger(pane.boardPresetIndex)
          ? Math.max(0, Math.min(merged.presets.length - 1, pane.boardPresetIndex))
          : pane.type === 'board'
            ? merged.activePresetIndex
            : idx % merged.presets.length;
        pane.boardPresetIndex = presetIdx;
        pane.boardData = clonePreset(merged.presets[presetIdx]);
      }
    });

    return merged;
  }

  function normalizeBoardPreset(p, fallback) {
    const base = { ...fallback, ...p };
    if (!base.effect) {
      base.effect = p && p.marquee ? 'marquee' : 'none';
    }
    if (!base.align) base.align = 'center';
    if (!base.displayStyle) base.displayStyle = 'clean';
    if (!base.dotAnimId) base.dotAnimId = fallback.dotAnimId || 'barbell-lift';
    return base;
  }

  function clonePreset(preset) {
    return JSON.parse(JSON.stringify(preset));
  }

  function getPaneBoardData(pane, idx = 0) {
    if (!pane.boardData) {
      const pIdx = Number.isInteger(pane.boardPresetIndex)
        ? Math.max(0, Math.min(state.presets.length - 1, pane.boardPresetIndex))
        : idx % state.presets.length;
      pane.boardPresetIndex = pIdx;
      pane.boardData = clonePreset(state.presets[pIdx]);
    }
    return pane.boardData;
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
    } catch (err) {
      console.error('Save failed:', err);
      showToast(t('toastStorageFull'));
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
    splitBtns: Array.from(document.querySelectorAll('.split-btn')),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    soundIcon: document.getElementById('soundIcon'),
    settingsBtn: document.getElementById('settingsBtn'),
    paneGrid: document.getElementById('paneGrid'),

    // Pane Config Modal
    paneConfigModal: document.getElementById('paneConfigModal'),
    paneTypeBtns: Array.from(document.querySelectorAll('#paneTypeGrid [data-pane-type]')),
    cfgCountdownSection: document.getElementById('cfgCountdownSection'),
    cfgRoundsSection: document.getElementById('cfgRoundsSection'),
    cfgStopwatchSection: document.getElementById('cfgStopwatchSection'),
    cfgBoardSection: document.getElementById('cfgBoardSection'),
    cfgTimerDesignSection: document.getElementById('cfgTimerDesignSection'),
    cfgPaneLabel: document.getElementById('cfgPaneLabel'),
    cfgDigitColor: document.getElementById('cfgDigitColor'),
    cfgTimerSize: document.getElementById('cfgTimerSize'),
    cfgTimerAlign: document.getElementById('cfgTimerAlign'),
    cfgTimerStyle: document.getElementById('cfgTimerStyle'),
    cfgTimerEffect: document.getElementById('cfgTimerEffect'),
    timerIconTypeTabs: Array.from(document.querySelectorAll('#timerIconTypeTabs [data-timer-icon-type]')),
    timerEmojiPanel: document.getElementById('timerEmojiPanel'),
    cfgTimerEmojiInput: document.getElementById('cfgTimerEmojiInput'),
    timerEmojiQuickGrid: document.getElementById('timerEmojiQuickGrid'),
    timerDotPanel: document.getElementById('timerDotPanel'),
    timerDotPickerGrid: document.getElementById('timerDotPickerGrid'),
    timerDotAnimPanel: document.getElementById('timerDotAnimPanel'),
    timerDotAnimPickerGrid: document.getElementById('timerDotAnimPickerGrid'),
    cfgHours: document.getElementById('cfgHours'),
    cfgMinutes: document.getElementById('cfgMinutes'),
    cfgSeconds: document.getElementById('cfgSeconds'),
    cfgTimePreview: document.getElementById('cfgTimePreview'),
    cfgWorkSec: document.getElementById('cfgWorkSec'),
    cfgRestSec: document.getElementById('cfgRestSec'),
    cfgRoundsCount: document.getElementById('cfgRoundsCount'),
    paneThemeBtns: Array.from(document.querySelectorAll('#paneThemeRow [data-theme]')),
    cfgMoveUpBtn: document.getElementById('cfgMoveUpBtn'),
    cfgMoveDownBtn: document.getElementById('cfgMoveDownBtn'),
    savePaneConfigBtn: document.getElementById('savePaneConfigBtn'),

    // Board Preset Selector & Editor Modal
    boardEditorModal: document.getElementById('boardEditorModal'),
    boardEditorTitle: document.getElementById('boardEditorTitle'),
    presetCountLabel: document.getElementById('presetCountLabel'),
    deletePresetBtn: document.getElementById('deletePresetBtn'),
    modalPresetSlots: document.getElementById('modalPresetSlots'),
    saveToPresetSlotToggle: document.getElementById('saveToPresetSlotToggle'),
    editSlotLabel: document.getElementById('editSlotLabel'),
    editTagText: document.getElementById('editTagText'),
    editMainText: document.getElementById('editMainText'),
    editSubText: document.getElementById('editSubText'),
    editAccentColor: document.getElementById('editAccentColor'),
    editFontSize: document.getElementById('editFontSize'),
    editTextAlign: document.getElementById('editTextAlign'),
    editDisplayStyle: document.getElementById('editDisplayStyle'),
    editBoardEffect: document.getElementById('editBoardEffect'),
    iconTypeTabs: Array.from(document.querySelectorAll('#iconTypeTabs [data-icon-type]')),
    emojiPickerPanel: document.getElementById('emojiPickerPanel'),
    editEmojiInput: document.getElementById('editEmojiInput'),
    emojiQuickGrid: document.getElementById('emojiQuickGrid'),
    dotPickerPanel: document.getElementById('dotPickerPanel'),
    dotPickerGrid: document.getElementById('dotPickerGrid'),
    dotAnimPickerPanel: document.getElementById('dotAnimPickerPanel'),
    dotAnimPickerGrid: document.getElementById('dotAnimPickerGrid'),
    imagePickerPanel: document.getElementById('imagePickerPanel'),
    editImagePreview: document.getElementById('editImagePreview'),
    editImageFile: document.getElementById('editImageFile'),
    clearImageBtn: document.getElementById('clearImageBtn'),
    savePresetBtn: document.getElementById('savePresetBtn'),

    // Settings Modal
    settingsModal: document.getElementById('settingsModal'),
    languageSelect: document.getElementById('languageSelect'),
    langCurrentHint: document.getElementById('langCurrentHint'),
    wakeDetailText: document.getElementById('wakeDetailText'),
    retryWakeLockBtn: document.getElementById('retryWakeLockBtn'),
    toggleFallbackBtn: document.getElementById('toggleFallbackBtn'),
    oledShiftToggle: document.getElementById('oledShiftToggle'),
    exportJsonBtn: document.getElementById('exportJsonBtn'),
    copyJsonBtn: document.getElementById('copyJsonBtn'),
    importJsonFile: document.getElementById('importJsonFile'),
    importJsonText: document.getElementById('importJsonText'),
    applyJsonTextBtn: document.getElementById('applyJsonTextBtn'),
    resetAllBtn: document.getElementById('resetAllBtn'),

    toast: document.getElementById('toast')
  };

  /* ==========================================================================
     Utilities (Toast, HTML Escape, Formatting)
     ========================================================================== */
  let toastTimeout = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatCountdown(ms) {
    const clamped = Math.max(0, ms);
    const totalSec = Math.ceil(clamped / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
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

  /* ==========================================================================
     Web Audio API Sound Engine & Visual Flash
     ========================================================================== */
  let audioCtx = null;

  function ensureAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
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
        el.wakeDetailText.textContent = t('wakeOnDetail');
      } else if (this.fallbackActive) {
        badge.classList.add('is-fallback');
        el.wakeBadgeText.textContent = 'AWAKE FB';
        el.wakeDetailText.textContent = t('wakeFbDetail', { reason: this.lastReason });
      } else {
        badge.classList.add('is-off');
        el.wakeBadgeText.textContent = 'AWAKE OFF';
        el.wakeDetailText.textContent = t('wakeOffDetail', { reason: this.lastReason });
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
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
          this.fallbackVideo = video;
        }
        this.fallbackInterval = setInterval(paint, 10000);
        this.fallbackActive = true;
      } catch (_) {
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
    if (document.visibilityState === 'visible') wakeManager.requestWakeLock();
  });

  document.addEventListener(
    'pointerdown',
    () => {
      ensureAudioContext();
      if (!wakeManager.sentinel) wakeManager.requestWakeLock();
    },
    { passive: true }
  );

  /* ==========================================================================
     Independent Per-Pane Timer Runtime Engine
     ========================================================================== */
  const runtimeMap = new Map();
  const lastTapTimeMap = new Map();
  let rafId = null;

  function createRuntime(pane) {
    return {
      running: false,
      lastWarnSec: null,
      // countdown
      cdTotalMs: Math.max(1000, (pane.durationSec || 90) * 1000),
      cdRemainingMs: Math.max(1000, (pane.durationSec || 90) * 1000),
      cdEndTime: 0,
      cdFinished: false,
      // stopwatch
      swElapsedMs: 0,
      swStartTime: 0,
      swLastLapMs: 0,
      laps: [],
      // rounds
      intPhase: 'work', // 'work' | 'rest' | 'done'
      intRound: 1,
      intPhaseTotalMs: Math.max(1000, (pane.workSec || 20) * 1000),
      intRemainingMs: Math.max(1000, (pane.workSec || 20) * 1000),
      intEndTime: 0
    };
  }

  function getRuntime(pane) {
    if (!runtimeMap.has(pane.id)) {
      runtimeMap.set(pane.id, createRuntime(pane));
    }
    return runtimeMap.get(pane.id);
  }

  function resetPaneRuntime(pane) {
    const rt = createRuntime(pane);
    runtimeMap.set(pane.id, rt);
    patchPaneDOM(pane);
  }

  function togglePaneTimer(pane) {
    if (pane.type === 'board') return;
    ensureAudioContext();
    wakeManager.requestWakeLock();

    const rt = getRuntime(pane);
    const now = performance.now();

    if (rt.running) {
      // Pause
      if (pane.type === 'countdown') {
        rt.cdRemainingMs = Math.max(0, rt.cdEndTime - now);
      } else if (pane.type === 'stopwatch') {
        rt.swElapsedMs = Math.max(0, now - rt.swStartTime);
      } else if (pane.type === 'rounds') {
        rt.intRemainingMs = Math.max(0, rt.intEndTime - now);
      }
      rt.running = false;
      patchPaneDOM(pane);
    } else {
      // Start / Resume
      if (pane.type === 'countdown') {
        if (rt.cdFinished || rt.cdRemainingMs <= 0) {
          rt.cdTotalMs = Math.max(1000, (pane.durationSec || 90) * 1000);
          rt.cdRemainingMs = rt.cdTotalMs;
          rt.cdFinished = false;
        }
        rt.cdEndTime = now + rt.cdRemainingMs;
      } else if (pane.type === 'stopwatch') {
        rt.swStartTime = now - rt.swElapsedMs;
      } else if (pane.type === 'rounds') {
        if (rt.intPhase === 'done') {
          rt.intPhase = 'work';
          rt.intRound = 1;
          rt.intPhaseTotalMs = Math.max(1000, (pane.workSec || 20) * 1000);
          rt.intRemainingMs = rt.intPhaseTotalMs;
        }
        rt.intEndTime = now + rt.intRemainingMs;
      }
      rt.running = true;
      rt.lastWarnSec = null;
      patchPaneDOM(pane);
      ensureLoopRunning();
    }
  }

  function recordStopwatchLap(pane) {
    const rt = getRuntime(pane);
    const totalMs = rt.running ? Math.max(0, performance.now() - rt.swStartTime) : rt.swElapsedMs;
    if (totalMs <= 0) return;
    const splitMs = totalMs - rt.swLastLapMs;
    rt.swLastLapMs = totalMs;
    rt.laps.unshift({ num: rt.laps.length + 1, splitMs, totalMs });
    playSound('lap');
    patchPaneDOM(pane);
  }

  function handleWarning(rt, remainingMs) {
    const secLeft = Math.ceil(remainingMs / 1000);
    if (secLeft >= 1 && secLeft <= 3 && secLeft !== rt.lastWarnSec) {
      rt.lastWarnSec = secLeft;
      playSound('tick');
      triggerFlash(secLeft === 1 ? 'flash-danger' : 'flash-warn', 260);
    }
  }

  function advanceRoundsPhase(pane, rt, now) {
    const roundsTotal = Math.max(1, pane.rounds || 8);
    const workMs = Math.max(1000, (pane.workSec || 20) * 1000);
    const restMs = Math.max(0, (pane.restSec || 0) * 1000);
    rt.lastWarnSec = null;

    if (rt.intPhase === 'work') {
      if (restMs > 0) {
        if (rt.intRound >= roundsTotal) {
          rt.intPhase = 'done';
          rt.intRemainingMs = 0;
          rt.running = false;
          playSound('done');
          triggerFlash('flash-done', 600);
          return;
        }
        rt.intPhase = 'rest';
        rt.intPhaseTotalMs = restMs;
        rt.intRemainingMs = restMs;
        rt.intEndTime = now + restMs;
        playSound('rest');
        triggerFlash('flash-warn', 320);
      } else {
        if (rt.intRound >= roundsTotal) {
          rt.intPhase = 'done';
          rt.intRemainingMs = 0;
          rt.running = false;
          playSound('done');
          triggerFlash('flash-done', 600);
          return;
        }
        rt.intRound += 1;
        rt.intPhase = 'work';
        rt.intPhaseTotalMs = workMs;
        rt.intRemainingMs = workMs;
        rt.intEndTime = now + workMs;
        playSound('work');
        triggerFlash('flash-done', 300);
      }
    } else if (rt.intPhase === 'rest') {
      rt.intRound += 1;
      rt.intPhase = 'work';
      rt.intPhaseTotalMs = workMs;
      rt.intRemainingMs = workMs;
      rt.intEndTime = now + workMs;
      playSound('work');
      triggerFlash('flash-done', 300);
    }
  }

  function ensureLoopRunning() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(masterTick);
  }

  function masterTick() {
    const now = performance.now();
    let anyRunning = false;

    for (let i = 0; i < state.panes.length; i++) {
      const pane = state.panes[i];
      if (pane.type === 'board') continue;
      const rt = getRuntime(pane);
      if (!rt.running) continue;

      if (pane.type === 'countdown') {
        rt.cdRemainingMs = Math.max(0, rt.cdEndTime - now);
        if (rt.cdRemainingMs > 0) {
          handleWarning(rt, rt.cdRemainingMs);
          anyRunning = true;
        } else {
          rt.cdRemainingMs = 0;
          rt.cdFinished = true;
          rt.running = false;
          playSound('done');
          triggerFlash('flash-done', 600);
        }
      } else if (pane.type === 'stopwatch') {
        rt.swElapsedMs = Math.max(0, now - rt.swStartTime);
        anyRunning = true;
      } else if (pane.type === 'rounds') {
        rt.intRemainingMs = Math.max(0, rt.intEndTime - now);
        if (rt.intRemainingMs > 0) {
          handleWarning(rt, rt.intRemainingMs);
          anyRunning = true;
        } else {
          advanceRoundsPhase(pane, rt, now);
          if (rt.running) anyRunning = true;
        }
      }

      if (i < state.paneCount) {
        patchPaneDOM(pane);
      }
    }

    if (anyRunning) {
      rafId = requestAnimationFrame(masterTick);
    } else {
      rafId = null;
    }
  }

  /* ==========================================================================
     Dot-Matrix SVG & Live Dot-Matrix Animation Renderer
     ========================================================================== */
  let dotAnimFrameTick = 0;

  function renderDotGridSVG(grid) {
    const dots = [];
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      for (let c = 0; c < row.length; c++) {
        const lit = row[c] === '1';
        const cx = 6 + c * 10;
        const cy = 6 + r * 10;
        dots.push(
          `<circle cx="${cx}" cy="${cy}" r="${lit ? 3.9 : 1.6}" fill="${lit ? 'currentColor' : 'rgba(255,255,255,0.1)'}" />`
        );
      }
    }
    return `<svg viewBox="0 0 92 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${dots.join('')}</svg>`;
  }

  function renderDotMatrixSVG(dotId) {
    const icon = DOT_ICONS.find((d) => d.id === dotId) || DOT_ICONS[0];
    return renderDotGridSVG(icon.grid);
  }

  function renderDotAnimSVG(animId, frameOffset = dotAnimFrameTick) {
    const anim = DOT_ANIMATIONS.find((a) => a.id === animId) || DOT_ANIMATIONS[0];
    const grid = anim.frames[frameOffset % anim.frames.length];
    return renderDotGridSVG(grid);
  }

  function renderPresetVisualHTML(preset) {
    if (preset.iconType === 'image' && preset.imageData) {
      return `<img src="${preset.imageData}" alt="커스텀 로고" />`;
    }
    if (preset.iconType === 'dotAnim') {
      const animId = preset.dotAnimId || DOT_ANIMATIONS[0].id;
      return `<span class="dot-anim-host" data-dot-anim="${escapeHTML(animId)}">${renderDotAnimSVG(animId)}</span>`;
    }
    if (preset.iconType === 'dot') {
      return renderDotMatrixSVG(preset.dotId);
    }
    return `<span>${escapeHTML(preset.emoji || '🔥')}</span>`;
  }

  setInterval(() => {
    const hosts = document.querySelectorAll('[data-dot-anim]');
    if (hosts.length === 0) return;
    dotAnimFrameTick = (dotAnimFrameTick + 1) % 4;
    hosts.forEach((host) => {
      host.innerHTML = renderDotAnimSVG(host.dataset.dotAnim, dotAnimFrameTick);
    });
  }, 320);

  /* ==========================================================================
     Render 1~4 Split Pane Grid & Fine-Grained DOM Patching
     ========================================================================== */
  function renderSplitButtons() {
    el.splitBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.split) === state.paneCount);
    });
  }

  function movePane(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= state.paneCount) return;
    const temp = state.panes[index];
    state.panes[index] = state.panes[target];
    state.panes[target] = temp;
    saveState();
    renderPaneGrid();
  }

  function renderPaneGrid() {
    el.paneGrid.dataset.count = String(state.paneCount);
    renderSplitButtons();

    const visiblePanes = state.panes.slice(0, state.paneCount);

    el.paneGrid.innerHTML = visiblePanes
      .map((pane, idx) => {
        const upDisabled = idx === 0 ? 'disabled' : '';
        const downDisabled = idx === visiblePanes.length - 1 ? 'disabled' : '';

        if (pane.type === 'board') {
          const boardData = getPaneBoardData(pane, idx);
          const boardEffect = boardData.effect || (boardData.marquee ? 'marquee' : 'none');
          return `
            <section
              class="pane pane-board"
              data-pane-id="${pane.id}"
              data-pane-index="${idx}"
              data-theme="${pane.theme || 'black'}"
              data-accent="${boardData.accent || 'amber'}"
              data-size="${boardData.fontSize || 'md'}"
              data-align="${boardData.align || 'center'}"
              data-style="${boardData.displayStyle || 'clean'}"
              data-effect="${boardEffect}"
              aria-label="전광판 보드 #${idx + 1}"
            >
              <div class="board-scanline" aria-hidden="true"></div>
              <div class="pane-bar">
                <button class="pane-label-pill" data-action="open-board" type="button">
                  <span class="pane-live-dot is-amber"></span>
                  <span>${escapeHTML(boardData.tag || 'GYM BOARD')}</span>
                </button>
                <div class="pane-actions">
                  ${state.paneCount > 1 ? `<button class="pane-micro-btn" data-action="move-up" ${upDisabled} type="button" aria-label="위로 이동" title="위로 이동">↑</button>` : ''}
                  ${state.paneCount > 1 ? `<button class="pane-micro-btn" data-action="move-down" ${downDisabled} type="button" aria-label="아래로 이동" title="아래로 이동">↓</button>` : ''}
                  <button class="pane-micro-btn" data-action="config-pane" type="button" aria-label="블록 설정" title="블록 설정">⚙</button>
                </div>
              </div>

              <div class="pane-body" data-action="open-board" role="button" tabindex="0" aria-label="전광판 터치하여 개별 설정 및 프리셋 선택">
                <div class="board-body-inner">
                  <div class="board-visual">${renderPresetVisualHTML(boardData)}</div>
                  <div class="board-copy">
                    <div class="board-main-wrap ${boardEffect === 'marquee' ? 'is-marquee' : ''}">
                      <div class="board-main-text">${escapeHTML(boardData.mainText || '')}</div>
                    </div>
                    ${boardData.subText ? `<div class="board-sub-text">${escapeHTML(boardData.subText)}</div>` : ''}
                  </div>
                </div>
                <span class="board-tap-hint">${escapeHTML(t('tapToEdit'))}</span>
              </div>
            </section>
          `;
        }

        // Timer pane (countdown / stopwatch / rounds) with full design customization
        const defaultTypeLabel =
          pane.type === 'countdown'
            ? t('typeCountdown')
            : pane.type === 'stopwatch'
              ? t('typeStopwatch')
              : t('typeRounds');
        const typeLabel = (pane.label && pane.label.trim()) ? pane.label.trim() : defaultTypeLabel;
        const hasTimerIcon = pane.iconType && pane.iconType !== 'none';

        return `
          <section
            class="pane pane-timer"
            data-pane-id="${pane.id}"
            data-pane-index="${idx}"
            data-type="${pane.type}"
            data-theme="${pane.theme || 'black'}"
            data-accent="${pane.digitColor || 'auto'}"
            data-size="${pane.fontSize || 'md'}"
            data-align="${pane.align || 'center'}"
            data-style="${pane.displayStyle || 'clean'}"
            data-effect="${pane.effect || 'none'}"
            aria-label="${escapeHTML(typeLabel)} 타이머"
          >
            <div class="board-scanline" aria-hidden="true"></div>
            <div class="pane-bar">
              <button class="pane-label-pill" data-action="config-pane" type="button" title="타이머 설정">
                <span class="pane-live-dot is-idle" data-role="live-dot"></span>
                <span data-role="pane-title">${escapeHTML(typeLabel)}</span>
              </button>
              <div class="pane-actions">
                ${pane.type === 'stopwatch' ? `<button class="pane-micro-btn" data-action="lap" type="button" aria-label="랩 기록" title="랩 기록">L</button>` : ''}
                <button class="pane-micro-btn" data-action="reset" type="button" aria-label="리셋" title="리셋">↺</button>
                ${state.paneCount > 1 ? `<button class="pane-micro-btn" data-action="move-up" ${upDisabled} type="button" aria-label="위로 이동" title="위로 이동">↑</button>` : ''}
                ${state.paneCount > 1 ? `<button class="pane-micro-btn" data-action="move-down" ${downDisabled} type="button" aria-label="아래로 이동" title="아래로 이동">↓</button>` : ''}
                <button class="pane-micro-btn" data-action="config-pane" type="button" aria-label="블록 설정" title="블록 설정">⚙</button>
              </div>
            </div>

            <div class="pane-body" data-action="toggle-timer" role="button" tabindex="0" aria-label="터치하여 타이머 시작 또는 일시정지">
              ${hasTimerIcon ? `<div class="timer-visual">${renderPresetVisualHTML(pane)}</div>` : ''}
              <div class="timer-readout">
                <span class="pane-digits" data-role="digits">00:00</span>
                <span class="pane-sub-digits" data-role="sub-digits" hidden>.00</span>
              </div>
              <div class="pane-status-hint" data-role="hint">${escapeHTML(t('tapToStart'))}</div>
            </div>

            <div class="pane-progress-track" data-role="progress-track">
              <div class="pane-progress-fill" data-role="progress-fill"></div>
            </div>
          </section>
        `;
      })
      .join('');

    // Wire events and patch initial timer values
    visiblePanes.forEach((pane, idx) => {
      const node = el.paneGrid.querySelector(`[data-pane-id="${pane.id}"]`);
      if (!node) return;

      node.addEventListener('click', (e) => {
        const actionEl = e.target.closest('[data-action]');
        if (!actionEl) return;
        const action = actionEl.dataset.action;

        if (action === 'move-up') {
          e.stopPropagation();
          movePane(idx, -1);
        } else if (action === 'move-down') {
          e.stopPropagation();
          movePane(idx, 1);
        } else if (action === 'config-pane') {
          e.stopPropagation();
          openPaneConfigModal(idx);
        } else if (action === 'reset') {
          e.stopPropagation();
          resetPaneRuntime(pane);
        } else if (action === 'lap') {
          e.stopPropagation();
          recordStopwatchLap(pane);
        } else if (action === 'toggle-timer') {
          if (pane.type === 'countdown') {
            const now = performance.now();
            const prev = lastTapTimeMap.get(pane.id) || 0;
            if (prev > 0 && now - prev < 350) {
              lastTapTimeMap.set(pane.id, 0);
              resetPaneRuntime(pane);
              playSound('lap');
              showToast(t('toastCountdownReset', { time: formatCountdown((pane.durationSec || 90) * 1000) }));
            } else {
              lastTapTimeMap.set(pane.id, now);
              togglePaneTimer(pane);
            }
          } else {
            togglePaneTimer(pane);
          }
        } else if (action === 'open-board') {
          openBoardEditorModal(idx);
        }
      });

      if (pane.type !== 'board') {
        patchPaneDOM(pane);
      }
    });
  }

  function patchPaneDOM(pane) {
    const node = el.paneGrid.querySelector(`[data-pane-id="${pane.id}"]`);
    if (!node || pane.type === 'board') return;

    const rt = getRuntime(pane);
    const digitsEl = node.querySelector('[data-role="digits"]');
    const subDigitsEl = node.querySelector('[data-role="sub-digits"]');
    const hintEl = node.querySelector('[data-role="hint"]');
    const liveDotEl = node.querySelector('[data-role="live-dot"]');
    const titleEl = node.querySelector('[data-role="pane-title"]');
    const progressTrackEl = node.querySelector('[data-role="progress-track"]');
    const progressFillEl = node.querySelector('[data-role="progress-fill"]');

    node.classList.remove('is-running', 'is-rest-phase', 'is-warning');
    liveDotEl.classList.remove('is-idle', 'is-amber');

    if (pane.type === 'countdown') {
      const formatted = formatCountdown(rt.cdRemainingMs);
      digitsEl.textContent = formatted;
      digitsEl.classList.toggle('is-long-time', formatted.length >= 7);
      subDigitsEl.hidden = true;
      titleEl.textContent = (pane.label && pane.label.trim()) ? pane.label.trim() : t('typeCountdown');
      const isIdleFull = !rt.running && !rt.cdFinished && rt.cdRemainingMs >= rt.cdTotalMs;
      progressTrackEl.hidden = isIdleFull;

      const pct = rt.cdTotalMs > 0 ? (rt.cdRemainingMs / rt.cdTotalMs) * 100 : 0;
      progressFillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;

      const secLeft = Math.ceil(rt.cdRemainingMs / 1000);
      if (rt.cdFinished) {
        hintEl.textContent = t('doneTapRestart');
        liveDotEl.classList.add('is-idle');
      } else if (rt.running) {
        node.classList.add('is-running');
        if (secLeft <= 3 && secLeft > 0) {
          node.classList.add('is-warning');
          hintEl.textContent = `${secLeft}${t('leftSuffix')}`;
        } else {
          hintEl.textContent = t('runningTapPause');
        }
      } else {
        liveDotEl.classList.add('is-idle');
        hintEl.textContent = rt.cdRemainingMs < rt.cdTotalMs ? t('pausedTapResume') : t('tapToStart');
      }
    } else if (pane.type === 'stopwatch') {
      const parts = formatStopwatchParts(rt.swElapsedMs);
      digitsEl.textContent = parts.main;
      digitsEl.classList.toggle('is-long-time', parts.main.length >= 7);
      subDigitsEl.textContent = parts.sub;
      subDigitsEl.hidden = false;
      titleEl.textContent = (pane.label && pane.label.trim()) ? pane.label.trim() : t('typeStopwatch');
      progressTrackEl.hidden = true;

      if (rt.running) {
        node.classList.add('is-running');
      } else {
        liveDotEl.classList.add('is-idle');
      }

      if (rt.laps.length > 0) {
        const latest = rt.laps[0];
        const sp = formatStopwatchParts(latest.splitMs);
        hintEl.textContent = `LAP #${latest.num}  +${sp.main}${sp.sub}`;
      } else if (rt.running) {
        hintEl.textContent = t('runningTapPause');
      } else {
        hintEl.textContent = rt.swElapsedMs > 0 ? t('pausedTapResume') : t('tapToStart');
      }
    } else if (pane.type === 'rounds') {
      const totalRounds = Math.max(1, pane.rounds || 8);
      const formatted = formatCountdown(rt.intRemainingMs);
      digitsEl.textContent = formatted;
      digitsEl.classList.toggle('is-long-time', formatted.length >= 7);
      subDigitsEl.hidden = true;
      const roundsLabelBase = (pane.label && pane.label.trim()) ? pane.label.trim() : t('typeRounds');
      titleEl.textContent = `${roundsLabelBase} ${rt.intRound}/${totalRounds}`;
      const isRoundsIdleFull = !rt.running && rt.intPhase === 'work' && rt.intRound === 1 && rt.intRemainingMs >= rt.intPhaseTotalMs;
      progressTrackEl.hidden = isRoundsIdleFull;

      const pct = rt.intPhaseTotalMs > 0 ? (rt.intRemainingMs / rt.intPhaseTotalMs) * 100 : 0;
      progressFillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;

      const secLeft = Math.ceil(rt.intRemainingMs / 1000);
      if (rt.intPhase === 'done') {
        hintEl.textContent = t('completeTapRestart');
        liveDotEl.classList.add('is-idle');
      } else if (rt.running) {
        node.classList.add('is-running');
        if (rt.intPhase === 'rest') {
          node.classList.add('is-rest-phase');
          liveDotEl.classList.add('is-amber');
        }
        if (secLeft <= 3 && secLeft > 0) {
          node.classList.add('is-warning');
          hintEl.textContent = `${rt.intPhase.toUpperCase()} · ${secLeft}${t('leftSuffix')}`;
        } else {
          hintEl.textContent = `${rt.intPhase.toUpperCase()} · R ${rt.intRound} / ${totalRounds}`;
        }
      } else {
        liveDotEl.classList.add('is-idle');
        hintEl.textContent = `${t('readyPrefix')} · ${pane.workSec}s / ${pane.restSec}s × ${totalRounds}`;
      }
    }
  }

  /* ==========================================================================
     3-Second Idle Auto-Hide Controller (Top Menu Bar & Pane Corner Controls)
     ========================================================================== */
  let idleChromeTimer = null;

  function isAnyModalOpen() {
    return !el.paneConfigModal.hidden || !el.boardEditorModal.hidden || !el.settingsModal.hidden;
  }

  function resetIdleChromeTimer() {
    document.body.classList.remove('ui-idle-hidden');
    clearTimeout(idleChromeTimer);
    if (isAnyModalOpen()) return;
    idleChromeTimer = setTimeout(() => {
      if (!isAnyModalOpen()) {
        document.body.classList.add('ui-idle-hidden');
      }
    }, IDLE_HIDE_MS);
  }

  ['pointerdown', 'touchstart', 'keydown'].forEach((evtName) => {
    document.addEventListener(evtName, resetIdleChromeTimer, { passive: true });
  });

  /* ==========================================================================
     Modals Helpers
     ========================================================================== */
  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.classList.remove('ui-idle-hidden');
    clearTimeout(idleChromeTimer);
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    resetIdleChromeTimer();
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  /* ==========================================================================
     MODAL 1: Pane Timer / Module Config Modal
     ========================================================================== */
  let editingPaneIndex = 0;
  let paneDraft = {
    type: 'countdown',
    theme: 'black',
    iconType: 'none',
    dotId: 'clock',
    dotAnimId: 'flame-flicker'
  };

  function buildTimerDesignPickers() {
    el.timerEmojiQuickGrid.innerHTML = QUICK_EMOJIS.map(
      (em) => `<button class="emoji-choice" data-timer-emoji="${em}" type="button">${em}</button>`
    ).join('');

    el.timerEmojiQuickGrid.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        el.cfgTimerEmojiInput.value = btn.dataset.timerEmoji;
        highlightTimerIconPickers();
      });
    });

    const dotNames = getLangPack().dotNames || {};
    const animNames = getLangPack().animNames || {};

    el.timerDotPickerGrid.innerHTML = DOT_ICONS.map(
      (ic) => `
        <button class="dot-choice" data-timer-dot-id="${ic.id}" type="button">
          ${renderDotMatrixSVG(ic.id)}
          <span>${escapeHTML(dotNames[ic.id] || ic.name)}</span>
        </button>
      `
    ).join('');

    el.timerDotPickerGrid.querySelectorAll('.dot-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        paneDraft.dotId = btn.dataset.timerDotId;
        highlightTimerIconPickers();
      });
    });

    el.timerDotAnimPickerGrid.innerHTML = DOT_ANIMATIONS.map(
      (an) => `
        <button class="dot-anim-choice" data-timer-dot-anim-id="${an.id}" type="button">
          <span class="dot-anim-host" data-dot-anim="${an.id}">${renderDotAnimSVG(an.id)}</span>
          <span>${escapeHTML(animNames[an.id] || an.name)}</span>
        </button>
      `
    ).join('');

    el.timerDotAnimPickerGrid.querySelectorAll('.dot-anim-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        paneDraft.dotAnimId = btn.dataset.timerDotAnimId;
        highlightTimerIconPickers();
      });
    });
  }

  function highlightTimerIconPickers() {
    el.timerIconTypeTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.timerIconType === paneDraft.iconType);
    });
    el.timerEmojiPanel.hidden = paneDraft.iconType !== 'emoji';
    el.timerDotPanel.hidden = paneDraft.iconType !== 'dot';
    el.timerDotAnimPanel.hidden = paneDraft.iconType !== 'dotAnim';

    el.timerEmojiQuickGrid.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.timerEmoji === el.cfgTimerEmojiInput.value.trim());
    });
    el.timerDotPickerGrid.querySelectorAll('.dot-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.timerDotId === paneDraft.dotId);
    });
    el.timerDotAnimPickerGrid.querySelectorAll('.dot-anim-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.timerDotAnimId === paneDraft.dotAnimId);
    });
  }

  el.timerIconTypeTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      paneDraft.iconType = btn.dataset.timerIconType;
      highlightTimerIconPickers();
    });
  });

  function syncPaneConfigModalUI() {
    el.paneTypeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.paneType === paneDraft.type);
    });
    el.paneThemeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === paneDraft.theme);
    });
    el.cfgCountdownSection.hidden = paneDraft.type !== 'countdown';
    el.cfgRoundsSection.hidden = paneDraft.type !== 'rounds';
    el.cfgStopwatchSection.hidden = paneDraft.type !== 'stopwatch';
    el.cfgBoardSection.hidden = paneDraft.type !== 'board';
    el.cfgTimerDesignSection.hidden = paneDraft.type === 'board';

    el.cfgMoveUpBtn.disabled = editingPaneIndex <= 0;
    el.cfgMoveDownBtn.disabled = editingPaneIndex >= state.paneCount - 1;
    highlightTimerIconPickers();
  }

  function readFlexibleCountdownSec() {
    const hrs = Math.max(0, Math.floor(Number(el.cfgHours.value) || 0));
    const mins = Math.max(0, Math.floor(Number(el.cfgMinutes.value) || 0));
    const secs = Math.max(0, Math.floor(Number(el.cfgSeconds.value) || 0));
    return Math.max(1, Math.min(359999, hrs * 3600 + mins * 60 + secs));
  }

  function formatLocalizedDuration(totalSec) {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return getLangPack().durFmt(h, m, s);
  }

  function updateTimePreview() {
    const totalSec = readFlexibleCountdownSec();
    el.cfgTimePreview.textContent = `${t('timePreviewPrefix')}: ${formatCountdown(totalSec * 1000)} (${formatLocalizedDuration(totalSec)})`;
  }

  function normalizeHMSInputs() {
    const totalSec = readFlexibleCountdownSec();
    el.cfgHours.value = Math.floor(totalSec / 3600);
    el.cfgMinutes.value = Math.floor((totalSec % 3600) / 60);
    el.cfgSeconds.value = totalSec % 60;
    updateTimePreview();
  }

  [el.cfgHours, el.cfgMinutes, el.cfgSeconds].forEach((inputEl) => {
    inputEl.addEventListener('input', updateTimePreview);
    inputEl.addEventListener('blur', normalizeHMSInputs);
    inputEl.addEventListener('change', normalizeHMSInputs);
  });

  function openPaneConfigModal(paneIndex) {
    editingPaneIndex = paneIndex;
    const pane = state.panes[paneIndex];
    paneDraft = {
      type: pane.type || 'countdown',
      theme: pane.theme || 'black',
      iconType: pane.iconType || 'none',
      dotId: pane.dotId || 'clock',
      dotAnimId: pane.dotAnimId || 'flame-flicker'
    };

    const dur = Math.max(1, pane.durationSec || 90);
    el.cfgHours.value = Math.floor(dur / 3600);
    el.cfgMinutes.value = Math.floor((dur % 3600) / 60);
    el.cfgSeconds.value = dur % 60;
    updateTimePreview();

    el.cfgWorkSec.value = pane.workSec || 20;
    el.cfgRestSec.value = pane.restSec ?? 10;
    el.cfgRoundsCount.value = pane.rounds || 8;

    el.cfgPaneLabel.value = pane.label || '';
    el.cfgDigitColor.value = pane.digitColor || 'auto';
    el.cfgTimerSize.value = ['md', 'lg', 'xl'].includes(pane.fontSize) ? pane.fontSize : 'md';
    el.cfgTimerAlign.value = pane.align || 'center';
    el.cfgTimerStyle.value = pane.displayStyle || 'clean';
    el.cfgTimerEffect.value = pane.effect || 'none';
    el.cfgTimerEmojiInput.value = pane.emoji || '⏱️';

    syncPaneConfigModalUI();
    openModal(el.paneConfigModal);
  }

  el.paneTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      paneDraft.type = btn.dataset.paneType;
      syncPaneConfigModalUI();
    });
  });

  el.paneThemeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      paneDraft.theme = btn.dataset.theme;
      syncPaneConfigModalUI();
    });
  });

  el.paneConfigModal.querySelectorAll('[data-quick-sec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sec = Number(btn.dataset.quickSec);
      el.cfgHours.value = Math.floor(sec / 3600);
      el.cfgMinutes.value = Math.floor((sec % 3600) / 60);
      el.cfgSeconds.value = sec % 60;
      updateTimePreview();
    });
  });

  el.paneConfigModal.querySelectorAll('[data-quick-round]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cfg = QUICK_ROUNDS[btn.dataset.quickRound];
      if (!cfg) return;
      el.cfgWorkSec.value = cfg.workSec;
      el.cfgRestSec.value = cfg.restSec;
      el.cfgRoundsCount.value = cfg.rounds;
    });
  });

  el.cfgMoveUpBtn.addEventListener('click', () => {
    if (editingPaneIndex <= 0) return;
    movePane(editingPaneIndex, -1);
    editingPaneIndex -= 1;
    syncPaneConfigModalUI();
    showToast(t('toastMovedUp'));
  });

  el.cfgMoveDownBtn.addEventListener('click', () => {
    if (editingPaneIndex >= state.paneCount - 1) return;
    movePane(editingPaneIndex, 1);
    editingPaneIndex += 1;
    syncPaneConfigModalUI();
    showToast(t('toastMovedDown'));
  });

  el.savePaneConfigBtn.addEventListener('click', () => {
    const pane = state.panes[editingPaneIndex];
    const durationSec = readFlexibleCountdownSec();

    const workSec = Math.max(5, Math.min(3600, Number(el.cfgWorkSec.value) || 20));
    const restSec = Math.max(0, Math.min(3600, Number(el.cfgRestSec.value) || 0));
    const rounds = Math.max(1, Math.min(99, Number(el.cfgRoundsCount.value) || 8));

    const typeChanged = pane.type !== paneDraft.type;
    const timeChanged =
      pane.durationSec !== durationSec ||
      pane.workSec !== workSec ||
      pane.restSec !== restSec ||
      pane.rounds !== rounds;

    pane.type = paneDraft.type;
    pane.theme = paneDraft.theme;
    pane.durationSec = durationSec;
    pane.workSec = workSec;
    pane.restSec = restSec;
    pane.rounds = rounds;

    // Timer Design Properties (saved independently per pane)
    pane.label = el.cfgPaneLabel.value.trim();
    pane.digitColor = el.cfgDigitColor.value || 'auto';
    pane.fontSize = el.cfgTimerSize.value || 'md';
    pane.align = el.cfgTimerAlign.value || 'center';
    pane.displayStyle = el.cfgTimerStyle.value || 'clean';
    pane.effect = el.cfgTimerEffect.value || 'none';
    pane.iconType = paneDraft.iconType || 'none';
    pane.emoji = el.cfgTimerEmojiInput.value.trim() || '⏱️';
    pane.dotId = paneDraft.dotId || 'clock';
    pane.dotAnimId = paneDraft.dotAnimId || 'flame-flicker';

    if (typeChanged && pane.type === 'board' && !pane.boardData) {
      const defaultIdx = editingPaneIndex % state.presets.length;
      pane.boardPresetIndex = defaultIdx;
      pane.boardData = clonePreset(state.presets[defaultIdx]);
    }

    if (typeChanged || timeChanged) {
      runtimeMap.set(pane.id, createRuntime(pane));
    }

    saveState();
    renderPaneGrid();
    closeModal(el.paneConfigModal);
    showToast(t('toastPaneSaved'));
  });

  /* ==========================================================================
     MODAL 2: Independent Per-Pane Signboard Preset Selector & Editor Modal
     ========================================================================== */
  let editingBoardPaneIndex = 0;
  let boardEditorDraft = {
    iconType: 'emoji',
    dotId: 'barbell',
    dotAnimId: 'barbell-lift',
    imageData: ''
  };

  function buildBoardPickers() {
    el.emojiQuickGrid.innerHTML = QUICK_EMOJIS.map(
      (em) => `<button class="emoji-choice" data-emoji="${em}" type="button">${em}</button>`
    ).join('');

    el.emojiQuickGrid.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        el.editEmojiInput.value = btn.dataset.emoji;
        highlightBoardPickers();
      });
    });

    const dotNames = getLangPack().dotNames || {};
    const animNames = getLangPack().animNames || {};

    el.dotPickerGrid.innerHTML = DOT_ICONS.map(
      (ic) => `
        <button class="dot-choice" data-dot-id="${ic.id}" type="button">
          ${renderDotMatrixSVG(ic.id)}
          <span>${escapeHTML(dotNames[ic.id] || ic.name)}</span>
        </button>
      `
    ).join('');

    el.dotPickerGrid.querySelectorAll('.dot-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        boardEditorDraft.dotId = btn.dataset.dotId;
        highlightBoardPickers();
      });
    });

    el.dotAnimPickerGrid.innerHTML = DOT_ANIMATIONS.map(
      (an) => `
        <button class="dot-anim-choice" data-dot-anim-id="${an.id}" type="button">
          <span class="dot-anim-host" data-dot-anim="${an.id}">${renderDotAnimSVG(an.id)}</span>
          <span>${escapeHTML(animNames[an.id] || an.name)}</span>
        </button>
      `
    ).join('');

    el.dotAnimPickerGrid.querySelectorAll('.dot-anim-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        boardEditorDraft.dotAnimId = btn.dataset.dotAnimId;
        highlightBoardPickers();
      });
    });
  }

  function renderModalPresetSlots() {
    const pane = state.panes[editingBoardPaneIndex];
    const selectedSlotIdx = Math.max(
      0,
      Math.min(state.presets.length - 1, Number.isInteger(pane.boardPresetIndex) ? pane.boardPresetIndex : 0)
    );
    pane.boardPresetIndex = selectedSlotIdx;

    if (el.presetCountLabel) {
      el.presetCountLabel.textContent = t('presetSelectHint', { count: state.presets.length });
    }
    if (el.deletePresetBtn) {
      el.deletePresetBtn.disabled = state.presets.length <= 1;
    }

    const slotsHtml = state.presets
      .map((item, idx) => {
        const isActive = idx === selectedSlotIdx;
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
            <span class="slot-label">${escapeHTML(item.slotLabel || t('newPresetLabel', { n: idx + 1 }))}</span>
          </button>
        `;
      })
      .join('');

    const addBtnHtml =
      state.presets.length < MAX_PRESETS
        ? `
          <button
            id="addPresetSlotBtn"
            class="slot-btn slot-add-btn"
            type="button"
            aria-label="ADD"
          >
            <span class="slot-label">ADD</span>
          </button>
        `
        : '';

    el.modalPresetSlots.innerHTML = slotsHtml + addBtnHtml;

    el.modalPresetSlots.querySelectorAll('[data-slot-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slotIndex);
        const targetPane = state.panes[editingBoardPaneIndex];
        targetPane.boardPresetIndex = idx;
        targetPane.boardData = clonePreset(state.presets[idx]);
        saveState();
        loadPaneBoardIntoEditor();
        renderModalPresetSlots();
        renderPaneGrid();
      });
    });

    const addBtn = document.getElementById('addPresetSlotBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        if (state.presets.length >= MAX_PRESETS) {
          showToast(t('toastPresetLimit'));
          return;
        }
        const nextNum = state.presets.length + 1;
        const targetPane = state.panes[editingBoardPaneIndex];
        const base = clonePreset(getPaneBoardData(targetPane, editingBoardPaneIndex));
        const newPreset = {
          ...base,
          id: `slot-${Date.now()}`,
          slotLabel: t('newPresetLabel', { n: nextNum }),
          tag: `CUSTOM #${nextNum}`
        };
        state.presets.push(newPreset);
        const newIdx = state.presets.length - 1;
        targetPane.boardPresetIndex = newIdx;
        targetPane.boardData = clonePreset(newPreset);
        saveState();
        loadPaneBoardIntoEditor();
        renderModalPresetSlots();
        renderPaneGrid();
        showToast(t('toastPresetAdded', { n: state.presets.length }));
      });
    }
  }

  if (el.deletePresetBtn) {
    el.deletePresetBtn.addEventListener('click', () => {
      if (state.presets.length <= 1) {
        showToast(t('toastPresetMin'));
        return;
      }
      const targetPane = state.panes[editingBoardPaneIndex];
      const delIdx = Math.max(
        0,
        Math.min(state.presets.length - 1, Number.isInteger(targetPane.boardPresetIndex) ? targetPane.boardPresetIndex : 0)
      );
      state.presets.splice(delIdx, 1);

      state.panes.forEach((p) => {
        if (Number.isInteger(p.boardPresetIndex)) {
          if (p.boardPresetIndex >= state.presets.length) {
            p.boardPresetIndex = state.presets.length - 1;
          } else if (p.boardPresetIndex > delIdx) {
            p.boardPresetIndex -= 1;
          }
        }
      });

      const nextIdx = Math.min(delIdx, state.presets.length - 1);
      targetPane.boardPresetIndex = nextIdx;
      targetPane.boardData = clonePreset(state.presets[nextIdx]);
      saveState();
      loadPaneBoardIntoEditor();
      renderModalPresetSlots();
      renderPaneGrid();
      showToast(t('toastPresetDeleted'));
    });
  }

  function loadPaneBoardIntoEditor() {
    const pane = state.panes[editingBoardPaneIndex];
    const data = getPaneBoardData(pane, editingBoardPaneIndex);
    el.editSlotLabel.value = data.slotLabel || '';
    el.editTagText.value = data.tag || '';
    el.editMainText.value = data.mainText || '';
    el.editSubText.value = data.subText || '';
    el.editAccentColor.value = data.accent || 'amber';
    el.editFontSize.value = data.fontSize || 'md';
    el.editTextAlign.value = data.align || 'center';
    el.editDisplayStyle.value = data.displayStyle || 'clean';
    el.editBoardEffect.value = data.effect || (data.marquee ? 'marquee' : 'none');
    el.editEmojiInput.value = data.emoji || '🔥';

    boardEditorDraft = {
      iconType: data.iconType || 'emoji',
      dotId: data.dotId || 'barbell',
      dotAnimId: data.dotAnimId || 'barbell-lift',
      imageData: data.imageData || ''
    };
    highlightBoardPickers();
  }

  function highlightBoardPickers() {
    el.iconTypeTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.iconType === boardEditorDraft.iconType);
    });
    el.emojiPickerPanel.hidden = boardEditorDraft.iconType !== 'emoji';
    el.dotPickerPanel.hidden = boardEditorDraft.iconType !== 'dot';
    el.dotAnimPickerPanel.hidden = boardEditorDraft.iconType !== 'dotAnim';
    el.imagePickerPanel.hidden = boardEditorDraft.iconType !== 'image';

    el.emojiQuickGrid.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.emoji === el.editEmojiInput.value.trim());
    });

    el.dotPickerGrid.querySelectorAll('.dot-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.dotId === boardEditorDraft.dotId);
    });

    el.dotAnimPickerGrid.querySelectorAll('.dot-anim-choice').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.dotAnimId === boardEditorDraft.dotAnimId);
    });

    if (boardEditorDraft.imageData) {
      el.editImagePreview.src = boardEditorDraft.imageData;
      el.editImagePreview.hidden = false;
    } else {
      el.editImagePreview.hidden = true;
      el.editImagePreview.removeAttribute('src');
    }
  }

  function openBoardEditorModal(paneIndex = 0) {
    editingBoardPaneIndex = paneIndex;
    el.boardEditorTitle.textContent = t('boardEditorTitle', { n: paneIndex + 1 });
    el.saveToPresetSlotToggle.checked = false;
    renderModalPresetSlots();
    loadPaneBoardIntoEditor();
    openModal(el.boardEditorModal);
  }

  el.iconTypeTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      boardEditorDraft.iconType = btn.dataset.iconType;
      highlightBoardPickers();
    });
  });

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
        boardEditorDraft.imageData = canvas.toDataURL('image/jpeg', 0.82);
        boardEditorDraft.iconType = 'image';
        highlightBoardPickers();
        showToast(t('toastImageLoaded'));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  el.clearImageBtn.addEventListener('click', () => {
    boardEditorDraft.imageData = '';
    highlightBoardPickers();
  });

  el.savePresetBtn.addEventListener('click', () => {
    const pane = state.panes[editingBoardPaneIndex];
    const current = getPaneBoardData(pane, editingBoardPaneIndex);
    const nextIconType =
      boardEditorDraft.iconType === 'image' && !boardEditorDraft.imageData ? 'emoji' : boardEditorDraft.iconType;
    const chosenEffect = el.editBoardEffect.value || 'none';

    const updatedData = {
      ...current,
      slotLabel: el.editSlotLabel.value.trim() || current.slotLabel || '커스텀',
      tag: el.editTagText.value.trim() || 'GYM BOARD',
      mainText: el.editMainText.value.trim() || '운동 진행 중',
      subText: el.editSubText.value.trim(),
      accent: el.editAccentColor.value,
      fontSize: el.editFontSize.value,
      align: el.editTextAlign.value || 'center',
      displayStyle: el.editDisplayStyle.value || 'clean',
      effect: chosenEffect,
      marquee: chosenEffect === 'marquee',
      iconType: nextIconType,
      emoji: el.editEmojiInput.value.trim() || '🔥',
      dotId: boardEditorDraft.dotId,
      dotAnimId: boardEditorDraft.dotAnimId,
      imageData: boardEditorDraft.imageData
    };

    // Save independently to THIS signboard pane only
    pane.boardData = updatedData;

    // Optionally also update the selected preset template slot if user checked the toggle
    if (el.saveToPresetSlotToggle.checked && Number.isInteger(pane.boardPresetIndex)) {
      const slotIdx = Math.max(0, Math.min(state.presets.length - 1, pane.boardPresetIndex));
      state.presets[slotIdx] = clonePreset(updatedData);
    }

    saveState();
    renderPaneGrid();
    closeModal(el.boardEditorModal);
    showToast(t('toastBoardSaved', { n: editingBoardPaneIndex + 1 }));
  });

  /* ==========================================================================
     Internationalization (Auto Device Default + ko / en / ja / zh / hi)
     ========================================================================== */
  function syncDefaultTextsToLanguage() {
    const dp = getLangPack().defaultPresets;
    let changed = false;

    const matchDefaultIdx = (item) => {
      if (!item) return -1;
      // Match any language's built-in default preset text (or legacy v1/v2 Korean slot 4 text)
      const idx = I18N.findMatchingDefaultPresetIndex(item.mainText, item.subText);
      if (idx >= 0) return idx;
      if (item.mainText === '프리웨이트 진행 중 · 금방 끝납니다') return 3;
      return -1;
    };

    state.presets.forEach((preset) => {
      const idx = matchDefaultIdx(preset);
      if (idx >= 0 && dp[idx]) {
        if (
          preset.slotLabel !== dp[idx].slotLabel ||
          preset.tag !== dp[idx].tag ||
          preset.mainText !== dp[idx].mainText ||
          preset.subText !== dp[idx].subText
        ) {
          preset.slotLabel = dp[idx].slotLabel;
          preset.tag = dp[idx].tag;
          preset.mainText = dp[idx].mainText;
          preset.subText = dp[idx].subText;
          changed = true;
        }
      }
    });

    state.panes.forEach((pane) => {
      if (!pane.boardData) return;
      const idx = matchDefaultIdx(pane.boardData);
      if (idx >= 0 && dp[idx]) {
        if (
          pane.boardData.slotLabel !== dp[idx].slotLabel ||
          pane.boardData.tag !== dp[idx].tag ||
          pane.boardData.mainText !== dp[idx].mainText ||
          pane.boardData.subText !== dp[idx].subText
        ) {
          pane.boardData.slotLabel = dp[idx].slotLabel;
          pane.boardData.tag = dp[idx].tag;
          pane.boardData.mainText = dp[idx].mainText;
          pane.boardData.subText = dp[idx].subText;
          changed = true;
        }
      }
    });

    if (changed) saveState();
  }

  function applyLanguage() {
    const resolved = I18N.resolveLanguage(state.language);
    const sysLang = I18N.detectSystemLanguage();
    const pack = getLangPack();

    document.documentElement.lang = resolved;
    syncDefaultTextsToLanguage();

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      node.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      node.placeholder = t(key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((node) => {
      const key = node.dataset.i18nHtml;
      node.innerHTML = t(key);
    });

    if (el.languageSelect) {
      el.languageSelect.value = state.language || 'auto';
    }
    if (el.langCurrentHint) {
      el.langCurrentHint.textContent = t('langCurrentHint', {
        lang: (pack.langName && pack.langName[resolved]) || resolved,
        sys: (pack.langName && pack.langName[sysLang]) || sysLang
      });
    }

    buildTimerDesignPickers();
    buildBoardPickers();
    wakeManager.updateUI();
    updateTimePreview();
    renderPaneGrid();
  }

  /* ==========================================================================
     Top Bar & Settings Modal (Language / JSON Backup / Restore / Wake Lock)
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

  el.splitBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextCount = Number(btn.dataset.split);
      if (![1, 2, 3, 4].includes(nextCount) || nextCount === state.paneCount) return;
      state.paneCount = nextCount;
      saveState();
      renderPaneGrid();
    });
  });

  el.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    updateSoundUI();
    if (state.soundEnabled) playSound('lap');
    showToast(state.soundEnabled ? t('toastSoundOn') : t('toastSoundOff'));
  });

  function openSettingsModal() {
    el.languageSelect.value = state.language || 'auto';
    el.oledShiftToggle.checked = Boolean(state.oledShiftEnabled);
    el.importJsonText.value = '';
    wakeManager.updateUI();
    openModal(el.settingsModal);
  }

  el.languageSelect.addEventListener('change', () => {
    state.language = el.languageSelect.value || 'auto';
    saveState();
    applyLanguage();
  });

  el.settingsBtn.addEventListener('click', openSettingsModal);

  el.wakeBadgeBtn.addEventListener('click', async () => {
    if (!wakeManager.sentinel) {
      const ok = await wakeManager.requestWakeLock();
      if (ok) {
        showToast(t('toastWakeOn'));
        return;
      }
    }
    openSettingsModal();
  });

  el.retryWakeLockBtn.addEventListener('click', async () => {
    const ok = await wakeManager.requestWakeLock();
    showToast(ok ? t('toastWakeOn') : t('toastWakeFallback'));
  });

  el.toggleFallbackBtn.addEventListener('click', () => {
    if (wakeManager.fallbackActive) {
      wakeManager.stopFallback();
      showToast(t('toastFallbackOff'));
    } else {
      wakeManager.startFallback();
      showToast(t('toastFallbackOn'));
    }
  });

  el.oledShiftToggle.addEventListener('change', () => {
    state.oledShiftEnabled = el.oledShiftToggle.checked;
    if (!state.oledShiftEnabled) el.appShell.style.transform = 'translate(0px, 0px)';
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
    showToast(t('toastJsonExported'));
  });

  el.copyJsonBtn.addEventListener('click', async () => {
    const payload = JSON.stringify(state, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      showToast(t('toastJsonCopied'));
    } catch (_) {
      el.importJsonText.value = payload;
      el.importJsonText.select();
      showToast(t('toastJsonShown'));
    }
  });

  function restoreFromJSON(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.presets)) {
        throw new Error('Invalid format');
      }
      state = mergeState(createDefaultState(parsed.language || 'auto'), parsed);
      runtimeMap.clear();
      saveState();
      updateSoundUI();
      applyLanguage();
      closeModal(el.settingsModal);
      showToast(t('toastJsonRestored'));
    } catch (_) {
      showToast(t('toastJsonInvalid'));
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
      showToast(t('toastJsonEmpty'));
      return;
    }
    restoreFromJSON(raw);
  });

  el.resetAllBtn.addEventListener('click', () => {
    if (!window.confirm(t('confirmReset'))) return;
    const keepLang = state.language || 'auto';
    state = createDefaultState(keepLang);
    runtimeMap.clear();
    saveState();
    updateSoundUI();
    applyLanguage();
    closeModal(el.settingsModal);
    showToast(t('toastResetDone'));
  });

  /* ==========================================================================
     OLED Burn-in Prevention Subtle Pixel Shift
     ========================================================================== */
  const SHIFT_OFFSETS = [
    [0, 0], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1]
  ];
  let shiftIdx = 0;
  setInterval(() => {
    if (!state.oledShiftEnabled) return;
    shiftIdx = (shiftIdx + 1) % SHIFT_OFFSETS.length;
    const [dx, dy] = SHIFT_OFFSETS[shiftIdx];
    el.appShell.style.transform = `translate(${dx}px, ${dy}px)`;
  }, 180000);

  /* ==========================================================================
     Bootstrap & Service Worker
     ========================================================================== */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  function init() {
    updateSoundUI();
    updateClock();
    setInterval(updateClock, 15000);
    applyLanguage();
    wakeManager.requestWakeLock();
    registerServiceWorker();
    resetIdleChromeTimer();
  }

  init();
})();
