(() => {
  'use strict';

  const SUPPORTED_LANGS = ['ko', 'en', 'ja', 'zh', 'hi'];

  function detectSystemLanguage() {
    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || navigator.userLanguage || 'en'];

    for (let i = 0; i < candidates.length; i++) {
      const code = String(candidates[i] || '').toLowerCase();
      if (code.startsWith('ko')) return 'ko';
      if (code.startsWith('ja')) return 'ja';
      if (code.startsWith('zh')) return 'zh';
      if (code.startsWith('hi')) return 'hi';
      if (code.startsWith('en')) return 'en';
    }
    return 'en';
  }

  const DICT = {
    ko: {
      langAuto: '자동 (기기 기본 언어)',
      langSectionTitle: '언어 설정 (Language)',
      langCurrentHint: '현재 적용 언어: {lang} (기기 기본: {sys})',
      langName: { ko: '한국어', en: 'English', ja: '日本語', zh: '中文', hi: 'हिन्दी' },

      // Modals common
      cancel: '취소',
      apply: '적용',
      close: '닫기',
      done: '완료',

      // Pane Config Modal
      paneConfigTitle: '블록 설정',
      moduleType: '모듈 종류',
      typeCountdown: '카운트다운',
      typeStopwatch: '스톱워치',
      typeRounds: '라운드',
      typeBoard: '전광판',
      quickTimePresets: '빠른 시간 프리셋',
      quickIntervalPresets: '빠른 인터벌 프리셋',
      unitHours: '시간',
      unitMinutes: '분',
      unitSeconds: '초',
      unitWork: '운동 (초)',
      unitRest: '휴식 (초)',
      unitRounds: '라운드',
      timePreviewPrefix: '설정 시간',
      stopwatchHelp: '블록을 터치하면 시작/일시정지됩니다. 우측 상단 ↺ 버튼으로 초기화하고, L 버튼으로 랩타임을 기록할 수 있습니다.',
      boardHelp: '전광판 모듈은 화면에서 전광판 영역을 직접 터치하면 5개 프리셋 선택 및 문구/아이콘/이미지 편집 창이 열립니다.',

      // Timer Design
      timerLabelField: '타이머 라벨 (상단 배지)',
      timerLabelPlaceholder: '비워두면 기본명 (예: SQUAT REST)',
      digitColor: '숫자 컬러',
      digitSize: '숫자 크기',
      digitAlign: '숫자 정렬',
      displayStyle: '디스플레이 스타일',
      motionEffect: '모션 효과',
      timerIconField: '타이머 아이콘 (선택)',
      blockBgColor: '블록 배경 컬러',
      positionOrder: '위치 순서 이동',
      moveUp: '▲ 위로 이동',
      moveDown: '▼ 아래로 이동',

      // Options
      colorAuto: '테마 기본 (Auto)',
      colorGreen: '네온 그린 (Green)',
      colorAmber: '네온 앰버 (Amber)',
      colorWhite: '퓨어 화이트 (White)',
      colorCyan: '일렉트릭 시안 (Cyan)',
      colorRed: '경고 레드 (Red)',
      sizeSm: '보통 (Compact)',
      sizeMd: '크게 (Large)',
      sizeLg: '초대형 (XL)',
      timerSizeNormal: '보통 (기본 대형)',
      timerSizeLarge: '더 크게 (XL)',
      timerSizeXl: '최대 크기 (XXL)',
      alignCenter: '중앙 정렬 (Center)',
      alignLeft: '좌측 정렬 (Left)',
      alignRight: '우측 정렬 (Right)',
      styleClean: '고대비 네온 (Clean)',
      styleLed: '전체 LED 도트 매트릭스',
      effectNone: '고정 (없음)',
      effectMarquee: '전광판 스크롤 (Marquee)',
      effectPulse: '네온 숨쉬기 (Pulse)',
      effectScan: 'LED 스캔라인 (Scan)',
      iconNone: '없음',
      iconEmoji: '이모지',
      iconDot: '도트 아이콘',
      iconDotAnim: '도트 애니',
      iconImage: '이미지',

      // Board Editor Modal
      boardEditorTitle: '전광판 #{n} 개별 설정 & 프리셋',
      presetSelectHint: '프리셋 선택 ({count}/15 · 현재 전광판에만 개별 적용)',
      addPresetBtn: 'ADD',
      deletePresetBtn: '프리셋 삭제',
      newPresetLabel: '프리셋 {n}',
      toastPresetAdded: '새 프리셋({n}/15)이 추가되었습니다',
      toastPresetLimit: '프리셋은 최대 15개까지 등록할 수 있습니다',
      toastPresetDeleted: '프리셋이 삭제되었습니다',
      toastPresetMin: '최소 1개의 프리셋은 유지해야 합니다',
      presetNameField: '프리셋 이름',
      presetNamePlaceholder: '예: 중량중',
      topTagField: '상단 태그 배지',
      topTagPlaceholder: '예: HEAVY SET',
      mainTextField: '메인 전광판 문구',
      mainTextPlaceholder: '멀리서 보일 핵심 문구',
      subTextField: '서브 안내 문구',
      subTextPlaceholder: '보조 설명 문구',
      accentColorField: '강조 컬러',
      fontSizeField: '글자 크기',
      textAlignField: '문구 정렬',
      boardStyleField: '전광판 스타일',
      boardEffectField: '모션 / 애니메이션 효과',
      boardIconField: '아이콘 / 도트 애니메이션 / 커스텀 이미지',
      chooseImage: '이미지 선택',
      clearImage: '이미지 삭제',
      imageHelper: '이미지는 자동으로 리사이즈되어 기기(localStorage)에 Base64로 저장됩니다.',
      saveToPresetToggle: '수정한 내용을 선택한 프리셋 슬롯에도 함께 저장',
      applyToThisBoard: '이 전광판에 적용',

      // Settings Modal
      settingsTitle: '설정 · 언어 · 화면 유지 · 백업',
      wakeTitle: '화면 꺼짐 방지 (Wake Lock)',
      wakeRetryBtn: 'Wake Lock 다시 요청',
      wakeFallbackBtn: '폴백 유지 토글',
      wakeIosTip: 'iOS 팁: 저전력 모드가 켜져 있으면 자동 잠금이 강제될 수 있습니다. Safari 공유 버튼 → 홈 화면에 추가로 전체화면 앱처럼 사용하세요.',
      wakeOnDetail: 'Screen Wake Lock API가 활성화되어 화면 자동 잠금이 차단되고 있습니다. 백그라운드 복귀 시에도 자동 재요청됩니다.',
      wakeFbDetail: '네이티브 Wake Lock이 제한되어({reason}) 1px 무음/무화면 폴백 유지 모드가 작동 중입니다.',
      wakeOffDetail: '현재 화면 유지가 비활성 상태입니다({reason}). 화면을 한 번 터치하거나 아래 버튼으로 다시 요청하세요.',
      oledShiftToggle: 'OLED 번인 방지 미세 시프트 (3분 주기)',
      tipsTitle: '사용 팁 (미니멀 조작)',
      tipsHtml:
        '• 상단 <strong>1 / 2 / 3 / 4</strong> 버튼으로 자유롭게 분할 수를 전환합니다.<br />• 타이머 블록은 <strong>화면을 터치</strong>하면 바로 시작/일시정지됩니다.<br />• 카운트다운 블록을 <strong>더블탭</strong>하면 설정된 원래 시간으로 초기화됩니다.<br />• 각 블록 우측 상단 <strong>↑ / ↓</strong> 버튼으로 위아래 순서를 바꿀 수 있습니다.<br />• 전광판 영역을 <strong>터치</strong>하면 개별 설정 및 프리셋 창이 열립니다.',
      backupTitle: 'JSON 백업 & 복원',
      backupDesc: '분할 레이아웃, 각 타이머 설정, 전광판 프리셋과 업로드 이미지를 JSON으로 백업/복원합니다.',
      exportJsonBtn: 'JSON 다운로드',
      copyJsonBtn: 'JSON 복사',
      importJsonFileBtn: 'JSON 파일 불러오기',
      pasteJsonLabel: '또는 JSON 직접 붙여넣기 복원',
      applyJsonTextBtn: '텍스트 JSON 복원',
      resetAllBtn: '전체 초기화',

      // Runtime Hints & Panes
      tapToStart: 'TAP TO START',
      tapToEdit: 'TAP TO EDIT',
      runningTapPause: 'RUNNING · TAP TO PAUSE',
      pausedTapResume: 'PAUSED · TAP TO RESUME',
      doneTapRestart: 'DONE · TAP TO RESTART',
      completeTapRestart: 'COMPLETE · TAP TO RESTART',
      readyPrefix: 'READY',
      leftSuffix: 's LEFT',

      // Dot Icons & Animations
      dotNames: {
        barbell: '바벨', dumbbell: '덤벨', fire: '불꽃', headphones: '헤드폰', handshake: '파트너',
        bolt: '번개', heart: '심박', trophy: '트로피', shield: '주의', clock: '타이머'
      },
      animNames: {
        'barbell-lift': '바벨 리프팅', 'flame-flicker': '타오르는 불꽃', equalizer: '이퀄라이저',
        'pulse-heart': '심박 펄스', 'bolt-charge': '에너지 충전', 'wave-welcome': '환영 웨이브'
      },

      // Toasts & Confirms
      toastStorageFull: '저장 용량이 부족합니다. 업로드 이미지를 줄여 주세요.',
      toastMovedUp: '블록을 위로 이동했습니다',
      toastMovedDown: '블록을 아래로 이동했습니다',
      toastPaneSaved: '블록 설정이 적용되었습니다',
      toastImageLoaded: '커스텀 이미지가 로드되었습니다',
      toastBoardSaved: '전광판 #{n} 설정이 적용되었습니다',
      toastSoundOn: '타이머 비프음 ON',
      toastSoundOff: '타이머 무음 모드',
      toastWakeOn: '화면 꺼짐 방지(Wake Lock) 활성화됨',
      toastWakeFallback: 'Wake Lock 제한됨 — 폴백 유지 활성',
      toastFallbackOff: '폴백 유지 비활성화',
      toastFallbackOn: '1px 무음 폴백 유지 활성화',
      toastJsonExported: 'JSON 백업 파일이 다운로드되었습니다',
      toastJsonCopied: '백업 JSON이 클립보드에 복사되었습니다',
      toastJsonShown: '아래 입력창에 JSON을 표시했습니다.',
      toastJsonRestored: '백업 데이터가 복원되었습니다',
      toastJsonInvalid: '복원 실패: 올바른 JSON인지 확인해 주세요',
      toastJsonEmpty: '복원할 JSON 텍스트를 입력해 주세요',
      toastResetDone: '초기 설정으로 되돌렸습니다',
      toastCountdownReset: '카운트다운 초기화 ({time})',
      confirmReset: '모든 분할 레이아웃, 타이머 설정, 전광판 프리셋을 초기값으로 되돌릴까요?',

      // Default 5 Presets
      defaultPresets: [
        { slotLabel: '중량중', tag: 'HEAVY SET · RACK', mainText: '중량 훈련 중 · 3세트 남음', subText: '교대 사용 원하시면 편하게 말씀해 주세요!' },
        { slotLabel: '같이운동', tag: 'OPEN TO WORK IN', mainText: '같이 운동 환영!', subText: '보조(스팟) 필요하거나 루틴 팁 나누실 분 말 걸어주세요' },
        { slotLabel: '집중모드', tag: 'NOISE CANCELING', mainText: '집중 모드 (노이즈 캔슬링 중)', subText: '급한 용무는 손짓해 주세요' },
        { slotLabel: '커스텀 A', tag: 'CUSTOM PRESET A', mainText: '프리웨이트 진행 중 · 금방 끝납니다', subText: '필요하시면 바로 교대 사용 가능합니다' },
        { slotLabel: '잠시비움', tag: 'BE RIGHT BACK', mainText: '잠시 물/화장실 다녀옵니다 · 3분 내 복귀', subText: '바벨 및 장비 세팅 유지 중입니다' }
      ],
      durFmt: (h, m, s) => {
        const p = [];
        if (h > 0) p.push(`${h}시간`);
        if (m > 0) p.push(`${m}분`);
        if (s > 0 || p.length === 0) p.push(`${s}초`);
        return p.join(' ');
      }
    },

    en: {
      langAuto: 'Auto (Device Default)',
      langSectionTitle: 'Language',
      langCurrentHint: 'Active: {lang} (Device: {sys})',
      langName: { ko: '한국어', en: 'English', ja: '日本語', zh: '中文', hi: 'हिन्दी' },

      cancel: 'Cancel',
      apply: 'Apply',
      close: 'Close',
      done: 'Done',

      paneConfigTitle: 'Block Settings',
      moduleType: 'Module Type',
      typeCountdown: 'Countdown',
      typeStopwatch: 'Stopwatch',
      typeRounds: 'Rounds',
      typeBoard: 'Signboard',
      quickTimePresets: 'Quick Time Presets',
      quickIntervalPresets: 'Quick Interval Presets',
      unitHours: 'hours',
      unitMinutes: 'minutes',
      unitSeconds: 'seconds',
      unitWork: 'work (s)',
      unitRest: 'rest (s)',
      unitRounds: 'rounds',
      timePreviewPrefix: 'Duration',
      stopwatchHelp: 'Tap anywhere on the block to Start/Pause. Use ↺ at top-right to reset, and L to record laps.',
      boardHelp: 'Tap directly on the signboard panel to pick from 5 presets or edit text, icons, dot-matrix style, and images.',

      timerLabelField: 'Timer Label (Top Badge)',
      timerLabelPlaceholder: 'Optional (e.g. SQUAT REST)',
      digitColor: 'Digit Color',
      digitSize: 'Digit Size',
      digitAlign: 'Alignment',
      displayStyle: 'Display Style',
      motionEffect: 'Motion Effect',
      timerIconField: 'Timer Icon (Optional)',
      blockBgColor: 'Block Background',
      positionOrder: 'Move Position',
      moveUp: '▲ Move Up',
      moveDown: '▼ Move Down',

      colorAuto: 'Theme Default (Auto)',
      colorGreen: 'Neon Green',
      colorAmber: 'Neon Amber',
      colorWhite: 'Pure White',
      colorCyan: 'Electric Cyan',
      colorRed: 'Alert Red',
      sizeSm: 'Compact',
      sizeMd: 'Large',
      sizeLg: 'Extra Large',
      timerSizeNormal: 'Normal (Extra Large)',
      timerSizeLarge: 'Bigger (XL+)',
      timerSizeXl: 'Max Size (XXL)',
      alignCenter: 'Center',
      alignLeft: 'Left',
      alignRight: 'Right',
      styleClean: 'High-Contrast Neon',
      styleLed: 'Full LED Dot Matrix',
      effectNone: 'Static (None)',
      effectMarquee: 'Marquee Scroll',
      effectPulse: 'Neon Pulse',
      effectScan: 'LED Scanline',
      iconNone: 'None',
      iconEmoji: 'Emoji',
      iconDot: 'Dot Icon',
      iconDotAnim: 'Dot Anim',
      iconImage: 'Image',

      boardEditorTitle: 'Signboard #{n} Settings & Presets',
      presetSelectHint: 'Presets ({count}/15 · Applies only to this board)',
      addPresetBtn: 'ADD',
      deletePresetBtn: 'Delete Preset',
      newPresetLabel: 'Preset {n}',
      toastPresetAdded: 'New preset added ({n}/15)',
      toastPresetLimit: 'You can save up to 15 presets',
      toastPresetDeleted: 'Preset deleted',
      toastPresetMin: 'At least 1 preset must remain',
      presetNameField: 'Preset Name',
      presetNamePlaceholder: 'e.g. Heavy Set',
      topTagField: 'Top Badge Tag',
      topTagPlaceholder: 'e.g. HEAVY SET',
      mainTextField: 'Main Headline',
      mainTextPlaceholder: 'Large text visible from afar',
      subTextField: 'Subtitle / Note',
      subTextPlaceholder: 'Additional message',
      accentColorField: 'Accent Color',
      fontSizeField: 'Font Size',
      textAlignField: 'Text Alignment',
      boardStyleField: 'Board Style',
      boardEffectField: 'Motion / Animation',
      boardIconField: 'Icon / Dot Animation / Custom Image',
      chooseImage: 'Choose Image',
      clearImage: 'Remove Image',
      imageHelper: 'Images are automatically resized and saved locally as Base64 in localStorage.',
      saveToPresetToggle: 'Also overwrite the selected preset template',
      applyToThisBoard: 'Apply to This Board',

      settingsTitle: 'Settings · Language · Awake · Backup',
      wakeTitle: 'Keep Screen Awake (Wake Lock)',
      wakeRetryBtn: 'Re-request Wake Lock',
      wakeFallbackBtn: 'Toggle Fallback',
      wakeIosTip: 'iOS Tip: Disable Low Power Mode for reliable wake lock. Use Safari Share → Add to Home Screen for full-screen PWA mode.',
      wakeOnDetail: 'Screen Wake Lock API is active and preventing auto-lock. Automatically re-acquires when returning to the app.',
      wakeFbDetail: 'Native Wake Lock unavailable ({reason}). 1px silent keep-awake fallback is active.',
      wakeOffDetail: 'Keep-awake is currently off ({reason}). Tap the screen or press the button below to re-enable.',
      oledShiftToggle: 'OLED Burn-in Micro Pixel Shift (Every 3m)',
      tipsTitle: 'Quick Gestures',
      tipsHtml:
        '• Use <strong>1 / 2 / 3 / 4</strong> at the top to switch split layouts.<br />• <strong>Tap a timer block</strong> anywhere to Start / Pause.<br />• <strong>Double-tap a Countdown</strong> block to reset to its original time.<br />• Use <strong>↑ / ↓</strong> to reorder blocks up or down.<br />• <strong>Tap a signboard</strong> to customize it or switch presets.',
      backupTitle: 'JSON Backup & Restore',
      backupDesc: 'Export or restore all split layouts, timer settings, signboard presets, and images as JSON.',
      exportJsonBtn: 'Download JSON',
      copyJsonBtn: 'Copy JSON',
      importJsonFileBtn: 'Import JSON File',
      pasteJsonLabel: 'Or paste JSON text to restore',
      applyJsonTextBtn: 'Restore JSON Text',
      resetAllBtn: 'Reset All',

      tapToStart: 'TAP TO START',
      tapToEdit: 'TAP TO EDIT',
      runningTapPause: 'RUNNING · TAP TO PAUSE',
      pausedTapResume: 'PAUSED · TAP TO RESUME',
      doneTapRestart: 'DONE · TAP TO RESTART',
      completeTapRestart: 'COMPLETE · TAP TO RESTART',
      readyPrefix: 'READY',
      leftSuffix: 's LEFT',

      dotNames: {
        barbell: 'Barbell', dumbbell: 'Dumbbell', fire: 'Flame', headphones: 'Audio', handshake: 'Spotter',
        bolt: 'Bolt', heart: 'Heart', trophy: 'Trophy', shield: 'Alert', clock: 'Timer'
      },
      animNames: {
        'barbell-lift': 'Barbell Lift', 'flame-flicker': 'Live Flame', equalizer: 'Equalizer',
        'pulse-heart': 'Heartbeat', 'bolt-charge': 'Energy Bolt', 'wave-welcome': 'Wave Arrow'
      },

      toastStorageFull: 'Storage quota full. Try a smaller image.',
      toastMovedUp: 'Moved block up',
      toastMovedDown: 'Moved block down',
      toastPaneSaved: 'Block settings applied',
      toastImageLoaded: 'Custom image loaded',
      toastBoardSaved: 'Signboard #{n} updated',
      toastSoundOn: 'Timer Beep ON',
      toastSoundOff: 'Timer Muted',
      toastWakeOn: 'Screen Wake Lock active',
      toastWakeFallback: 'Wake Lock limited — Fallback active',
      toastFallbackOff: 'Fallback keep-awake disabled',
      toastFallbackOn: '1px silent fallback enabled',
      toastJsonExported: 'JSON backup downloaded',
      toastJsonCopied: 'Backup JSON copied to clipboard',
      toastJsonShown: 'JSON displayed in the box below.',
      toastJsonRestored: 'Backup restored successfully',
      toastJsonInvalid: 'Restore failed: invalid JSON format',
      toastJsonEmpty: 'Please paste JSON text first',
      toastResetDone: 'Reset to defaults',
      toastCountdownReset: 'Countdown reset ({time})',
      confirmReset: 'Reset all split layouts, timer configs, and signboard presets to defaults?',

      defaultPresets: [
        { slotLabel: 'Heavy Set', tag: 'HEAVY SET · RACK', mainText: 'Heavy Sets · 3 Left', subText: 'Feel free to ask if you want to work in!' },
        { slotLabel: 'Work In', tag: 'OPEN TO WORK IN', mainText: 'Open to Train Together!', subText: 'Need a spot or want to chat routines? Say hi!' },
        { slotLabel: 'Focus', tag: 'NOISE CANCELING', mainText: 'Focus Mode (ANC On)', subText: 'Wave if you need anything urgent' },
        { slotLabel: 'Custom A', tag: 'CUSTOM PRESET A', mainText: 'Free Weights in Progress · Almost Done', subText: 'Happy to share or work in if you need it!' },
        { slotLabel: 'BRB', tag: 'BE RIGHT BACK', mainText: 'Quick Water Break · Back in 3m', subText: 'Equipment in use — returning shortly' }
      ],
      durFmt: (h, m, s) => {
        const p = [];
        if (h > 0) p.push(`${h}h`);
        if (m > 0) p.push(`${m}m`);
        if (s > 0 || p.length === 0) p.push(`${s}s`);
        return p.join(' ');
      }
    },

    ja: {
      langAuto: '自動（端末の言語設定）',
      langSectionTitle: '言語設定 (Language)',
      langCurrentHint: '現在の言語: {lang}（端末設定: {sys}）',
      langName: { ko: '한국어', en: 'English', ja: '日本語', zh: '中文', hi: 'हिन्दी' },

      cancel: 'キャンセル',
      apply: '適用',
      close: '閉じる',
      done: '完了',

      paneConfigTitle: 'ブロック設定',
      moduleType: 'モジュール種類',
      typeCountdown: 'カウントダウン',
      typeStopwatch: 'ストップウォッチ',
      typeRounds: 'ラウンド',
      typeBoard: '電光掲示板',
      quickTimePresets: 'クイック時間プリセット',
      quickIntervalPresets: 'インターバルプリセット',
      unitHours: '時間',
      unitMinutes: '分',
      unitSeconds: '秒',
      unitWork: '運動 (秒)',
      unitRest: '休憩 (秒)',
      unitRounds: 'ラウンド',
      timePreviewPrefix: '設定時間',
      stopwatchHelp: 'ブロックをタップして開始/一時停止。右上の↺でリセット、Lでラップを記録します。',
      boardHelp: '電光掲示板パネルをタップすると、5つのプリセット切替やテキスト・ドット・画像編集ができます。',

      timerLabelField: 'タイマーラベル（上部バッジ）',
      timerLabelPlaceholder: '空欄でデフォルト名（例: SQUAT REST）',
      digitColor: '数字カラー',
      digitSize: '数字サイズ',
      digitAlign: '配置',
      displayStyle: '表示スタイル',
      motionEffect: 'モーション効果',
      timerIconField: 'タイマーアイコン（任意）',
      blockBgColor: 'ブロック背景色',
      positionOrder: '位置の移動',
      moveUp: '▲ 上へ移動',
      moveDown: '▼ 下へ移動',

      colorAuto: 'テーマ標準 (Auto)',
      colorGreen: 'ネオングリーン',
      colorAmber: 'ネオンアンバー',
      colorWhite: 'ピュアホワイト',
      colorCyan: 'シアン',
      colorRed: 'アラートレッド',
      sizeSm: '標準 (Compact)',
      sizeMd: '大きめ (Large)',
      sizeLg: '特大 (XL)',
      timerSizeNormal: '標準（基本特大）',
      timerSizeLarge: 'さらに大きく (XL+)',
      timerSizeXl: '最大サイズ (XXL)',
      alignCenter: '中央揃え',
      alignLeft: '左揃え',
      alignRight: '右揃え',
      styleClean: '高コントラストネオン',
      styleLed: '全面LEDドットマトリクス',
      effectNone: '固定（なし）',
      effectMarquee: '電光スクロール (Marquee)',
      effectPulse: 'ネオンパルス',
      effectScan: 'LEDスキャンライン',
      iconNone: 'なし',
      iconEmoji: '絵文字',
      iconDot: 'ドットアイコン',
      iconDotAnim: 'ドットアニメ',
      iconImage: '画像',

      boardEditorTitle: '電光掲示板 #{n} 個別設定＆プリセット',
      presetSelectHint: 'プリセット ({count}/15 · この電光掲示板のみ適用)',
      addPresetBtn: 'ADD',
      deletePresetBtn: 'プリセット削除',
      newPresetLabel: 'プリセット {n}',
      toastPresetAdded: 'プリセットを追加しました ({n}/15)',
      toastPresetLimit: 'プリセットは最大15個まで登録できます',
      toastPresetDeleted: 'プリセットを削除しました',
      toastPresetMin: '最低1つのプリセットが必要です',
      presetNameField: 'プリセット名',
      presetNamePlaceholder: '例: 高重量中',
      topTagField: '上部タグバッジ',
      topTagPlaceholder: '例: HEAVY SET',
      mainTextField: 'メインメッセージ',
      mainTextPlaceholder: '遠くから見える大きな文言',
      subTextField: 'サブメッセージ',
      subTextPlaceholder: '補足テキスト',
      accentColorField: 'アクセントカラー',
      fontSizeField: '文字サイズ',
      textAlignField: '文字配置',
      boardStyleField: '掲示板スタイル',
      boardEffectField: 'モーション / アニメーション',
      boardIconField: 'アイコン / ドットアニメ / カスタム画像',
      chooseImage: '画像を選択',
      clearImage: '画像を削除',
      imageHelper: '画像は自動リサイズされ、端末(localStorage)にBase64保存されます。',
      saveToPresetToggle: '変更内容を選択中のプリセットスロットにも保存する',
      applyToThisBoard: 'この掲示板に適用',

      settingsTitle: '設定・言語・画面維持・バックアップ',
      wakeTitle: '画面消灯防止 (Wake Lock)',
      wakeRetryBtn: 'Wake Lockを再要求',
      wakeFallbackBtn: 'フォールバック切替',
      wakeIosTip: 'iOSヒント：低電力モードがオンだと自動ロックされる場合があります。Safariの共有→ホーム画面に追加で全画面アプリとして使えます。',
      wakeOnDetail: 'Screen Wake Lock APIが有効で画面の自動ロックを防止しています。復帰時も自動再取得します。',
      wakeFbDetail: '標準Wake Lockが制限されているため({reason})、1px無音フォールバックが稼働中です。',
      wakeOffDetail: '現在画面維持はオフです({reason})。画面をタップするか下のボタンで再有効化してください。',
      oledShiftToggle: 'OLED焼き付き防止シフト（3分間隔）',
      tipsTitle: 'クイック操作ヒント',
      tipsHtml:
        '• 上部の <strong>1 / 2 / 3 / 4</strong> で分割数を自由に切替できます。<br />• タイマーは<strong>画面タップ</strong>で開始/一時停止します。<br />• カウントダウンを<strong>ダブルタップ</strong>すると設定時間にリセットされます。<br />• 各ブロック右上の <strong>↑ / ↓</strong> で上下を入れ替えできます。<br />• 電光掲示板を<strong>タップ</strong>すると個別編集＆プリセット選択が開きます。',
      backupTitle: 'JSONバックアップ＆復元',
      backupDesc: '分割レイアウト、タイマー設定、電光掲示板プリセットと画像をJSONで保存・復元します。',
      exportJsonBtn: 'JSONダウンロード',
      copyJsonBtn: 'JSONをコピー',
      importJsonFileBtn: 'JSONファイルを読み込む',
      pasteJsonLabel: 'またはJSONテキストを貼り付けて復元',
      applyJsonTextBtn: 'テキストJSON復元',
      resetAllBtn: 'すべて初期化',

      tapToStart: 'タップで開始',
      tapToEdit: 'タップで編集',
      runningTapPause: '計測中 · タップで一時停止',
      pausedTapResume: '一時停止 · タップで再開',
      doneTapRestart: '完了 · タップで再開始',
      completeTapRestart: '完了 · タップで再開始',
      readyPrefix: '準備完了',
      leftSuffix: '秒',

      dotNames: {
        barbell: 'バーベル', dumbbell: 'ダンベル', fire: '炎', headphones: '音楽', handshake: '合トレ',
        bolt: '雷', heart: '心拍', trophy: 'トロフィー', shield: '注意', clock: 'タイマー'
      },
      animNames: {
        'barbell-lift': 'バーベル上げ', 'flame-flicker': 'ゆらぐ炎', equalizer: 'イコライザー',
        'pulse-heart': '心拍パルス', 'bolt-charge': '充電ボルト', 'wave-welcome': 'ウェーブ'
      },

      toastStorageFull: '保存容量が不足しています。画像サイズを小さくしてください。',
      toastMovedUp: 'ブロックを上に移動しました',
      toastMovedDown: 'ブロックを下に移動しました',
      toastPaneSaved: 'ブロック設定を適用しました',
      toastImageLoaded: 'カスタム画像を読み込みました',
      toastBoardSaved: '電光掲示板 #{n} を更新しました',
      toastSoundOn: 'ビープ音 ON',
      toastSoundOff: 'ミュート中',
      toastWakeOn: '画面消灯防止(Wake Lock)が有効になりました',
      toastWakeFallback: 'Wake Lock制限中 — フォールバック有効',
      toastFallbackOff: 'フォールバック維持を停止しました',
      toastFallbackOn: '1px無音フォールバックを有効化しました',
      toastJsonExported: 'JSONバックアップを保存しました',
      toastJsonCopied: 'バックアップJSONをコピーしました',
      toastJsonShown: '下の入力欄にJSONを表示しました。',
      toastJsonRestored: 'バックアップを復元しました',
      toastJsonInvalid: '復元失敗：正しいJSON形式か確認してください',
      toastJsonEmpty: '復元するJSONテキストを入力してください',
      toastResetDone: '初期設定に戻しました',
      toastCountdownReset: 'カウントダウンをリセット ({time})',
      confirmReset: 'すべてのレイアウト、タイマー設定、プリセットを初期状態に戻しますか？',

      defaultPresets: [
        { slotLabel: '高重量中', tag: 'HEAVY SET · RACK', mainText: '高重量トレ中 · 残り3セット', subText: '交代利用をご希望の方はお気軽に声をかけてください！' },
        { slotLabel: '合トレ歓迎', tag: 'OPEN TO WORK IN', mainText: '一緒にトレ歓迎！', subText: '補助(スポット)やメニュー相談など気軽にどうぞ' },
        { slotLabel: '集中モード', tag: 'NOISE CANCELING', mainText: '集中モード（ノイキャン中）', subText: 'ご用の際は手を振って合図してください' },
        { slotLabel: 'カスタム A', tag: 'CUSTOM PRESET A', mainText: 'フリーウェイト中 · まもなく終わります', subText: '必要でしたらすぐに交代できます！' },
        { slotLabel: '離席中', tag: 'BE RIGHT BACK', mainText: '給水・トイレ離席中 · 3分で戻ります', subText: 'バーベル設定そのまま使用中です' }
      ],
      durFmt: (h, m, s) => {
        const p = [];
        if (h > 0) p.push(`${h}時間`);
        if (m > 0) p.push(`${m}分`);
        if (s > 0 || p.length === 0) p.push(`${s}秒`);
        return p.join(' ');
      }
    },

    zh: {
      langAuto: '自动（跟随设备语言）',
      langSectionTitle: '语言设置 (Language)',
      langCurrentHint: '当前语言: {lang}（设备默认: {sys}）',
      langName: { ko: '한국어', en: 'English', ja: '日本語', zh: '中文', hi: 'हिन्दी' },

      cancel: '取消',
      apply: '应用',
      close: '关闭',
      done: '完成',

      paneConfigTitle: '模块设置',
      moduleType: '模块类型',
      typeCountdown: '倒计时',
      typeStopwatch: '秒表',
      typeRounds: '间歇回合',
      typeBoard: '电子看板',
      quickTimePresets: '快速时间预设',
      quickIntervalPresets: '快速间歇预设',
      unitHours: '小时',
      unitMinutes: '分钟',
      unitSeconds: '秒',
      unitWork: '训练 (秒)',
      unitRest: '休息 (秒)',
      unitRounds: '回合数',
      timePreviewPrefix: '设定时长',
      stopwatchHelp: '点击区域即可开始/暂停。右上角 ↺ 重置，L 记录分段计次。',
      boardHelp: '直接点击电子看板区域即可切换5个预设或编辑文字、点阵动画和图片。',

      timerLabelField: '计时器标签（顶部徽章）',
      timerLabelPlaceholder: '留空使用默认名（如 SQUAT REST）',
      digitColor: '数字颜色',
      digitSize: '数字大小',
      digitAlign: '对齐方式',
      displayStyle: '显示风格',
      motionEffect: '动态效果',
      timerIconField: '计时器图标（可选）',
      blockBgColor: '模块背景颜色',
      positionOrder: '调整上下顺序',
      moveUp: '▲ 上移',
      moveDown: '▼ 下移',

      colorAuto: '跟随主题 (Auto)',
      colorGreen: '霓虹绿',
      colorAmber: '霓虹琥珀',
      colorWhite: '纯白',
      colorCyan: '电光青',
      colorRed: '警示红',
      sizeSm: '紧凑 (Compact)',
      sizeMd: '大号 (Large)',
      sizeLg: '超大 (XL)',
      timerSizeNormal: '标准（默认超大）',
      timerSizeLarge: '更大号 (XL+)',
      timerSizeXl: '最大号 (XXL)',
      alignCenter: '居中对齐',
      alignLeft: '左对齐',
      alignRight: '右对齐',
      styleClean: '高对比霓虹',
      styleLed: '全屏LED点阵风',
      effectNone: '静止（无）',
      effectMarquee: '跑马灯滚动 (Marquee)',
      effectPulse: '霓虹呼吸 (Pulse)',
      effectScan: 'LED扫描线 (Scan)',
      iconNone: '无',
      iconEmoji: '表情',
      iconDot: '点阵图标',
      iconDotAnim: '点阵动画',
      iconImage: '图片',

      boardEditorTitle: '电子看板 #{n} 独立设置与预设',
      presetSelectHint: '预设 ({count}/15 · 仅应用于当前看板)',
      addPresetBtn: 'ADD',
      deletePresetBtn: '删除预设',
      newPresetLabel: '预设 {n}',
      toastPresetAdded: '已新增预设 ({n}/15)',
      toastPresetLimit: '最多可保存 15 个预设',
      toastPresetDeleted: '预设已删除',
      toastPresetMin: '至少需要保留 1 个预设',
      presetNameField: '预设名称',
      presetNamePlaceholder: '例如：大重量训练',
      topTagField: '顶部标签',
      topTagPlaceholder: '例如：HEAVY SET',
      mainTextField: '主屏幕大字文案',
      mainTextPlaceholder: '远距离清晰可见的核心内容',
      subTextField: '副标题提示',
      subTextPlaceholder: '补充说明文字',
      accentColorField: '主题高亮色',
      fontSizeField: '字体大小',
      textAlignField: '文字对齐',
      boardStyleField: '看板显示风格',
      boardEffectField: '动态 / 动画效果',
      boardIconField: '图标 / 点阵动画 / 自定义图片',
      chooseImage: '选择图片',
      clearImage: '删除图片',
      imageHelper: '图片会自动压缩并以 Base64 保存在本地 (localStorage)。',
      saveToPresetToggle: '同时覆盖保存到当前选中的预设槽位',
      applyToThisBoard: '应用到此看板',

      settingsTitle: '设置 · 语言 · 屏幕常亮 · 备份',
      wakeTitle: '屏幕常亮 (Wake Lock)',
      wakeRetryBtn: '重新请求常亮',
      wakeFallbackBtn: '切换备用防息屏',
      wakeIosTip: 'iOS 提示：低电量模式会强制锁屏。请在 Safari 点击分享 → 添加到主屏幕，以全屏 PWA 运行。',
      wakeOnDetail: 'Screen Wake Lock API 已开启，防止自动锁屏，切回前台时自动恢复。',
      wakeFbDetail: '原生常亮受限({reason})，已启用 1px 静音备用常亮方案。',
      wakeOffDetail: '屏幕常亮当前未开启({reason})，点击屏幕或下方按钮重新启用。',
      oledShiftToggle: 'OLED 防烧屏微位移（每3分钟）',
      tipsTitle: '极简操作指南',
      tipsHtml:
        '• 点击顶部 <strong>1 / 2 / 3 / 4</strong> 自由切换分屏数量。<br />• <strong>轻点计时器区域</strong>即可开始/暂停。<br />• <strong>双击倒计时区域</strong>可立即重置为原始设定时间。<br />• 点击各模块右上角 <strong>↑ / ↓</strong> 自由上下换位。<br />• <strong>轻点电子看板</strong>即可独立编辑或切换预设。',
      backupTitle: 'JSON 备份与恢复',
      backupDesc: '将分屏布局、计时器配置、看板预设及图片导出或恢复为 JSON。',
      exportJsonBtn: '下载 JSON',
      copyJsonBtn: '复制 JSON',
      importJsonFileBtn: '导入 JSON 文件',
      pasteJsonLabel: '或直接粘贴 JSON 文本恢复',
      applyJsonTextBtn: '从文本恢复 JSON',
      resetAllBtn: '全部重置',

      tapToStart: '轻点开始',
      tapToEdit: '轻点编辑',
      runningTapPause: '计时中 · 轻点暂停',
      pausedTapResume: '已暂停 · 轻点继续',
      doneTapRestart: '已完成 · 轻点重来',
      completeTapRestart: '已完成 · 轻点重来',
      readyPrefix: '就绪',
      leftSuffix: '秒',

      dotNames: {
        barbell: '杠铃', dumbbell: '哑铃', fire: '火焰', headphones: '耳机', handshake: '搭档',
        bolt: '闪电', heart: '心率', trophy: '奖杯', shield: '提示', clock: '计时'
      },
      animNames: {
        'barbell-lift': '举杠铃', 'flame-flicker': '跃动火焰', equalizer: '音乐律动',
        'pulse-heart': '心跳脉动', 'bolt-charge': '能量充电', 'wave-welcome': '欢迎波浪'
      },

      toastStorageFull: '本地存储空间不足，请缩小上传图片。',
      toastMovedUp: '模块已上移',
      toastMovedDown: '模块已下移',
      toastPaneSaved: '模块设置已应用',
      toastImageLoaded: '自定义图片已加载',
      toastBoardSaved: '电子看板 #{n} 设置已保存',
      toastSoundOn: '提示音已开启',
      toastSoundOff: '已切换为静音',
      toastWakeOn: '屏幕常亮 (Wake Lock) 已激活',
      toastWakeFallback: '原生常亮受限 — 备用常亮已开启',
      toastFallbackOff: '已关闭备用常亮',
      toastFallbackOn: '已开启 1px 静音备用常亮',
      toastJsonExported: '已下载 JSON 备份文件',
      toastJsonCopied: '备份 JSON 已复制到剪贴板',
      toastJsonShown: 'JSON 已显示在下方输入框。',
      toastJsonRestored: '备份数据已恢复',
      toastJsonInvalid: '恢复失败：请检查 JSON 格式是否正确',
      toastJsonEmpty: '请先输入要恢复的 JSON 内容',
      toastResetDone: '已恢复默认设置',
      toastCountdownReset: '倒计时已重置 ({time})',
      confirmReset: '确定将所有分屏布局、计时器和看板预设恢复为默认值吗？',

      defaultPresets: [
        { slotLabel: '大重量', tag: 'HEAVY SET · RACK', mainText: '大重量训练中 · 还剩3组', subText: '如需交替使用器械欢迎随时打招呼！' },
        { slotLabel: '欢迎合练', tag: 'OPEN TO WORK IN', mainText: '欢迎一起练！', subText: '需要保护(辅助)或交流训练计划请随时开口' },
        { slotLabel: '专注模式', tag: 'NOISE CANCELING', mainText: '专注模式（降噪耳机中）', subText: '有事请直接挥手示意' },
        { slotLabel: '自定义 A', tag: 'CUSTOM PRESET A', mainText: '自由重量训练中 · 很快结束', subText: '如需使用可以随时交替！' },
        { slotLabel: '暂离3分', tag: 'BE RIGHT BACK', mainText: '去喝水/洗手间 · 3分钟内返回', subText: '杠铃片使用中请勿拆卸' }
      ],
      durFmt: (h, m, s) => {
        const p = [];
        if (h > 0) p.push(`${h}小时`);
        if (m > 0) p.push(`${m}分钟`);
        if (s > 0 || p.length === 0) p.push(`${s}秒`);
        return p.join(' ');
      }
    },

    hi: {
      langAuto: 'ऑटो (डिवाइस की भाषा)',
      langSectionTitle: 'भाषा सेटिंग (Language)',
      langCurrentHint: 'सक्रिय भाषा: {lang} (डिवाइस: {sys})',
      langName: { ko: '한국어', en: 'English', ja: '日本語', zh: '中文', hi: 'हिन्दी' },

      cancel: 'रद्द करें',
      apply: 'लागू करें',
      close: 'बंद करें',
      done: 'पूर्ण',

      paneConfigTitle: 'ब्लॉक सेटिंग्स',
      moduleType: 'मॉड्यूल प्रकार',
      typeCountdown: 'काउंटडाउन',
      typeStopwatch: 'स्टॉपवॉच',
      typeRounds: 'राउंड्स',
      typeBoard: 'साइनबोर्ड',
      quickTimePresets: 'त्वरित समय प्रीसेट',
      quickIntervalPresets: 'इंटरवल प्रीसेट',
      unitHours: 'घंटे',
      unitMinutes: 'मिनट',
      unitSeconds: 'सेकंड',
      unitWork: 'वर्क (से.)',
      unitRest: 'रेस्ट (से.)',
      unitRounds: 'राउंड',
      timePreviewPrefix: 'कुल समय',
      stopwatchHelp: 'शुरू/रोकने के लिए ब्लॉक पर टैप करें। रीसेट के लिए ↺ और लैप के लिए L दबाएं।',
      boardHelp: '5 प्रीसेट चुनने या टेक्स्ट, आइकन और इमेज एडिट करने के लिए सीधे साइनबोर्ड पर टैप करें।',

      timerLabelField: 'टाइमर लेबल (शीर्ष बैज)',
      timerLabelPlaceholder: 'वैकल्पिक (जैसे: SQUAT REST)',
      digitColor: 'अंकों का रंग',
      digitSize: 'अंकों का आकार',
      digitAlign: 'अलाइनमेंट',
      displayStyle: 'डिस्प्ले स्टाइल',
      motionEffect: 'मोशन इफ़ेक्ट',
      timerIconField: 'टाइमर आइकन (वैकल्पिक)',
      blockBgColor: 'ब्लॉक बैकग्राउंड रंग',
      positionOrder: 'क्रम बदलें',
      moveUp: '▲ ऊपर ले जाएं',
      moveDown: '▼ नीचे ले जाएं',

      colorAuto: 'थीम डिफ़ॉल्ट (Auto)',
      colorGreen: 'नियॉन ग्रीन',
      colorAmber: 'नियॉन एम्बर',
      colorWhite: 'प्योर व्हाइट',
      colorCyan: 'इलेक्ट्रिक सियान',
      colorRed: 'अलर्ट रेड',
      sizeSm: 'कॉम्पैक्ट',
      sizeMd: 'बड़ा (Large)',
      sizeLg: 'अतिरिक्त बड़ा (XL)',
      timerSizeNormal: 'सामान्य (Extra Large)',
      timerSizeLarge: 'और बड़ा (XL+)',
      timerSizeXl: 'अधिकतम (XXL)',
      alignCenter: 'केंद्र (Center)',
      alignLeft: 'बाएं (Left)',
      alignRight: 'दाएं (Right)',
      styleClean: 'हाई-कंट्रास्ट नियॉन',
      styleLed: 'फुल LED डॉट मैट्रिक्स',
      effectNone: 'स्थिर (कोई नहीं)',
      effectMarquee: 'स्क्रॉलिंग (Marquee)',
      effectPulse: 'नियॉन पल्स',
      effectScan: 'LED स्कैनलाइन',
      iconNone: 'कोई नहीं',
      iconEmoji: 'इमोजी',
      iconDot: 'डॉट आइकन',
      iconDotAnim: 'डॉट एनीमेशन',
      iconImage: 'इमेज',

      boardEditorTitle: 'साइनबोर्ड #{n} सेटिंग्स और प्रीसेट',
      presetSelectHint: 'प्रीसेट ({count}/15 · केवल इस बोर्ड पर लागू)',
      addPresetBtn: 'ADD',
      deletePresetBtn: 'प्रीसेट हटाएं',
      newPresetLabel: 'प्रीसेट {n}',
      toastPresetAdded: 'नया प्रीसेट जोड़ा गया ({n}/15)',
      toastPresetLimit: 'अधिकतम 15 प्रीसेट सहेजे जा सकते हैं',
      toastPresetDeleted: 'प्रीसेट हटाया गया',
      toastPresetMin: 'कम से कम 1 प्रीसेट आवश्यक है',
      presetNameField: 'प्रीसेट नाम',
      presetNamePlaceholder: 'जैसे: हैवी सेट',
      topTagField: 'शीर्ष बैज टैग',
      topTagPlaceholder: 'जैसे: HEAVY SET',
      mainTextField: 'मुख्य संदेश',
      mainTextPlaceholder: 'दूर से दिखने वाला बड़ा टेक्स्ट',
      subTextField: 'उप-संदेश',
      subTextPlaceholder: 'अतिरिक्त जानकारी',
      accentColorField: 'एक्सेंट रंग',
      fontSizeField: 'फ़ॉन्ट आकार',
      textAlignField: 'टेक्स्ट अलाइनमेंट',
      boardStyleField: 'बोर्ड स्टाइल',
      boardEffectField: 'मोशन / एनीमेशन',
      boardIconField: 'आइकन / डॉट एनीमेशन / कस्टम इमेज',
      chooseImage: 'इमेज चुनें',
      clearImage: 'इमेज हटाएं',
      imageHelper: 'इमेज अपने आप रीसाइज़ होकर localStorage में Base64 के रूप में सहेजी जाती है।',
      saveToPresetToggle: 'बदलाव को चुने हुए प्रीसेट टेम्पलेट में भी सेव करें',
      applyToThisBoard: 'इस बोर्ड पर लागू करें',

      settingsTitle: 'सेटिंग्स · भाषा · स्क्रीन ऑन · बैकअप',
      wakeTitle: 'स्क्रीन चालू रखें (Wake Lock)',
      wakeRetryBtn: 'Wake Lock पुनः अनुरोध',
      wakeFallbackBtn: 'फॉलबैक टॉगल करें',
      wakeIosTip: 'iOS टिप: लो पावर मोड बंद रखें। फुल-स्क्रीन ऐप के लिए Safari शेयर → Add to Home Screen चुनें।',
      wakeOnDetail: 'Screen Wake Lock API सक्रिय है और स्क्रीन को लॉक होने से रोक रहा है।',
      wakeFbDetail: 'नेटिव Wake Lock सीमित है ({reason})। 1px साइलेंट फॉलबैक चालू है।',
      wakeOffDetail: 'स्क्रीन ऑन फ़ीचर अभी बंद है ({reason})। चालू करने के लिए स्क्रीन पर टैप करें।',
      oledShiftToggle: 'OLED बर्न-इन सुरक्षा शिफ्ट (हर 3 मिनट)',
      tipsTitle: 'त्वरित उपयोग टिप्स',
      tipsHtml:
        '• ऊपर <strong>1 / 2 / 3 / 4</strong> से स्प्लिट लेआउट बदलें।<br />• टाइमर शुरू/रोकने के लिए <strong>ब्लॉक पर टैप</strong> करें।<br />• मूल समय पर रीसेट करने के लिए काउंटडाउन पर <strong>डबल-टैप</strong> करें।<br />• क्रम बदलने के लिए <strong>↑ / ↓</strong> दबाएं।<br />• प्रीसेट या टेक्स्ट बदलने के लिए <strong>साइनबोर्ड पर टैप</strong> करें।',
      backupTitle: 'JSON बैकअप और रीस्टोर',
      backupDesc: 'सभी लेआउट, टाइमर सेटिंग्स और साइनबोर्ड प्रीसेट को JSON में बैकअप या रीस्टोर करें।',
      exportJsonBtn: 'JSON डाउनलोड',
      copyJsonBtn: 'JSON कॉपी करें',
      importJsonFileBtn: 'JSON फ़ाइल चुनें',
      pasteJsonLabel: 'या JSON टेक्स्ट पेस्ट करके रीस्टोर करें',
      applyJsonTextBtn: 'टेक्स्ट JSON रीस्टोर',
      resetAllBtn: 'सब रीसेट करें',

      tapToStart: 'शुरू करने के लिए टैप करें',
      tapToEdit: 'एडिट के लिए टैप करें',
      runningTapPause: 'चल रहा है · रोकने को टैप करें',
      pausedTapResume: 'रुका हुआ · फिर शुरू करने को टैप करें',
      doneTapRestart: 'पूर्ण · दोबारा शुरू करने को टैप करें',
      completeTapRestart: 'पूर्ण · दोबारा शुरू करने को टैप करें',
      readyPrefix: 'तैयार',
      leftSuffix: 'से. शेष',

      dotNames: {
        barbell: 'बारबेल', dumbbell: 'डंबल', fire: 'आग', headphones: 'ऑडियो', handshake: 'साथी',
        bolt: 'बिजली', heart: 'दिल', trophy: 'ट्रॉफी', shield: 'अलर्ट', clock: 'टाइमर'
      },
      animNames: {
        'barbell-lift': 'बारबेल लिफ्ट', 'flame-flicker': 'जलती लौ', equalizer: 'इक्वलाइज़र',
        'pulse-heart': 'हार्टबीट', 'bolt-charge': 'एनर्जी बोल्ट', 'wave-welcome': 'वेव एरो'
      },

      toastStorageFull: 'स्टोरेज भर गया है। कृपया छोटी इमेज चुनें।',
      toastMovedUp: 'ब्लॉक ऊपर ले जाया गया',
      toastMovedDown: 'ब्लॉक नीचे ले जाया गया',
      toastPaneSaved: 'ब्लॉक सेटिंग्स लागू हुईं',
      toastImageLoaded: 'कस्टम इमेज लोड हो गई',
      toastBoardSaved: 'साइनबोर्ड #{n} अपडेट हुआ',
      toastSoundOn: 'टाइमर बीप चालू',
      toastSoundOff: 'टाइमर म्यूट',
      toastWakeOn: 'Screen Wake Lock सक्रिय हुआ',
      toastWakeFallback: 'Wake Lock सीमित — फॉलबैक सक्रिय',
      toastFallbackOff: 'फॉलबैक बंद किया गया',
      toastFallbackOn: '1px साइलेंट फॉलबैक चालू हुआ',
      toastJsonExported: 'JSON बैकअप डाउनलोड हुआ',
      toastJsonCopied: 'बैकअप JSON कॉपी हो गया',
      toastJsonShown: 'नीचे बॉक्स में JSON दिखाया गया है।',
      toastJsonRestored: 'बैकअप सफलतापूर्वक रीस्टोर हुआ',
      toastJsonInvalid: 'रीस्टोर विफल: सही JSON जांचें',
      toastJsonEmpty: 'कृपया पहले JSON टेक्स्ट पेस्ट करें',
      toastResetDone: 'डिफ़ॉल्ट सेटिंग्स पर रीसेट हुआ',
      toastCountdownReset: 'काउंटडाउन रीसेट ({time})',
      confirmReset: 'क्या सभी लेआउट, टाइमर और साइनबोर्ड प्रीसेट रीसेट करें?',

      defaultPresets: [
        { slotLabel: 'हैवी सेट', tag: 'HEAVY SET · RACK', mainText: 'हैवी वर्कआउट · 3 सेट बाकी', subText: 'बारी-बारी से उपयोग करने के लिए बेझिझक पूछें!' },
        { slotLabel: 'साथ ट्रेनिंग', tag: 'OPEN TO WORK IN', mainText: 'साथ वर्कआउट का स्वागत!', subText: 'स्पॉट चाहिए या टिप्स साझा करने हों तो बात करें' },
        { slotLabel: 'फोकस मोड', tag: 'NOISE CANCELING', mainText: 'फोकस मोड (ANC चालू)', subText: 'ज़रूरी बात के लिए हाथ हिलाकर इशारा करें' },
        { slotLabel: 'कस्टम A', tag: 'CUSTOM PRESET A', mainText: 'फ्री वेट वर्कआउट · जल्द समाप्त होगा', subText: 'चाहें तो बारी-बारी से उपयोग कर सकते हैं!' },
        { slotLabel: '3 मि. ब्रेक', tag: 'BE RIGHT BACK', mainText: 'पानी ब्रेक · 3 मिनट में वापस', subText: 'उपकरण उपयोग में है — जल्द लौट रहा हूँ' }
      ],
      durFmt: (h, m, s) => {
        const p = [];
        if (h > 0) p.push(`${h} घंटे`);
        if (m > 0) p.push(`${m} मि.`);
        if (s > 0 || p.length === 0) p.push(`${s} से.`);
        return p.join(' ');
      }
    }
  };

  window.GymI18n = {
    SUPPORTED_LANGS,
    detectSystemLanguage,
    resolveLanguage(pref) {
      if (pref && pref !== 'auto' && SUPPORTED_LANGS.includes(pref)) {
        return pref;
      }
      return detectSystemLanguage();
    },
    getPack(pref) {
      const lang = this.resolveLanguage(pref);
      return DICT[lang] || DICT.en;
    },
    findMatchingDefaultPresetIndex(mainText, subText) {
      const legacySlot3Main = [
        'PR 도전 중 · 화이팅!',
        'Going for a PR!',
        'PR挑戦中 · ファイト！',
        '冲击个人记录 PR 中！',
        'नया PR प्रयास · चलो!'
      ];
      if (legacySlot3Main.includes(mainText)) return 3;

      for (let l = 0; l < SUPPORTED_LANGS.length; l++) {
        const list = DICT[SUPPORTED_LANGS[l]].defaultPresets;
        for (let i = 0; i < list.length; i++) {
          if (list[i].mainText === mainText && list[i].subText === subText) {
            return i;
          }
        }
      }
      return -1;
    },
    t(pref, key, vars) {
      const pack = this.getPack(pref);
      let val = pack[key] !== undefined ? pack[key] : DICT.en[key] || key;
      if (typeof val === 'string' && vars) {
        Object.keys(vars).forEach((k) => {
          val = val.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
        });
      }
      return val;
    }
  };
})();
