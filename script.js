(function () {
  /* ==========================================================================
     Shared Pure Helpers (Exported for Unit Tests & Used by Static Runtime)
     ========================================================================== */
  const DISCORD_URL = 'https://discord.com/users/1071929676223762452';
  const DEFAULT_THUMB_ASPECT_RATIO = 16 / 9;
  const WORK_CAROUSEL_SPEED_PX = 44;
  const CLIENTS_MARQUEE_SPEED_PX_PER_SEC = 42;
  const SHOWCASE_AUTOPLAY_INTERVAL_MS = 2800;
  const METRIC_COUNTUP_DURATION_MS = 2600;
  const MAX_ATTACHMENTS = 6;
  const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
  const MINECRAFT_USERNAME_RE = /^[A-Za-z0-9_]{3,16}$/;
  const CLOUD_HOST_BARE_REGEX =
    /^(?:file\.garden|kappalol\.com|kappa\.lol|i\.imgur\.com|cdn\.discordapp\.com|media\.discordapp\.net)\//i;

  const FALLBACK_WORK_ITEMS = [
    { src: 'thumbnails/frutiger-aero.webp', alt: 'Frutiger Aero thumbnail artwork', title: 'Frutiger Aero' },
    { src: 'thumbnails/2027.webp', alt: '2027 thumbnail artwork', title: '2027' },
    { src: 'thumbnails/jumper-adventure.webp', alt: 'Jumper Adventure thumbnail artwork', title: 'Jumper Adventure' },
    { src: 'thumbnails/dune-worm-boss.webp', alt: 'Dune Worm Boss thumbnail artwork', title: 'Dune Worm Boss' },
    { src: 'thumbnails/defeated.webp?v=2', alt: 'Defeated thumbnail artwork', title: 'Defeated' },
    { src: 'thumbnails/spiders.webp', alt: 'Spiders thumbnail artwork', title: 'Spiders' },
    { src: 'thumbnails/war.webp', alt: 'War thumbnail artwork', title: 'War' },
    { src: 'thumbnails/abyss-eyes.webp?v=2', alt: 'Abyss Eyes thumbnail artwork', title: 'Abyss Eyes' },
    { src: 'thumbnails/jungle-boss.webp', alt: 'Jungle Boss thumbnail artwork', title: 'Jungle Boss' },
    { src: 'thumbnails/ombari.webp', alt: 'Ombari thumbnail artwork', title: 'Ombari' },
  ];

  const FALLBACK_EDIT_VIDEOS = [
    {
      id: 'edit-1zqth0lnwkg',
      url: 'https://youtu.be/1zQTh0lnWKg',
      title: 'The H0nri 3k Pack',
      creator: 'H0nri',
      category: 'montage',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'The H0nri 3k Pack — Minecraft pack release & montage edit.',
    },
    {
      id: 'edit-g-faghmmcfm',
      url: 'https://youtu.be/G-FagHMMcfM',
      title: 'H0nri 2k Pack Release.',
      creator: 'H0nri',
      category: 'montage',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'H0nri 2k Pack Release — Minecraft pack release & montage edit.',
    },
    {
      id: 'edit-b0pv3vhc4ga',
      url: 'https://youtu.be/B0pv3vhc4GA',
      title: 'Hive MACHO Pack Folder',
      creator: 'jze',
      category: 'long-form',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'Hive MACHO Pack Folder — YouTube showcase edit.',
    },
    {
      id: 'edit-z5geimqfssg',
      url: 'https://youtu.be/z5geIMQfSsg',
      title: 'Hive FINEST Pack Folder',
      creator: 'jze',
      category: 'motion',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'Hive FINEST Pack Folder — YouTube showcase & motion edit.',
    },
    {
      id: 'edit-du0ltq63480',
      url: 'https://youtu.be/Du0LtQ63480',
      title: 'MT3',
      creator: 'timeski',
      category: 'montage',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'MT3 — Montage edit for timeski.',
    },
    {
      id: 'edit-0fcnuwkituk',
      url: 'https://youtu.be/0fcNuWkITuk',
      title: 'Ultimate Jz',
      creator: 'jze',
      category: 'advertising',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'Ultimate Jz — Featured pack release & channel trailer edit.',
    },
    {
      id: 'edit-wvwupi3zo0k',
      url: 'https://youtu.be/WVWUPI3Zo0k',
      title: 'Hive A-TIER Pack Folder',
      creator: 'jze',
      category: 'long-form',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'Hive A-TIER Pack Folder — YouTube showcase edit.',
    },
    {
      id: 'edit-w5xpk_uyf5y',
      url: 'https://youtu.be/w5xPk_uYf5Y',
      title: 'Hive ABSOLUTELY NO CAP Pack Folder (10+)',
      creator: 'jze',
      category: 'advertising',
      platform: 'YouTube',
      aspectRatio: '16:9',
      caption: 'Hive ABSOLUTELY NO CAP Pack Folder (10+) — YouTube showcase edit.',
    },
  ];

  const CLIENT_PROFILE_ITEMS = [
    {
      id: 'wisp',
      name: 'Wisp',
      handle: '@wisp',
      subscribers: '5.91M Subscribers',
      url: 'https://www.youtube.com/@wisp',
      avatarSrc: 'avatars/wisp.webp',
      theme: 'mist',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'sharpness',
      name: 'Sharpness',
      handle: '@sharpnessyt',
      subscribers: '1.01M Subscribers',
      url: 'https://www.youtube.com/@sharpnessyt',
      avatarSrc: 'avatars/sharpnessyt.webp',
      theme: 'white',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'reddoons',
      name: 'Reddoons',
      handle: '@reddoons',
      subscribers: '776K Subscribers',
      url: 'https://www.youtube.com/@reddoons',
      avatarSrc: 'avatars/reddoons.webp',
      theme: 'stone',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'avoma',
      name: 'Avoma',
      handle: '@avoma',
      subscribers: '221K Subscribers',
      url: 'https://www.youtube.com/@avoma',
      avatarSrc: 'avatars/avoma.webp',
      theme: 'sand',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'beeps',
      name: 'Beeps',
      handle: '@Beepstv',
      subscribers: '68.4K Subscribers',
      url: 'https://www.youtube.com/@Beepstv',
      avatarSrc: 'avatars/Beepstv.webp',
      theme: 'silver',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'icynutella',
      name: 'Icynutella',
      handle: '@icynutella',
      subscribers: '56.4K Subscribers',
      url: 'https://www.youtube.com/@icynutella',
      avatarSrc: 'avatars/icynutella.webp',
      theme: 'mist',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'icynutella2',
      name: 'IcyNutella 2',
      handle: '@icynutella2',
      subscribers: '16.9K Subscribers',
      url: 'https://www.youtube.com/@icynutella2',
      avatarSrc: 'avatars/icynutella2.webp',
      theme: 'sand',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'mbrayanc',
      name: 'I am MBrayanC',
      handle: '@soyjess_gg',
      subscribers: '11.1K Subscribers',
      url: 'https://youtube.com/@soyjess_gg',
      avatarSrc: 'avatars/soyjess_gg.webp',
      theme: 'paper',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'weirdguy_xd',
      name: 'weirdguy_xd',
      handle: '@whoisweirdguy',
      subscribers: '5.33K Subscribers',
      url: 'https://www.youtube.com/@whoisweirdguy',
      avatarSrc: 'avatars/whoisweirdguy.webp',
      theme: 'mist',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'h0nri',
      name: 'H0nri',
      handle: '@h0nritv',
      subscribers: '4.26K Subscribers',
      url: 'https://www.youtube.com/@h0nritv',
      avatarSrc: 'avatars/h0nritv.webp',
      theme: 'silver',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'neokg',
      name: 'Neokg',
      handle: '@NeokgMC',
      subscribers: '3.25K Subscribers',
      url: 'https://www.youtube.com/@NeokgMC',
      avatarSrc: 'avatars/NeokgMC.webp',
      theme: 'white',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'deadpoolzain',
      name: 'Deadpoolzain',
      handle: '@deadpoolzain',
      subscribers: '2.78K Subscribers',
      url: 'https://www.youtube.com/@deadpoolzain',
      avatarSrc: 'avatars/deadpoolzain.webp',
      theme: 'paper',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'kremiii',
      name: 'Kremiii',
      handle: '@KremiiiYT',
      subscribers: '1.68K Subscribers',
      url: 'https://www.youtube.com/@KremiiiYT',
      avatarSrc: 'avatars/KremiiiYT.webp',
      theme: 'stone',
      portraitStyle: 'bleed-fade',
    },
  ];

  const EDITS_CLIENT_ITEMS = [
    {
      id: 'h0nri',
      name: 'H0nri',
      handle: '@h0nritv',
      subscribers: '4.26K Subscribers',
      url: 'https://www.youtube.com/@h0nritv',
      avatarSrc: 'avatars/h0nritv.webp',
    },
    {
      id: 'beeps',
      name: 'Beeps',
      handle: '@Beepstv',
      subscribers: '68.4K Subscribers',
      url: 'https://www.youtube.com/@Beepstv',
      avatarSrc: 'avatars/Beepstv.webp',
    },
    {
      id: 'timeski',
      name: 'Timeski',
      handle: '@timeskii',
      subscribers: '19 Subscribers',
      url: 'https://www.youtube.com/@timeskii',
      avatarSrc: 'avatars/timeskii.webp',
    },
  ];

  const BUNDLE_COUNT_MIN = 2;
  const BUNDLE_COUNT_MAX = 6;
  const BUNDLE_DEFAULT_COUNT = 4;
  const BUNDLE_SPECS = {
    2: { priceTag: '$60+', minBudget: 60, defaultBudget: 80, maxBudget: 350, step: 10 },
    3: { priceTag: '$90+', minBudget: 80, defaultBudget: 120, maxBudget: 480, step: 10 },
    4: { priceTag: '$120+', minBudget: 100, defaultBudget: 160, maxBudget: 600, step: 10 },
    5: { priceTag: '$150+', minBudget: 130, defaultBudget: 200, maxBudget: 750, step: 10 },
    6: { priceTag: '$180+', minBudget: 160, defaultBudget: 240, maxBudget: 900, step: 10 },
  };
  const INQUIRY_PACKAGES = [
    {
      id: 'single',
      title: 'Single Thumbnail',
      priceTag: '$35+',
      subtitle: '24–48h delivery · 2 revisions included',
      minBudget: 35,
      maxBudget: 280,
      defaultBudget: 60,
      step: 5,
      isMonthly: false,
    },
    {
      id: 'bundle',
      title: 'Multi Thumbnail',
      priceTag: '$120+',
      subtitle: '4 thumbnails · Priority queue · A/B concepts',
      minBudget: 120,
      maxBudget: 600,
      defaultBudget: 160,
      step: 10,
      isMonthly: false,
    },
    {
      id: 'retainer',
      title: 'Long-Term Retainer',
      priceTag: 'Monthly',
      subtitle: 'Dedicated slots · Consistent channel branding',
      minBudget: 160,
      maxBudget: 2300,
      defaultBudget: 350,
      step: 25,
      isMonthly: true,
    },
  ];
  const SINGLE_TURNAROUND_OPTIONS = [
    { value: 'Standard (24–48h)', label: 'Standard (24–48h)', rushFee: 0 },
    { value: 'Rush (Under 24h · +$10)', label: 'Rush (Under 24h · +$10)', rushFee: 10 },
    { value: 'Flexible / No rush', label: 'Flexible / No rush', rushFee: 0 },
  ];
  const BUNDLE_TURNAROUND_OPTIONS = [
    { value: 'Batch Standard (3–5 days)', label: 'Batch Standard (3–5 days)', rushFee: 0 },
    { value: 'Priority Rush (48h · +$10)', label: 'Priority Rush (48h · +$10)', rushFee: 10 },
    { value: 'Flexible / Staggered', label: 'Flexible / Staggered', rushFee: 0 },
  ];
  const TURNAROUND_CHOICES = SINGLE_TURNAROUND_OPTIONS.map((o) => o.value);
  const EDITS_BUDGET_MAX = 5000;
  const EDITS_RUSH_FEE = 20;
  const EDITS_SLIDER_CURVE_EXPONENT = 2.2;
  const EDIT_FORMAT_OPTIONS = [
    {
      id: 'Long-Form',
      minBudget: 120,
      defaultBudget: 200,
      maxBudget: EDITS_BUDGET_MAX,
      turnarounds: [
        { value: 'Standard (5–7 days)', label: 'Standard (5–7 days)', rushFee: 0 },
        { value: 'Rush (Up to 48h · +$20)', label: 'Rush (Up to 48h · +$20)', rushFee: EDITS_RUSH_FEE },
        { value: 'Flexible / No rush', label: 'Flexible / No rush', rushFee: 0 },
      ],
    },
    {
      id: 'Short-Form',
      minBudget: 35,
      defaultBudget: 55,
      maxBudget: EDITS_BUDGET_MAX,
      turnarounds: [
        { value: 'Standard (48h)', label: 'Standard (48h)', rushFee: 0 },
        { value: 'Rush (Under 24h · +$20)', label: 'Rush (Under 24h · +$20)', rushFee: EDITS_RUSH_FEE },
        { value: 'Flexible / No rush', label: 'Flexible / No rush', rushFee: 0 },
      ],
    },
    {
      id: 'Montage',
      minBudget: 50,
      defaultBudget: 85,
      maxBudget: EDITS_BUDGET_MAX,
      turnarounds: [
        { value: 'Standard (3 days)', label: 'Standard (3 days)', rushFee: 0 },
        { value: 'Rush (Up to 48h · +$20)', label: 'Rush (Up to 48h · +$20)', rushFee: EDITS_RUSH_FEE },
        { value: 'Flexible / No rush', label: 'Flexible / No rush', rushFee: 0 },
      ],
    },
    {
      id: 'Other',
      minBudget: 75,
      defaultBudget: 125,
      maxBudget: EDITS_BUDGET_MAX,
      turnarounds: [
        { value: 'Standard (3–5 days)', label: 'Standard (3–5 days)', rushFee: 0 },
        { value: 'Rush (Up to 48h · +$20)', label: 'Rush (Up to 48h · +$20)', rushFee: EDITS_RUSH_FEE },
        { value: 'Flexible / No rush', label: 'Flexible / No rush', rushFee: 0 },
      ],
    },
  ];
  const PAYMENT_METHODS = ['Wise', 'Remitly'];
  const PAYMENT_TERMS = ['Full Upfront', '50% Upfront'];

  function getTurnaroundOptionsForPackage(packageId) {
    if (packageId === 'retainer') return [];
    if (packageId === 'bundle') return BUNDLE_TURNAROUND_OPTIONS;
    return SINGLE_TURNAROUND_OPTIONS;
  }

  function getTurnaroundRushFee(packageId, turnaround) {
    const opts = getTurnaroundOptionsForPackage(packageId);
    const match = opts.find((o) => o.value === turnaround);
    return match ? match.rushFee : 0;
  }

  function resolveEditFormatId(editFormat) {
    const raw = (editFormat || '').trim().toLowerCase();
    if (!raw || raw === 'long-form') return 'Long-Form';
    if (raw === 'short-form') return 'Short-Form';
    if (raw === 'montage') return 'Montage';
    return 'Other';
  }

  function getEditFormatOption(editFormat) {
    const id = resolveEditFormatId(editFormat);
    return EDIT_FORMAT_OPTIONS.find((opt) => opt.id === id) || EDIT_FORMAT_OPTIONS[0];
  }

  function getEditTurnaroundOptions(editFormat) {
    return getEditFormatOption(editFormat).turnarounds;
  }

  function getEditTurnaroundRushFee(editFormat, turnaround) {
    const opts = getEditTurnaroundOptions(editFormat);
    const match = opts.find((o) => o.value === turnaround);
    return match ? match.rushFee : 0;
  }

  function normalizeWheelDelta(deltaY, deltaMode, viewportHeight) {
    if (!Number.isFinite(deltaY) || deltaY === 0) return 0;
    const vh = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 900;
    if (deltaMode === 1) return deltaY * 36;
    if (deltaMode === 2) return deltaY * vh * 0.85;
    return deltaY;
  }

  function clampTarget(value, minY, maxY) {
    const low = Number.isFinite(minY) ? minY : 0;
    const high = Number.isFinite(maxY) && maxY >= low ? maxY : low;
    if (!Number.isFinite(value)) return low;
    return Math.max(low, Math.min(high, value));
  }

  function computeCenteredScrollTarget({
    elementTop = 0,
    elementHeight = 0,
    viewportHeight = 900,
    navHeight = 70,
    maxScrollY = 0,
  } = {}) {
    const safeTop = Number.isFinite(elementTop) ? elementTop : 0;
    const safeHeight = Number.isFinite(elementHeight) && elementHeight > 0 ? elementHeight : 0;
    const safeViewport = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 900;
    const safeNav = Number.isFinite(navHeight) && navHeight >= 0 ? navHeight : 70;
    const visibleHeight = Math.max(1, safeViewport - safeNav);
    const visibleMidY = safeNav + visibleHeight * 0.5;
    const elementMidY = safeTop + safeHeight * 0.5;
    const idealScrollY = elementMidY - visibleMidY;
    return Math.round(clampTarget(idealScrollY, 0, Math.max(0, Number(maxScrollY) || 0)));
  }

  function computeContactFocusState({
    scrollY = 0,
    maxScrollY = 0,
    viewportHeight = 900,
    contactTop = Infinity,
    explicitIntent = null,
    isContactHovered = false,
    isContactFocusedWithin = false,
  } = {}) {
    if (explicitIntent === 'contact') return true;
    if (explicitIntent === 'browse') return false;
    if (isContactHovered || isContactFocusedWithin) return true;
    if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) return false;
    if (!Number.isFinite(maxScrollY) || maxScrollY <= 0) return false;

    const safeScrollY = Number.isFinite(scrollY) ? Math.max(0, scrollY) : 0;
    const distanceFromBottom = Math.max(0, maxScrollY - safeScrollY);
    const contactVisibleTop = Number.isFinite(contactTop) && contactTop <= viewportHeight * 0.56;
    const atBottomFocus =
      distanceFromBottom <= 72 &&
      Number.isFinite(contactTop) &&
      contactTop <= viewportHeight * 0.88;

    return Boolean(contactVisibleTop || atBottomFocus);
  }

  function computeSectionFocusState({
    navFocusSection = null,
    scrollY = 0,
    maxScrollY = 0,
    viewportHeight = 900,
    contactTop = Infinity,
    explicitIntent = null,
    isContactHovered = false,
    isContactFocusedWithin = false,
  } = {}) {
    if (navFocusSection === 'work' || navFocusSection === 'clients' || navFocusSection === 'contact') {
      return navFocusSection;
    }
    const isContactFocused = computeContactFocusState({
      scrollY,
      maxScrollY,
      viewportHeight,
      contactTop,
      explicitIntent,
      isContactHovered,
      isContactFocusedWithin,
    });
    return isContactFocused ? 'contact' : null;
  }

  function stepSmoothScroll(state, dtSeconds) {
    const minY = Number.isFinite(state.minY) ? state.minY : 0;
    const maxY = Number.isFinite(state.maxY) ? state.maxY : minY;
    const targetY = clampTarget(state.targetY, minY, maxY);
    const currentY = clampTarget(state.currentY, minY, maxY);
    const damping = Number.isFinite(state.damping) && state.damping > 0 ? state.damping : 7.8;
    const snapThreshold =
      Number.isFinite(state.snapThreshold) && state.snapThreshold > 0 ? state.snapThreshold : 0.35;
    const clampedDt = Math.min(Math.max(Number.isFinite(dtSeconds) ? dtSeconds : 0.016, 0), 0.05);

    if (clampedDt === 0) {
      return {
        nextY: currentY,
        targetY,
        settled: Math.abs(targetY - currentY) <= snapThreshold,
      };
    }

    const factor = 1 - Math.exp(-damping * clampedDt);
    const nextY = currentY + (targetY - currentY) * factor;

    if (Math.abs(targetY - nextY) <= snapThreshold) {
      return {
        nextY: targetY,
        targetY,
        settled: true,
      };
    }

    return {
      nextY,
      targetY,
      settled: false,
    };
  }

  function computeClientsWindowState(isExpanded, totalCards = 11, primaryCount = 3) {
    const safeTotal = Math.max(0, Number(totalCards) || 0);
    const safePrimary = Math.max(0, Math.min(safeTotal, Number(primaryCount) || 0));
    const extraCount = Math.max(0, safeTotal - safePrimary);
    const expanded = Boolean(isExpanded);
    return {
      isExpanded: expanded,
      buttonLabel: expanded ? 'Collapse' : 'Expand',
      ariaExpanded: expanded ? 'true' : 'false',
      extraCardsHidden: !expanded,
      visibleCount: expanded ? safeTotal : safePrimary,
      collapsedCount: expanded ? 0 : extraCount,
      hasToggle: extraCount > 0,
    };
  }

  function getExtraCardStaggerMs(cardIndex, isExpanded) {
    if (!isExpanded || !Number.isFinite(cardIndex) || cardIndex < 0) return 0;
    return Math.min(cardIndex, 8) * 32;
  }

  function stepLightboxIndex(currentIndex, delta, totalItems) {
    const total = Math.max(0, Number(totalItems) || 0);
    if (total === 0) return 0;
    const base = Number.isFinite(currentIndex) ? currentIndex : 0;
    const offset = Number.isFinite(delta) ? delta : 0;
    return (((base + offset) % total) + total) % total;
  }

  function shouldAutoAdvanceShowcase(input) {
    const total = Math.max(0, Number(input && input.totalItems) || 0);
    if (total <= 1) return false;
    if (input.prefersReducedMotion) return false;
    if (input.isPaused) return false;
    if (!input.isInView) return false;
    if (input.isDocumentHidden) return false;
    if (input.isInquiryOpen) return false;
    return true;
  }

  function formatExhibitCounter(index, totalItems) {
    const total = Math.max(0, Number(totalItems) || 0);
    if (total === 0) return '00 / 00';
    const clamped = stepLightboxIndex(index, 0, total);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(clamped + 1)} / ${pad(total)}`;
  }

  function isBlockedInspectShortcut(evt) {
    if (!evt) return false;
    const key = String(evt.key || '').toLowerCase();
    const code = String(evt.code || '');
    const ctrlOrMeta = Boolean(evt.ctrlKey || evt.metaKey);
    const shift = Boolean(evt.shiftKey);
    const alt = Boolean(evt.altKey);

    if (key === 'f12' || code === 'F12') return true;
    if (ctrlOrMeta && !shift && !alt && (key === 'u' || key === 's')) return true;
    if (ctrlOrMeta && shift && (key === 'i' || key === 'j' || key === 'c' || key === 'k' || key === 'e')) {
      return true;
    }
    if (ctrlOrMeta && alt && (key === 'i' || key === 'j' || key === 'c')) {
      return true;
    }
    return false;
  }

  function interpolateCountUp(target, elapsedMs, durationMs = METRIC_COUNTUP_DURATION_MS) {
    const safeTarget = Number.isFinite(target) && target > 0 ? Math.round(target) : 0;
    if (safeTarget === 0) return 0;
    const safeDuration = Number.isFinite(durationMs) && durationMs > 0 ? durationMs : 0;
    if (safeDuration === 0) return safeTarget;
    const clampedElapsed = Math.min(
      Math.max(Number.isFinite(elapsedMs) ? elapsedMs : 0, 0),
      safeDuration
    );
    const progress = clampedElapsed / safeDuration;
    if (progress >= 1) return safeTarget;
    const eased = 1 - Math.pow(1 - progress, 2);
    return Math.min(safeTarget, Math.round(safeTarget * eased));
  }

  function isSafeWorkImageSrc(src) {
    if (typeof src !== 'string') return false;
    const trimmed = src.trim();
    if (!trimmed) return false;
    const lower = trimmed.toLowerCase();
    if (lower.startsWith('javascript:') || lower.startsWith('vbscript:')) return false;
    if (lower.startsWith('data:') && !lower.startsWith('data:image/')) return false;
    return true;
  }

  function resolveCloudImageSrc(raw) {
    if (typeof raw !== 'string') return '';
    let candidate = raw.trim();
    if (!candidate) return '';
    if (candidate.startsWith('//')) {
      candidate = `https:${candidate}`;
    } else if (CLOUD_HOST_BARE_REGEX.test(candidate)) {
      candidate = `https://${candidate}`;
    }
    return isSafeWorkImageSrc(candidate) ? candidate : '';
  }

  function normalizeWorkImages(rawImages, fallbackImages = []) {
    const normalizeRawList = (list) => {
      if (!Array.isArray(list)) return [];
      const cleaned = [];
      for (const entry of list) {
        let rawSrc = '';
        let rawAlt = '';
        let rawTitle = '';
        if (typeof entry === 'string') {
          rawSrc = resolveCloudImageSrc(entry);
        } else if (entry && typeof entry === 'object') {
          const candidate =
            typeof entry.src === 'string'
              ? entry.src
              : typeof entry.url === 'string'
                ? entry.url
                : typeof entry.link === 'string'
                  ? entry.link
                  : typeof entry.image === 'string'
                    ? entry.image
                    : '';
          rawSrc = resolveCloudImageSrc(candidate);
          if (typeof entry.alt === 'string') rawAlt = entry.alt.trim();
          if (typeof entry.title === 'string') rawTitle = entry.title.trim();
        }
        if (!rawSrc) continue;
        cleaned.push({ src: rawSrc, alt: rawAlt, title: rawTitle });
      }
      return cleaned;
    };

    const fallbackCleaned = normalizeRawList(fallbackImages);
    const primaryList = normalizeRawList(rawImages);
    const chosenList = primaryList.length > 0 ? primaryList : fallbackCleaned;

    return chosenList.map((item, idx) => {
      const padded = String(idx + 1).padStart(2, '0');
      const fallbackItem = fallbackCleaned[idx];
      return {
        index: idx,
        src: item.src,
        alt: item.alt || (fallbackItem && fallbackItem.alt) || `Selected artwork ${padded}`,
        ariaLabel: `Show artwork ${padded}`,
        title: item.title || (fallbackItem && fallbackItem.title) || padded,
        layoutClass: idx === 0 ? 'work-plate--lead' : idx === 1 ? 'work-plate--side' : '',
      };
    });
  }

  function inferImageExtension(mimeType, fileName) {
    const mime = String(mimeType || '').toLowerCase();
    if (mime === 'image/png') return 'png';
    if (mime === 'image/jpeg' || mime === 'image/jpg') return 'jpg';
    if (mime === 'image/webp') return 'webp';
    if (mime === 'image/gif') return 'gif';

    const match = /\.(png|jpe?g|webp|gif)$/i.exec(String(fileName || '').trim());
    if (match) {
      const ext = match[1].toLowerCase();
      return ext === 'jpeg' ? 'jpg' : ext;
    }
    return 'png';
  }

  function isTrustedHostedImageUrl(rawUrl) {
    try {
      const parsed = new URL(String(rawUrl || ''));
      if (parsed.protocol !== 'https:') return false;
      const host = parsed.hostname.toLowerCase();
      if (host === 'kappalol.com') {
        return /^\/[A-Za-z0-9_-]{3,32}(\.(png|jpg|jpeg|webp|gif))?$/.test(parsed.pathname);
      }
      if (/^img\d+\.pixhost\.to$/.test(host)) {
        return parsed.pathname.startsWith('/images/');
      }
      if (host === 'tempfile.org') {
        return /^\/[A-Za-z0-9_-]+\/download$/.test(parsed.pathname);
      }
      return false;
    } catch {
      return false;
    }
  }

  function parseKappalolUploadResponse(data, mimeType, fileName) {
    if (!data || typeof data.link !== 'string') return null;
    const rawExt = typeof data.ext === 'string' ? data.ext.trim().toLowerCase() : '';
    const extSuffix = /^\.(png|jpg|jpeg|webp|gif)$/.test(rawExt)
      ? rawExt
      : `.${inferImageExtension(mimeType, fileName)}`;
    const link = data.link.trim();
    const candidate = link.endsWith(extSuffix) ? link : `${link}${extSuffix}`;
    return isTrustedHostedImageUrl(candidate) ? candidate : null;
  }

  function parseTempfileUploadResponse(data) {
    const id = data && data.success && Array.isArray(data.files) && data.files[0] && data.files[0].id;
    if (typeof id !== 'string' || !id.trim()) return null;
    const candidate = `https://tempfile.org/${id.trim()}/download`;
    return isTrustedHostedImageUrl(candidate) ? candidate : null;
  }

  const NDA_TYPE_SPECS = {
    embargo: {
      id: 'embargo',
      label: 'Until Release',
      fullLabel: 'Confidential Until Release (Showcase allowed after upload)',
      hint: 'Confidential before upload · portfolio showcase allowed after video goes live.',
    },
    strict: {
      id: 'strict',
      label: 'Strict NDA',
      fullLabel: 'Strict NDA (Permanent · No portfolio showcase)',
      hint: 'Permanent confidentiality · project stays off portfolio and credits.',
    },
  };

  function getNdaTypeSpec(ndaType) {
    return ndaType === 'strict' ? NDA_TYPE_SPECS.strict : NDA_TYPE_SPECS.embargo;
  }

  function isSupportedNdaFile(fileName, mimeType) {
    const mime = String(mimeType || '').trim().toLowerCase();
    if (
      mime === 'application/pdf' ||
      mime === 'application/msword' ||
      mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      mime === 'text/plain' ||
      mime.startsWith('image/')
    ) {
      return true;
    }
    return /\.(pdf|docx?|txt|png|jpe?g|webp)$/i.test(String(fileName || '').trim());
  }

  function getNdaBadgeLabel(fileName) {
    const match = /\.([a-z0-9]+)$/i.exec(String(fileName || '').trim());
    const ext = match ? match[1].toUpperCase() : '';
    if (ext === 'PDF' || ext === 'DOC' || ext === 'DOCX' || ext === 'TXT') return ext;
    if (ext === 'PNG' || ext === 'JPG' || ext === 'JPEG' || ext === 'WEBP') return 'IMG';
    return 'DOC';
  }

  /* ==========================================================================
     Video Edits Gallery Pure Helpers (Multi-Platform + Original Resolution)
     ========================================================================== */
  const EDIT_VIDEO_CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'long-form', label: 'Long-Form' },
    { id: 'short-form', label: 'Short-Form' },
    { id: 'montage', label: 'Montage' },
    { id: 'motion', label: 'Motion' },
    { id: 'advertising', label: 'Advertising' },
  ];

  function normalizeEditCategory(raw) {
    const val = String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/[_\s]+/g, '-');
    if (!val) return 'long-form';
    if (val === 'all') return 'all';
    if (
      val === 'short' ||
      val === 'shorts' ||
      val === 'short-form' ||
      val === 'shortform' ||
      val === 'reel' ||
      val === 'reels' ||
      val === 'tiktok'
    ) {
      return 'short-form';
    }
    if (val === 'long' || val === 'longform' || val === 'long-form' || val === '100-days' || val === 'smp') {
      return 'long-form';
    }
    if (val === 'montage' || val === 'pvp' || val === 'bedwars' || val === 'sync') {
      return 'montage';
    }
    if (val === 'motion' || val === 'motion-graphics' || val === 'mograph' || val === 'vfx' || val === '3d') {
      return 'motion';
    }
    if (
      val === 'advertising' ||
      val === 'ad' ||
      val === 'ads' ||
      val === 'promo' ||
      val === 'commercial' ||
      val === 'trailer'
    ) {
      return 'advertising';
    }
    return 'long-form';
  }

  function getEditCategoryLabel(categoryId) {
    const norm = normalizeEditCategory(categoryId);
    const match = EDIT_VIDEO_CATEGORIES.find((c) => c.id === norm);
    return match ? match.label : 'Long-Form';
  }

  function clampVideoAspectRatio(ratio) {
    if (!Number.isFinite(ratio) || ratio <= 0) return null;
    return Math.max(0.4, Math.min(3.0, Number(ratio.toFixed(4))));
  }

  function parseAspectRatioValue(input) {
    if (typeof input === 'number') {
      return clampVideoAspectRatio(input);
    }
    if (input && typeof input === 'object') {
      const w = Number(input.width || input.w);
      const h = Number(input.height || input.h);
      if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
        return clampVideoAspectRatio(w / h);
      }
      return null;
    }
    const str = String(input || '').trim();
    if (!str) return null;
    const pairMatch = /^(\d+(?:\.\d+)?)\s*[:/xX×]\s*(\d+(?:\.\d+)?)$/.exec(str);
    if (pairMatch) {
      const w = Number(pairMatch[1]);
      const h = Number(pairMatch[2]);
      if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
        return clampVideoAspectRatio(w / h);
      }
      return null;
    }
    const numeric = Number(str);
    return Number.isFinite(numeric) && numeric > 0 ? clampVideoAspectRatio(numeric) : null;
  }

  function formatAspectRatioLabel(ratio) {
    const safe = clampVideoAspectRatio(ratio);
    if (!safe) return '16:9';
    const known = [
      { ratio: 16 / 9, label: '16:9' },
      { ratio: 9 / 16, label: '9:16' },
      { ratio: 4 / 5, label: '4:5' },
      { ratio: 1, label: '1:1' },
      { ratio: 4 / 3, label: '4:3' },
      { ratio: 3 / 4, label: '3:4' },
      { ratio: 21 / 9, label: '21:9' },
    ];
    for (const item of known) {
      if (Math.abs(safe - item.ratio) < 0.04) return item.label;
    }
    return safe >= 1 ? `${safe.toFixed(2)}:1` : `1:${(1 / safe).toFixed(2)}`;
  }

  function isSafeVideoSrc(rawUrl) {
    if (typeof rawUrl !== 'string') return false;
    const trimmed = rawUrl.trim();
    if (!trimmed) return false;
    const lower = trimmed.toLowerCase();
    if (
      lower.startsWith('javascript:') ||
      lower.startsWith('vbscript:') ||
      lower.startsWith('data:')
    ) {
      return false;
    }
    if (lower.startsWith('https://') || lower.startsWith('http://')) {
      return true;
    }
    return /^[A-Za-z0-9_./-]+$/.test(trimmed);
  }

  function parseVideoSource(entry, fallbackIndex = 0) {
    const obj =
      typeof entry === 'string'
        ? { url: entry }
        : entry && typeof entry === 'object'
          ? entry
          : {};
    const rawUrl = String(obj.url || obj.src || obj.link || '').trim();
    const safeUrl = isSafeVideoSrc(rawUrl) ? rawUrl : '';
    const customPoster = resolveCloudImageSrc(String(obj.poster || obj.thumbnail || ''));
    const explicitAspect =
      parseAspectRatioValue(obj.aspectRatio || obj.ratio || obj.resolution) ||
      parseAspectRatioValue({ width: obj.width, height: obj.height });

    let provider = 'showcase';
    let platform = String(obj.platform || '').trim();
    let videoId = '';
    let embedUrl = '';
    let defaultAspectRatio = 16 / 9;
    let inferredCategory = '';
    let posterUrl = customPoster;
    let fallbackPosterUrl = customPoster;

    if (safeUrl) {
      let parsed = null;
      try {
        parsed = new URL(safeUrl, 'https://jze.example/');
      } catch {
        parsed = null;
      }

      const host = parsed ? parsed.hostname.toLowerCase().replace(/^www\./, '') : '';
      const pathname = parsed ? parsed.pathname : safeUrl;
      const isRelativeOrDirectVideo =
        /\.(mp4|webm|mov|m4v|ogv)(?:$|\?|#)/i.test(safeUrl) ||
        String(obj.type || '').toLowerCase() === 'video';

      if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
        const shortsMatch = /^\/shorts\/([A-Za-z0-9_-]{6,15})/.exec(pathname);
        const embedMatch = /^\/embed\/([A-Za-z0-9_-]{6,15})/.exec(pathname);
        const liveMatch = /^\/live\/([A-Za-z0-9_-]{6,15})/.exec(pathname);
        const watchId = parsed ? parsed.searchParams.get('v') : '';
        if (shortsMatch) {
          provider = 'youtube-shorts';
          platform = platform || 'YouTube Shorts';
          videoId = shortsMatch[1];
          defaultAspectRatio = 9 / 16;
          inferredCategory = 'short-form';
        } else {
          provider = 'youtube';
          platform = platform || 'YouTube';
          videoId = (embedMatch && embedMatch[1]) || (liveMatch && liveMatch[1]) || watchId || '';
          defaultAspectRatio = 16 / 9;
          inferredCategory = 'long-form';
        }
        if (videoId) {
          embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&playsinline=1`;
          if (!posterUrl) {
            posterUrl = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/maxresdefault.jpg`;
            fallbackPosterUrl = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
          }
        }
      } else if (host === 'youtu.be') {
        const shortPath = /^\/([A-Za-z0-9_-]{6,15})/.exec(pathname);
        if (shortPath) {
          provider = 'youtube';
          platform = platform || 'YouTube';
          videoId = shortPath[1];
          defaultAspectRatio = 16 / 9;
          inferredCategory = 'long-form';
          embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&playsinline=1`;
          if (!posterUrl) {
            posterUrl = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/maxresdefault.jpg`;
            fallbackPosterUrl = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
          }
        }
      } else if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
        provider = 'tiktok';
        platform = platform || 'TikTok';
        defaultAspectRatio = 9 / 16;
        inferredCategory = 'short-form';
        const ttMatch = /\/video\/(\d+)/.exec(pathname);
        if (ttMatch) {
          videoId = ttMatch[1];
          embedUrl = `https://www.tiktok.com/player/v1/${encodeURIComponent(videoId)}?autoplay=1`;
        }
      } else if (host === 'instagram.com' || host.endsWith('.instagram.com')) {
        provider = 'instagram';
        const igMatch = /^\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/.exec(pathname);
        const kind = igMatch ? (igMatch[1] === 'reels' ? 'reel' : igMatch[1]) : 'reel';
        videoId = igMatch ? igMatch[2] : '';
        platform = platform || (kind === 'p' ? 'Instagram' : 'Instagram Reels');
        defaultAspectRatio = kind === 'p' ? 4 / 5 : 9 / 16;
        inferredCategory = 'short-form';
        if (videoId) {
          embedUrl = `https://www.instagram.com/${kind}/${encodeURIComponent(videoId)}/embed/`;
        }
      } else if (host === 'vimeo.com' || host === 'player.vimeo.com') {
        const vmMatch = /\/(?:video\/)?(\d+)/.exec(pathname);
        if (vmMatch) {
          provider = 'vimeo';
          platform = platform || 'Vimeo';
          videoId = vmMatch[1];
          defaultAspectRatio = 16 / 9;
          inferredCategory = 'long-form';
          embedUrl = `https://player.vimeo.com/video/${encodeURIComponent(videoId)}?autoplay=1`;
        }
      } else if (host === 'streamable.com') {
        const stMatch = /^\/(?:e\/)?([A-Za-z0-9]+)/.exec(pathname);
        if (stMatch) {
          provider = 'streamable';
          platform = platform || 'Streamable';
          videoId = stMatch[1];
          defaultAspectRatio = 16 / 9;
          inferredCategory = 'long-form';
          embedUrl = `https://streamable.com/e/${encodeURIComponent(videoId)}?autoplay=1`;
        }
      } else if (isRelativeOrDirectVideo || host === 'file.garden' || host === 'kappalol.com' || host === 'kappa.lol') {
        provider = 'video';
        platform = platform || 'Direct Video';
        defaultAspectRatio = 16 / 9;
        inferredCategory = 'long-form';
      } else {
        provider = 'external';
        platform = platform || (host || 'External Link');
        defaultAspectRatio = 16 / 9;
      }
    }

    const aspectRatio = explicitAspect || defaultAspectRatio;
    const category = normalizeEditCategory(obj.category || inferredCategory || 'long-form');
    const padded = String(fallbackIndex + 1).padStart(2, '0');
    const title = String(obj.title || '').trim() || `Selected Edit ${padded}`;
    const creator = String(obj.creator || '').trim();
    const duration = String(obj.duration || '').trim();
    const caption = String(obj.caption || obj.description || '').trim();
    const resolutionText = String(obj.resolution || '').trim() || formatAspectRatioLabel(aspectRatio);

    return {
      index: fallbackIndex,
      id: String(obj.id || `edit-${padded}`),
      url: safeUrl,
      provider,
      platform: platform || 'Showcase',
      videoId,
      embedUrl,
      posterUrl,
      fallbackPosterUrl,
      aspectRatio,
      resolutionLabel: resolutionText,
      isVertical: aspectRatio < 0.92,
      category: category === 'all' ? 'long-form' : category,
      categoryLabel: getEditCategoryLabel(category === 'all' ? 'long-form' : category),
      title,
      creator,
      duration,
      caption,
    };
  }

  function normalizeEditVideos(rawVideos, fallbackVideos = []) {
    const normalizeList = (list) =>
      Array.isArray(list)
        ? list
            .map((entry, idx) => parseVideoSource(entry, idx))
            .filter((item) => Boolean(item && (item.url || item.posterUrl)))
        : [];

    const primary = normalizeList(rawVideos);
    if (primary.length > 0) return primary;
    return normalizeList(fallbackVideos);
  }

  function filterEditVideos(items, activeCategory = 'all') {
    if (!Array.isArray(items)) return [];
    const target = normalizeEditCategory(activeCategory);
    if (target === 'all') return items.slice();
    return items.filter((item) => item && normalizeEditCategory(item.category) === target);
  }

  function computeMasonryColumnCount(viewportWidth, itemCount) {
    const safeCount = Math.max(0, Number(itemCount) || 0);
    const safeW = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 1280;
    if (safeW <= 640) return 1;
    if (safeW <= 1024) return Math.min(2, Math.max(1, safeCount));
    return Math.min(3, Math.max(1, safeCount));
  }

  function assignMasonryColumns(items, columnCount) {
    const cols = Math.max(1, Math.min(4, Math.round(Number(columnCount) || 1)));
    const heights = new Array(cols).fill(0);
    const assignments = [];
    if (!Array.isArray(items)) return assignments;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      let bestCol = 0;
      for (let c = 1; c < cols; c++) {
        if (heights[c] < heights[bestCol] - 0.0001) {
          bestCol = c;
        }
      }
      const ratio = clampVideoAspectRatio(item && item.aspectRatio) || 16 / 9;
      heights[bestCol] += 1 / ratio + 0.24;
      assignments.push({ columnIndex: bestCol, item, visibleIndex: i });
    }
    return assignments;
  }

  function computeContainedMediaBox({
    aspectRatio = 16 / 9,
    maxWidth = 1080,
    maxHeight = 680,
  } = {}) {
    const ratio = clampVideoAspectRatio(aspectRatio) || 16 / 9;
    const safeMaxW = Math.max(180, Number.isFinite(maxWidth) && maxWidth > 0 ? maxWidth : 1080);
    const safeMaxH = Math.max(180, Number.isFinite(maxHeight) && maxHeight > 0 ? maxHeight : 680);
    let width = safeMaxW;
    let height = width / ratio;
    if (height > safeMaxH) {
      height = safeMaxH;
      width = height * ratio;
    }
    return {
      width: Math.round(width),
      height: Math.round(height),
      aspectRatio: ratio,
    };
  }

  /* ==========================================================================
     Shop Storefront Pure Helpers (Dedicated GFX Pack + Templates + Reviews)
     ========================================================================== */
  const SHOP_TEMPLATE_TIERS = [
    { id: 'all', label: 'All' },
    { id: 'tier-14-plus', label: '$14+' },
    { id: 'tier-10-13', label: '$10–$13.99' },
    { id: 'tier-under-10', label: 'Under $10' },
  ];

  const FALLBACK_SHOP_GFX_PACK = {
    id: 'ultimate-jz',
    slug: 'ultimate-jz',
    title: 'Ultimate Jz',
    price: 39.99,
    currency: 'USD',
    cover: 'assets/shop/ultimate-jz.webp',
    trailerUrl: 'https://youtu.be/0fcNuWkITuk',
    trailerAspectRatio: '64 / 33',
    url: 'https://jze.gumroad.com/l/dmpcz',
    checkoutUrl: 'https://gumroad.com/checkout?product=dmpcz&quantity=1',
    fileSpec: '1 file · ZIP · 7.82 GB',
    fileSize: '7.82 GB',
    rating: 4.9,
    ratingCount: 15,
    description:
      'Ultimate Jz, is a complete graphics package for Minecraft creators who want clean – cinematic thumbnails that stand out while staying on–brand.',
  };

  const FALLBACK_SHOP_REVIEW_STATS = {
    averageRating: 4.9,
    totalReviews: 28,
    totalProductsRated: 4,
    breakdown: [
      { stars: 5, percent: 96 },
      { stars: 4, percent: 4 },
      { stars: 3, percent: 0 },
      { stars: 2, percent: 0 },
      { stars: 1, percent: 0 },
    ],
  };

  const FALLBACK_SHOP_REVIEWS = [
    {
      id: 'rev-timesquare',
      author: 'timesquare',
      stars: 5,
      product: 'Ultimate Jz',
      quote:
        "Whether you're new to thumbnails or already making them, this pack helps a ton! definitely one of the best packs I've picked up. Big W",
    },
    {
      id: 'rev-detailed-anon',
      author: 'Verified Buyer',
      stars: 5,
      product: 'Ultimate Jz',
      quote:
        "Ultimate Julio is a HQ thumbnail pack and it's looking super clean so far. lots of stuff inside and really easy to mess around with. excited to try it out more for my thumbnails!",
    },
    {
      id: 'rev-fire-anon',
      author: 'Verified Buyer',
      stars: 5,
      product: 'Ultimate Jz',
      quote: "good stuff that the other pack hasn't 💪🏻🔥🔥",
    },
    {
      id: 'rev-ninjanmy',
      author: 'Ninjanmy -',
      stars: 5,
      product: 'Ultimate Jz',
      quote: 'Awesome stuffs!',
    },
    {
      id: 'rev-uiidb',
      author: 'uiidb',
      stars: 5,
      product: 'Ultimate Jz',
      quote: '10/10 play',
    },
    {
      id: 'rev-solid-anon',
      author: 'Verified Buyer',
      stars: 5,
      product: 'Ultimate Jz',
      quote: 'solid pack i recommend it',
    },
  ];

  const FALLBACK_SHOP_TEMPLATES = [
    {
      id: 'bmc',
      title: 'Bmc',
      price: 16.99,
      fileSize: '87.9 MB',
      cover: 'assets/shop/bmc.webp',
      url: 'https://jze.gumroad.com/l/cnjzrv',
    },
    {
      id: 'baller',
      title: 'Baller',
      price: 14.99,
      fileSize: '222.4 MB',
      cover: 'assets/shop/baller.webp',
      url: 'https://jze.gumroad.com/l/umgyb',
    },
    {
      id: 'nomoon',
      title: 'NoMoon',
      price: 14.99,
      fileSize: '63.7 MB',
      cover: 'assets/shop/nomoon.webp',
      url: 'https://jze.gumroad.com/l/ncelqm',
    },
    {
      id: 'shapeshift',
      title: 'Shapeshift',
      price: 14.99,
      fileSize: '116.3 MB',
      rating: 5.0,
      ratingCount: 1,
      cover: 'assets/shop/shapeshift.webp',
      url: 'https://jze.gumroad.com/l/kkgmw',
    },
    {
      id: 'thalassopobhia',
      title: 'Thalassopobhia',
      price: 13.99,
      fileSize: '74.2 MB',
      cover: 'assets/shop/thalassopobhia.webp',
      url: 'https://jze.gumroad.com/l/ktsed',
    },
    {
      id: '1000',
      title: '1000',
      price: 12.99,
      fileSize: '80.8 MB',
      cover: 'assets/shop/1000.webp',
      url: 'https://jze.gumroad.com/l/dpvti',
    },
    {
      id: 'greatest',
      title: 'Greatest',
      price: 12.99,
      fileSize: '89.5 MB',
      cover: 'assets/shop/greatest.webp',
      url: 'https://jze.gumroad.com/l/dmdxqb',
    },
    {
      id: 'goatest',
      title: 'Goatest',
      price: 12.99,
      fileSize: '96.9 MB',
      cover: 'assets/shop/goatest.webp',
      url: 'https://jze.gumroad.com/l/fbyqs',
    },
    {
      id: 'illager-invasion',
      title: 'Illager Invasion',
      price: 11.99,
      fileSize: '34.1 MB',
      cover: 'assets/shop/illager-invasion.webp',
      url: 'https://jze.gumroad.com/l/whjqlp',
    },
    {
      id: 'empire',
      title: 'Empire',
      price: 11.99,
      fileSize: '58.8 MB',
      cover: 'assets/shop/empire.webp',
      url: 'https://jze.gumroad.com/l/avefa',
    },
    {
      id: 'from-the-cave',
      title: 'From the Cave',
      price: 10.99,
      fileSize: '41.2 MB',
      cover: 'assets/shop/from-the-cave.webp',
      url: 'https://jze.gumroad.com/l/ewqhj',
    },
    {
      id: 'gauntlet',
      title: 'Gauntlet',
      price: 10.99,
      fileSize: '62.5 MB',
      cover: 'assets/shop/gauntlet.webp',
      url: 'https://jze.gumroad.com/l/sxqiv',
    },
    {
      id: 'jz6',
      title: 'Jz6',
      price: 10.99,
      fileSize: '98.8 MB',
      cover: 'assets/shop/jz6.webp',
      url: 'https://jze.gumroad.com/l/dzrnrz',
    },
    {
      id: 'vivi',
      title: 'Vivi',
      price: 10.99,
      fileSize: '75.7 MB',
      cover: 'assets/shop/vivi.webp',
      url: 'https://jze.gumroad.com/l/pzzlnb',
    },
    {
      id: 'dune',
      title: 'Dune',
      price: 9.99,
      fileSize: '55.9 MB',
      cover: 'assets/shop/dune.webp',
      url: 'https://jze.gumroad.com/l/qquvvz',
    },
    {
      id: 'tuffest',
      title: 'Tuffest',
      price: 9.99,
      fileSize: '156.0 MB',
      cover: 'assets/shop/tuffest.webp',
      url: 'https://jze.gumroad.com/l/admekv',
    },
    {
      id: 's-tier',
      title: 'S-TIER',
      price: 8.99,
      fileSize: '175.4 MB',
      cover: 'assets/shop/s-tier.webp',
      url: 'https://jze.gumroad.com/l/ausvb',
    },
    {
      id: 'realistic-terrain',
      title: 'Realistic Terrain',
      price: 3.99,
      fileSize: '12.1 MB',
      cover: 'assets/shop/realistic-terrain.webp',
      url: 'https://jze.gumroad.com/l/kdvmwi',
    },
    {
      id: 'egypt',
      title: 'Egypt',
      price: 3.99,
      fileSize: '14.9 MB',
      cover: 'assets/shop/egypt.webp',
      url: 'https://jze.gumroad.com/l/cxplvw',
    },
    {
      id: 'samurai',
      title: 'Samurai',
      price: 2.49,
      fileSize: '19.4 MB',
      cover: 'assets/shop/samurai.webp',
      url: 'https://jze.gumroad.com/l/qsnnk',
    },
  ];

  // Quadrant RGB keyframes [topLeft, topRight, bottomLeft, bottomRight] sampled from Ultimate Jz trailer frames (0fcNuWkITuk)
  const SHOP_TRAILER_AMBIENT_KEYFRAMES = [
    [[113, 102, 148], [62, 46, 86], [132, 125, 168], [102, 95, 138]],
    [[96, 88, 62], [110, 92, 58], [138, 112, 64], [128, 102, 60]],
    [[74, 58, 54], [122, 104, 98], [52, 48, 54], [116, 110, 112]],
    [[86, 72, 64], [118, 102, 94], [124, 104, 68], [174, 154, 124]],
  ];

  function interpolateAmbientFrameColors(keyframes, progress01) {
    const frames =
      Array.isArray(keyframes) && keyframes.length > 0
        ? keyframes
        : SHOP_TRAILER_AMBIENT_KEYFRAMES;
    if (frames.length === 1) {
      return frames[0].map((rgb) => rgb.slice(0, 3));
    }
    const clamped = Math.max(0, Math.min(1, Number(progress01) || 0));
    const scaled = clamped * frames.length;
    const idxA = Math.floor(scaled) % frames.length;
    const idxB = (idxA + 1) % frames.length;
    const frac = scaled - Math.floor(scaled);
    const smoothT = frac * frac * (3 - 2 * frac);
    const frameA = frames[idxA];
    const frameB = frames[idxB];
    return [0, 1, 2, 3].map((q) => {
      const a = frameA[q] || [110, 110, 124];
      const b = frameB[q] || a;
      return [
        Math.round(a[0] + (b[0] - a[0]) * smoothT),
        Math.round(a[1] + (b[1] - a[1]) * smoothT),
        Math.round(a[2] + (b[2] - a[2]) * smoothT),
      ];
    });
  }

  function isSafeExternalStoreUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return false;
    const trimmed = rawUrl.trim();
    if (!trimmed) return false;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  function formatShopPrice(price) {
    const num = Number(price);
    if (!Number.isFinite(num) || num < 0) return '$0.00';
    return `$${num.toFixed(2)}`;
  }

  function extractYouTubeEmbedUrl(rawUrl, options = {}) {
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) return '';
    const {
      autoplay = true,
      mute = true,
      loop = true,
      controls = false,
      enablejsapi = true,
    } = options;
    try {
      const parsed = new URL(rawUrl.trim());
      const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
      let videoId = '';
      if (host === 'youtu.be') {
        const m = /^\/([A-Za-z0-9_-]{6,15})/.exec(parsed.pathname);
        if (m) videoId = m[1];
      } else if (host === 'youtube.com' || host === 'm.youtube.com') {
        videoId = parsed.searchParams.get('v') || '';
        if (!videoId) {
          const m = /^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{6,15})/.exec(parsed.pathname);
          if (m) videoId = m[1];
        }
      }
      if (!videoId) return '';
      const params = new URLSearchParams({
        autoplay: autoplay ? '1' : '0',
        mute: mute ? '1' : '0',
        controls: controls ? '1' : '0',
        rel: '0',
        playsinline: '1',
        iv_load_policy: '3',
        modestbranding: '1',
        disablekb: '1',
        fs: '0',
      });
      if (loop) {
        params.set('loop', '1');
        params.set('playlist', videoId);
      }
      if (enablejsapi) {
        params.set('enablejsapi', '1');
        if (
          typeof window !== 'undefined' &&
          window.location &&
          /^https?:$/i.test(window.location.protocol)
        ) {
          params.set('origin', window.location.origin);
        }
      }
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
    } catch {
      return '';
    }
  }

  function resolveCssAspectRatio(rawRatio, fallback = '64 / 33') {
    const candidate = String(rawRatio || '').trim();
    const pairMatch = /^(\d+(?:\.\d+)?)\s*[:/xX×]\s*(\d+(?:\.\d+)?)$/.exec(candidate);
    if (pairMatch) {
      const w = Number(pairMatch[1]);
      const h = Number(pairMatch[2]);
      if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
        return `${w} / ${h}`;
      }
    }
    const parsed = parseAspectRatioValue(rawRatio);
    if (parsed) return String(parsed);
    return fallback;
  }

  function normalizeShopGfxPack(rawPack, fallbackPack = FALLBACK_SHOP_GFX_PACK) {
    const src = rawPack && typeof rawPack === 'object' ? rawPack : fallbackPack;
    const safeCover = resolveCloudImageSrc(String(src.cover || fallbackPack.cover || ''));
    const priceNum = Number(src.price);
    const price = Number.isFinite(priceNum) && priceNum >= 0 ? priceNum : fallbackPack.price;
    const url = isSafeExternalStoreUrl(src.url) ? src.url.trim() : fallbackPack.url;
    const checkoutUrl = isSafeExternalStoreUrl(src.checkoutUrl)
      ? src.checkoutUrl.trim()
      : fallbackPack.checkoutUrl;
    const trailerUrl = isSafeExternalStoreUrl(src.trailerUrl)
      ? src.trailerUrl.trim()
      : fallbackPack.trailerUrl;
    const trailerAspectRatioCss = resolveCssAspectRatio(
      src.trailerAspectRatio,
      fallbackPack.trailerAspectRatio || '64 / 33'
    );
    const trailerAspectRatio = parseAspectRatioValue(trailerAspectRatioCss) || 64 / 33;
    const ratingNum = Number(src.rating);
    const ratingCountNum = Number(src.ratingCount);
    return {
      id: String(src.id || fallbackPack.id),
      slug: String(src.slug || fallbackPack.slug),
      title: String(src.title || fallbackPack.title).trim(),
      price,
      priceFormatted: formatShopPrice(price),
      currency: String(src.currency || 'USD').trim(),
      cover: safeCover || fallbackPack.cover,
      trailerUrl,
      trailerAspectRatio,
      trailerAspectRatioCss,
      trailerEmbedUrl: extractYouTubeEmbedUrl(trailerUrl, {
        autoplay: true,
        mute: true,
        loop: true,
        controls: false,
        enablejsapi: true,
      }),
      url,
      checkoutUrl,
      fileSpec: String(src.fileSpec || fallbackPack.fileSpec).trim(),
      fileSize: String(src.fileSize || fallbackPack.fileSize).trim(),
      rating: Number.isFinite(ratingNum) ? ratingNum : fallbackPack.rating,
      ratingCount: Number.isFinite(ratingCountNum) ? ratingCountNum : fallbackPack.ratingCount,
      description: String(src.description || fallbackPack.description).trim(),
    };
  }

  function normalizeShopTemplates(rawTemplates, fallbackTemplates = FALLBACK_SHOP_TEMPLATES) {
    const sourceList =
      Array.isArray(rawTemplates) && rawTemplates.length > 0 ? rawTemplates : fallbackTemplates;
    const seenIds = new Set();
    const cleaned = [];
    for (let i = 0; i < sourceList.length; i++) {
      const entry = sourceList[i];
      if (!entry || typeof entry !== 'object') continue;
      const title = String(entry.title || '').trim();
      const id = String(entry.id || `template-${i + 1}`).trim();
      // Never mix the dedicated GFX pack into the templates list
      if (id === 'ultimate-jz' || title.toLowerCase() === 'ultimate jz' || seenIds.has(id)) {
        continue;
      }
      const cover = resolveCloudImageSrc(String(entry.cover || ''));
      const url = isSafeExternalStoreUrl(entry.url) ? entry.url.trim() : '';
      if (!title || !cover || !url) continue;
      const priceNum = Number(entry.price);
      const price = Number.isFinite(priceNum) && priceNum >= 0 ? priceNum : 0;
      const ratingNum = Number(entry.rating);
      const ratingCountNum = Number(entry.ratingCount);
      const fileSize = String(entry.fileSize || '').trim();
      seenIds.add(id);
      cleaned.push({
        index: cleaned.length,
        id,
        title,
        price,
        priceFormatted: formatShopPrice(price),
        fileSize,
        fileSpec: fileSize ? `1 file · PSD · ${fileSize}` : '1 file · PSD',
        cover,
        url,
        rating: Number.isFinite(ratingNum) && ratingNum > 0 ? ratingNum : null,
        ratingCount: Number.isFinite(ratingCountNum) && ratingCountNum > 0 ? ratingCountNum : 0,
      });
    }
    return cleaned;
  }

  function normalizeShopReviews(rawReviews, fallbackReviews = FALLBACK_SHOP_REVIEWS) {
    const list = Array.isArray(rawReviews) && rawReviews.length > 0 ? rawReviews : fallbackReviews;
    return list
      .filter((r) => r && typeof r === 'object' && String(r.quote || '').trim())
      .map((r, idx) => ({
        id: String(r.id || `review-${idx + 1}`),
        author: String(r.author || 'Verified Buyer').trim() || 'Verified Buyer',
        stars: Math.max(1, Math.min(5, Math.round(Number(r.stars) || 5))),
        product: String(r.product || 'Ultimate Jz').trim(),
        platform: String(r.platform || 'Gumroad').trim() || 'Gumroad',
        quote: String(r.quote || '').trim(),
        createdAt: typeof r.createdAt === 'string' ? r.createdAt : '',
      }));
  }

  function filterShopTemplates(templates, tierId = 'all') {
    if (!Array.isArray(templates)) return [];
    const tier = String(tierId || 'all').trim().toLowerCase();
    if (tier === 'tier-14-plus') {
      return templates.filter((t) => Number(t.price) >= 14);
    }
    if (tier === 'tier-10-13') {
      return templates.filter((t) => Number(t.price) >= 10 && Number(t.price) < 14);
    }
    if (tier === 'tier-under-10') {
      return templates.filter((t) => Number(t.price) < 10);
    }
    return templates.slice();
  }

  function sortShopTemplates(templates, sortMode = 'featured') {
    if (!Array.isArray(templates)) return [];
    const list = templates.slice();
    if (sortMode === 'price-asc') {
      return list.sort((a, b) => a.price - b.price || a.index - b.index);
    }
    if (sortMode === 'price-desc') {
      return list.sort((a, b) => b.price - a.price || a.index - b.index);
    }
    return list.sort((a, b) => a.index - b.index);
  }

  const THEME_STORAGE_KEY = 'jze:theme';

  function normalizeThemePreference(value) {
    return value === 'dark' || value === 'light' ? value : null;
  }

  function resolveInitialTheme(savedTheme, prefersDark) {
    const normalized = normalizeThemePreference(savedTheme);
    if (normalized) return normalized;
    return prefersDark ? 'dark' : 'light';
  }

  function getNextTheme(currentTheme) {
    return normalizeThemePreference(currentTheme) === 'dark' ? 'light' : 'dark';
  }

  function createDeferredResizeObserver(callback, options = {}) {
    const ObserverCtor =
      typeof options.ResizeObserverCtor === 'function'
        ? options.ResizeObserverCtor
        : typeof ResizeObserver === 'function'
          ? ResizeObserver
          : null;
    if (!ObserverCtor || typeof callback !== 'function') return null;

    const scheduleFrame =
      typeof options.scheduleFrame === 'function'
        ? options.scheduleFrame
        : typeof requestAnimationFrame === 'function'
          ? (fn) => requestAnimationFrame(fn)
          : (fn) => setTimeout(fn, 0);
    const cancelFrame =
      typeof options.cancelFrame === 'function'
        ? options.cancelFrame
        : typeof cancelAnimationFrame === 'function'
          ? (id) => cancelAnimationFrame(id)
          : (id) => clearTimeout(id);

    let frameHandle = null;
    let latestEntries = [];
    const observer = new ObserverCtor((entries) => {
      latestEntries = Array.isArray(entries) ? entries : [];
      if (frameHandle !== null) return;
      frameHandle = scheduleFrame(() => {
        frameHandle = null;
        callback(latestEntries, observer);
      });
    });

    const originalDisconnect =
      typeof observer.disconnect === 'function' ? observer.disconnect.bind(observer) : null;
    if (originalDisconnect) {
      observer.disconnect = () => {
        if (frameHandle !== null) {
          cancelFrame(frameHandle);
          frameHandle = null;
        }
        originalDisconnect();
      };
    }

    return observer;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = {
      SHOWCASE_AUTOPLAY_INTERVAL_MS,
      EDIT_VIDEO_CATEGORIES,
      normalizeWheelDelta,
      clampTarget,
      computeCenteredScrollTarget,
      computeContactFocusState,
      computeSectionFocusState,
      stepSmoothScroll,
      computeClientsWindowState,
      getExtraCardStaggerMs,
      stepLightboxIndex,
      shouldAutoAdvanceShowcase,
      formatExhibitCounter,
      isBlockedInspectShortcut,
      interpolateCountUp,
      isSafeWorkImageSrc,
      normalizeWorkImages,
      inferImageExtension,
      isTrustedHostedImageUrl,
      parseKappalolUploadResponse,
      parseTempfileUploadResponse,
      getTurnaroundOptionsForPackage,
      getTurnaroundRushFee,
      formatBudgetLabel,
      EDIT_FORMAT_OPTIONS,
      resolveEditFormatId,
      getEditFormatOption,
      getEditTurnaroundOptions,
      getEditTurnaroundRushFee,
      getEditsBudgetStep,
      clampBudgetForEditFormat,
      formatEditBudgetLabel,
      getEditBudgetProgressPercent,
      editBudgetFromProgressRatio,
      stepEditBudget,
      NDA_TYPE_SPECS,
      getNdaTypeSpec,
      isSupportedNdaFile,
      getNdaBadgeLabel,
      validateInquiryForm,
      formatInquiryBrief,
      computeInitialWorkOffset,
      shouldInterceptPageTransition,
      resolvePageEntryTransition,
      computeNavGlideDeltas,
      normalizeEditCategory,
      getEditCategoryLabel,
      parseAspectRatioValue,
      formatAspectRatioLabel,
      parseVideoSource,
      normalizeEditVideos,
      filterEditVideos,
      computeMasonryColumnCount,
      assignMasonryColumns,
      computeContainedMediaBox,
      shouldFloatEditsFilterDock,
      computeFlipDelta,
      EDITS_CLIENT_ITEMS,
      SHOP_TEMPLATE_TIERS,
      SHOP_TRAILER_AMBIENT_KEYFRAMES,
      FALLBACK_SHOP_GFX_PACK,
      FALLBACK_SHOP_REVIEW_STATS,
      FALLBACK_SHOP_REVIEWS,
      FALLBACK_SHOP_TEMPLATES,
      interpolateAmbientFrameColors,
      isSafeExternalStoreUrl,
      formatShopPrice,
      extractYouTubeEmbedUrl,
      normalizeShopGfxPack,
      normalizeShopTemplates,
      normalizeShopReviews,
      filterShopTemplates,
      sortShopTemplates,
      THEME_STORAGE_KEY,
      normalizeThemePreference,
      resolveInitialTheme,
      getNextTheme,
      createDeferredResizeObserver,
    };
  }

  if (typeof document === 'undefined') return;

  /* ==========================================================================
     Liquid-Chrome Math & Work Ring Geometry (Static Browser Helpers)
     ========================================================================== */
  function evaluateChromeSample(nx, ny, timeSec, pointerX, pointerY, scrollDrift) {
    const u = (nx * 2 - 1) * 1.45 + pointerX * 0.14;
    const v = (ny * 2 - 1) * 0.85 + pointerY * 0.1 + scrollDrift;

    const wx =
      u +
      0.44 * Math.sin(v * 2.15 + timeSec * 0.34) +
      0.24 * Math.cos(u * 1.65 - timeSec * 0.25);
    const wy =
      v +
      0.42 * Math.cos(u * 1.95 - timeSec * 0.31) +
      0.22 * Math.sin(v * 2.35 + timeSec * 0.21);

    const flow =
      0.58 * Math.sin(wx * 2.25 + wy * 1.55 + timeSec * 0.27) +
      0.42 * Math.cos(wx * 1.35 - wy * 2.55 - timeSec * 0.19);

    const ribbon = Math.sin(wx * 2.95 - wy * 2.05 + flow * 1.75 + timeSec * 0.14);
    const secondary = Math.cos(wy * 3.1 + wx * 1.25 - flow * 1.35 - timeSec * 0.11);

    const ridge = Math.pow(Math.max(0, 1 - Math.abs(ribbon)), 2.4);
    const wave = 0.5 + 0.5 * (0.68 * ribbon + 0.32 * secondary);
    const lum = Math.min(1, Math.max(0, 0.28 + 0.48 * wave + 0.36 * ridge));

    return {
      r: Math.round(186 + 64 * lum),
      g: Math.round(192 + 59 * lum),
      b: Math.round(202 + 51 * lum),
    };
  }

  function buildStaticGrainDataUrl(size) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const img = ctx.createImageData(size, size);
    const data = img.data;
    let seed = 0x5f3759df;
    for (let i = 0; i < data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const r1 = (seed & 0xffff) / 65535;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const r2 = (seed & 0xffff) / 65535;
      const val = Math.round(128 + (r1 + r2 - 1) * 58);
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
      data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    try {
      return canvas.toDataURL('image/png');
    } catch {
      return '';
    }
  }

  function clampAspectRatio(naturalWidth, naturalHeight) {
    if (!Number.isFinite(naturalWidth) || !Number.isFinite(naturalHeight)) {
      return DEFAULT_THUMB_ASPECT_RATIO;
    }
    if (naturalWidth <= 0 || naturalHeight <= 0) {
      return DEFAULT_THUMB_ASPECT_RATIO;
    }
    return Math.max(0.5, Math.min(3.0, naturalWidth / naturalHeight));
  }

  function wrapSignedOffset(rawDelta, ringWidth) {
    if (!Number.isFinite(ringWidth) || ringWidth <= 0) return 0;
    const safeRaw = Number.isFinite(rawDelta) ? rawDelta : 0;
    const half = ringWidth * 0.5;
    const shifted = (((safeRaw + half) % ringWidth) + ringWidth) % ringWidth;
    return shifted - half;
  }

  function computeCylinderRadius(viewportWidth) {
    const safeViewport = Math.max(320, Number(viewportWidth) || 1280);
    return safeViewport <= 640
      ? Math.max(540, Math.round(safeViewport * 1.62))
      : Math.max(1380, Math.round(safeViewport * 1.2));
  }

  function computeCircularArcPose(input) {
    const safeViewport = Math.max(320, Number(input.viewportWidth) || 1280);
    const safeCard = Math.max(140, Number(input.cardWidth) || 380);
    const safeDx = Number.isFinite(input.dx) ? input.dx : 0;
    const isCompact = safeViewport <= 640;
    const radiusPx = computeCylinderRadius(safeViewport);
    const maxThetaRad = isCompact ? 0.84 : 0.88;
    const rawThetaRad = safeDx / radiusPx;
    const isVisible = Math.abs(rawThetaRad) <= maxThetaRad;

    if (input.isReducedMotion) {
      const flatLimit = safeViewport * 0.5 + safeCard * 1.35;
      const flatVisible = Math.abs(safeDx) <= flatLimit;
      return {
        dx: safeDx,
        thetaRad: 0,
        translateX: safeDx,
        translateZ: 0,
        rotateYDeg: 0,
        opacity: flatVisible ? 1 : 0,
        zIndex: 10,
        isVisible: flatVisible,
      };
    }

    const clampedTheta = Math.max(-maxThetaRad, Math.min(maxThetaRad, rawThetaRad));
    const waistDepth = isCompact ? 58 : 170;
    const translateX = radiusPx * Math.sin(clampedTheta);
    const translateZ = radiusPx * (1 - Math.cos(clampedTheta)) - waistDepth;
    const rawDeg = -(clampedTheta * 180) / Math.PI;
    const rotateYDeg = Math.abs(rawDeg) < 1e-6 ? 0 : rawDeg;

    const fadeZoneRad = 0.14;
    const fadeStartRad = maxThetaRad - fadeZoneRad;
    const absTheta = Math.abs(rawThetaRad);
    const opacity =
      absTheta <= fadeStartRad
        ? 1
        : Math.max(0, 1 - (absTheta - fadeStartRad) / fadeZoneRad);

    return {
      dx: safeDx,
      thetaRad: clampedTheta,
      translateX,
      translateZ,
      rotateYDeg,
      opacity,
      zIndex: Math.round((1 - Math.cos(clampedTheta)) * 180) + 10,
      isVisible,
    };
  }

  function computeCenterFocus(rawDx, focusRangePx) {
    const safeRange = Number.isFinite(focusRangePx) && focusRangePx > 1 ? focusRangePx : 320;
    const absDx = Math.abs(Number.isFinite(rawDx) ? rawDx : safeRange);
    if (absDx >= safeRange) return 0;
    const u = absDx / safeRange;
    const bell = 0.5 * (1 + Math.cos(Math.PI * u));
    return Math.pow(bell, 1.35);
  }

  function computeArcRingLayout(input) {
    const count = input.rawOffsets.length;
    if (count === 0) return [];

    const safeBaseW = Math.max(120, Number(input.baseCardWidth) || 320);
    const safeBaseH = Math.max(120, Number(input.baseCardHeight) || 380);
    const safeGap = Math.max(8, Number(input.gapPx) || 24);
    const focusRangePx = Math.max(safeBaseW * 1.15, (safeBaseW + safeGap) * 0.92);

    const focuses = new Array(count);
    const widths = new Array(count);
    const heights = new Array(count);
    const activeExcessIndices = [];

    for (let i = 0; i < count; i++) {
      const focus = input.isReducedMotion ? 0 : computeCenterFocus(input.rawOffsets[i], focusRangePx);
      const fullW = Math.max(safeBaseW, Number(input.fullCardWidths[i]) || safeBaseW);
      const fullH = Math.max(100, Number(input.fullCardHeights[i]) || safeBaseH);
      const width = safeBaseW + (fullW - safeBaseW) * focus;
      const height = safeBaseH + (fullH - safeBaseH) * focus;
      focuses[i] = focus;
      widths[i] = width;
      heights[i] = height;
      if (width - safeBaseW > 0.05) {
        activeExcessIndices.push(i);
      }
    }

    const results = new Array(count);
    for (let i = 0; i < count; i++) {
      const rawDx = input.rawOffsets[i];
      let shift = 0;
      for (let k = 0; k < activeExcessIndices.length; k++) {
        const j = activeExcessIndices[k];
        if (j === i) continue;
        const diff = wrapSignedOffset(rawDx - input.rawOffsets[j], input.ringWidth);
        if (diff > 0) {
          shift += 0.5 * (widths[j] - safeBaseW);
        } else if (diff < 0) {
          shift -= 0.5 * (widths[j] - safeBaseW);
        }
      }

      const displacedDx = rawDx + shift;
      const pose = computeCircularArcPose({
        dx: displacedDx,
        viewportWidth: input.viewportWidth,
        cardWidth: widths[i],
        isReducedMotion: input.isReducedMotion,
      });

      const centerLiftZ = focuses[i] * 26;
      results[i] = {
        dx: pose.dx,
        thetaRad: pose.thetaRad,
        translateX: pose.translateX,
        translateZ: pose.translateZ + centerLiftZ,
        rotateYDeg: pose.rotateYDeg,
        opacity: pose.opacity,
        isVisible: pose.isVisible,
        cardWidth: widths[i],
        cardHeight: heights[i],
        centerFocus: focuses[i],
        zIndex: pose.zIndex + Math.round(focuses[i] * 60),
      };
    }

    return results;
  }

  function computeInitialWorkOffset(stridePx) {
    const safeStride = Number.isFinite(stridePx) && stridePx > 0 ? stridePx : 0;
    return safeStride > 0 ? -0.5 * safeStride : 0;
  }

  function stepCarouselVelocity(input) {
    const curr = Number.isFinite(input.currentVelocity) ? input.currentVelocity : 0;
    const target = Number.isFinite(input.targetVelocity) ? input.targetVelocity : 0;
    const dt = Math.min(0.05, Math.max(0, Number.isFinite(input.dtSeconds) ? input.dtSeconds : 0.016));
    const damp = Number.isFinite(input.damping) && input.damping > 0 ? input.damping : 6.0;
    const alpha = 1 - Math.exp(-damp * dt);
    return curr + (target - curr) * alpha;
  }

  /* ==========================================================================
     Commission Inquiry Pure Helpers
     ========================================================================== */
  function clampBundleCount(count) {
    if (typeof count !== 'number' || !Number.isFinite(count)) {
      return BUNDLE_DEFAULT_COUNT;
    }
    return Math.min(BUNDLE_COUNT_MAX, Math.max(BUNDLE_COUNT_MIN, Math.round(count)));
  }

  function getPackageOption(packageId, bundleCount) {
    const base = INQUIRY_PACKAGES.find((p) => p.id === packageId) || INQUIRY_PACKAGES[0];
    if (base.id !== 'bundle') {
      return base;
    }
    const count = clampBundleCount(bundleCount);
    const spec = BUNDLE_SPECS[count] || BUNDLE_SPECS[BUNDLE_DEFAULT_COUNT];
    return {
      id: base.id,
      title: base.title,
      priceTag: spec.priceTag,
      subtitle: `${count} thumbnails · Priority queue · A/B concepts`,
      minBudget: spec.minBudget,
      maxBudget: spec.maxBudget,
      defaultBudget: spec.defaultBudget,
      step: spec.step,
      isMonthly: base.isMonthly,
    };
  }

  function clampBudgetForPackage(packageId, value, bundleCount) {
    const pkg = getPackageOption(packageId, bundleCount);
    const safeVal = Number.isFinite(value) ? value : pkg.defaultBudget;
    return Math.min(pkg.maxBudget, Math.max(pkg.minBudget, safeVal));
  }

  function formatBudgetLabel(packageId, budget, bundleCount, rushFee = 0) {
    const pkg = getPackageOption(packageId, bundleCount);
    const clamped = clampBudgetForPackage(packageId, budget, bundleCount);
    const atTop = clamped >= pkg.maxBudget;
    const safeRush = !pkg.isMonthly && Number.isFinite(rushFee) && rushFee > 0 ? Math.round(rushFee) : 0;
    const total = clamped + safeRush;
    const formatted = `$${total.toLocaleString('en-US')}${atTop ? '+' : ''}`;
    return pkg.isMonthly ? `${formatted} / mo` : formatted;
  }

  function getBudgetProgressPercent(packageId, budget, bundleCount) {
    const pkg = getPackageOption(packageId, bundleCount);
    const clamped = clampBudgetForPackage(packageId, budget, bundleCount);
    const span = pkg.maxBudget - pkg.minBudget;
    if (span <= 0) return 0;
    return Math.round(((clamped - pkg.minBudget) / span) * 100);
  }

  function budgetFromProgressRatio(packageId, ratio, bundleCount) {
    const pkg = getPackageOption(packageId, bundleCount);
    const safeRatio = Math.min(1, Math.max(0, Number.isFinite(ratio) ? ratio : 0));
    const raw = pkg.minBudget + (pkg.maxBudget - pkg.minBudget) * safeRatio;
    const stepped = Math.round((raw - pkg.minBudget) / pkg.step) * pkg.step + pkg.minBudget;
    return clampBudgetForPackage(packageId, stepped, bundleCount);
  }

  function getEditsBudgetStep(value) {
    if (!Number.isFinite(value) || value < 250) return 5;
    if (value < 1000) return 10;
    if (value < 2500) return 25;
    return 50;
  }

  function clampBudgetForEditFormat(editFormat, value) {
    const spec = getEditFormatOption(editFormat);
    const safeVal = Number.isFinite(value) ? value : spec.defaultBudget;
    return Math.min(spec.maxBudget, Math.max(spec.minBudget, safeVal));
  }

  function formatEditBudgetLabel(editFormat, budget, rushFee = 0) {
    const spec = getEditFormatOption(editFormat);
    const clamped = clampBudgetForEditFormat(editFormat, budget);
    const atTop = clamped >= spec.maxBudget;
    const safeRush = Number.isFinite(rushFee) && rushFee > 0 ? Math.round(rushFee) : 0;
    const total = clamped + safeRush;
    return `$${total.toLocaleString('en-US')}${atTop ? '+' : ''}`;
  }

  function getEditBudgetProgressPercent(editFormat, budget) {
    const spec = getEditFormatOption(editFormat);
    const clamped = clampBudgetForEditFormat(editFormat, budget);
    const span = spec.maxBudget - spec.minBudget;
    if (span <= 0) return 0;
    const linearRatio = (clamped - spec.minBudget) / span;
    const curvedRatio = Math.pow(linearRatio, 1 / EDITS_SLIDER_CURVE_EXPONENT);
    return Number((curvedRatio * 100).toFixed(2));
  }

  function editBudgetFromProgressRatio(editFormat, ratio) {
    const spec = getEditFormatOption(editFormat);
    const safeRatio = Math.min(1, Math.max(0, Number.isFinite(ratio) ? ratio : 0));
    const curved = Math.pow(safeRatio, EDITS_SLIDER_CURVE_EXPONENT);
    const raw = spec.minBudget + (spec.maxBudget - spec.minBudget) * curved;
    const step = getEditsBudgetStep(raw);
    const snapped = Math.round(raw / step) * step;
    return clampBudgetForEditFormat(editFormat, snapped);
  }

  function stepEditBudget(editFormat, currentBudget, direction, multiplier = 1) {
    const spec = getEditFormatOption(editFormat);
    const clamped = clampBudgetForEditFormat(editFormat, currentBudget);
    const ref = direction > 0 ? clamped : Math.max(spec.minBudget, clamped - 1);
    const step = getEditsBudgetStep(ref);
    const nextRaw = clamped + direction * step * Math.max(1, Math.round(multiplier));
    if (multiplier > 1) {
      const snapStep = getEditsBudgetStep(nextRaw);
      return clampBudgetForEditFormat(editFormat, Math.round(nextRaw / snapStep) * snapStep);
    }
    return clampBudgetForEditFormat(editFormat, nextRaw);
  }

  function resolveCadenceText(retainerCadence, customCadence) {
    if (retainerCadence === 'Custom') {
      const trimmed = (customCadence || '').trim();
      return trimmed || 'Custom schedule';
    }
    return retainerCadence;
  }

  function validateInquiryForm(fields) {
    const errors = {};
    if (!fields.channel || fields.channel.trim().length < 2) {
      errors.channel = 'Please enter your channel name or YouTube link.';
    }
    if (!fields.videoTitle || fields.videoTitle.trim().length < 2) {
      errors.videoTitle = 'Please enter your video title or working hook.';
    }
    if (!fields.description || fields.description.trim().length < 8) {
      errors.description = 'Tell Jze briefly what the video and thumbnail concept are about.';
    }
    if (fields.ndaActive && !fields.hasNdaFile) {
      errors.nda = 'Please upload your NDA document (or switch NDA off).';
    }
    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }

  function formatInquiryBrief(fields) {
    const isEditsMode = fields.inquiryMode === 'edits';
    const count = clampBundleCount(fields.bundleCount);
    const pkg = getPackageOption(fields.packageId, count);
    const rushFee = isEditsMode
      ? getEditTurnaroundRushFee(fields.editFormat, fields.turnaround)
      : getTurnaroundRushFee(fields.packageId, fields.turnaround);
    const budgetText = isEditsMode
      ? formatEditBudgetLabel(fields.editFormat, fields.budget, rushFee)
      : formatBudgetLabel(fields.packageId, fields.budget, count, rushFee);
    const unitNoun = isEditsMode ? 'edits' : 'thumbnails';
    const packageTitle =
      isEditsMode && fields.packageId === 'single'
        ? 'Single Edit'
        : isEditsMode && fields.packageId === 'bundle'
          ? 'Multi-Edit Pack'
          : pkg.title;
    const packageSummary =
      fields.packageId === 'bundle' ? `${packageTitle} (${count} ${unitNoun})` : packageTitle;
    const lines = [
      isEditsMode ? '## :splatter: Jz Video Edit Inquiry' : '## :splatter: Jz Commission Inquiry',
      '----------------------',
      `**Package:** ${packageSummary}`,
    ];
    if (isEditsMode && fields.editFormat) {
      lines.push(`**Video Format:** ${fields.editFormat}`);
    }
    if (pkg.isMonthly && fields.retainerCadence) {
      lines.push(`**Cadence:** ${resolveCadenceText(fields.retainerCadence, fields.customCadence)}`);
    }
    const method = fields.paymentMethod || PAYMENT_METHODS[0];
    const terms = fields.paymentTerms || PAYMENT_TERMS[0];
    lines.push(`**Budget:** ${rushFee > 0 ? `${budgetText} (includes +$${rushFee} rush fee)` : budgetText}`);
    lines.push(`**Payment:** ${method} · ${terms}`);
    if (!pkg.isMonthly && fields.turnaround) {
      lines.push(`**Turnaround:** ${fields.turnaround}`);
    }
    if (fields.ndaActive) {
      const ndaSpec = getNdaTypeSpec(fields.ndaType);
      lines.push(`**NDA:** Required (${ndaSpec.fullLabel})`);
    }
    lines.push(`**Channel:** ${fields.channel.trim()}`);
    lines.push(`**${isEditsMode ? 'Project / Footage' : 'Video Title'}:** ${fields.videoTitle.trim()}`);
    lines.push('**Concept:**');
    const conceptLines = fields.description
      .trim()
      .split(/\r?\n/)
      .map((line) => `> ${line}`);
    lines.push(...conceptLines);

    const mcUser = (fields.minecraftUsername || '').trim();
    const mcSkinUrl = (fields.minecraftSkinUrl || '').trim();
    const urls = (fields.attachmentUrls || []).map((u) => u.trim()).filter(Boolean);
    const ndaFileName = (fields.ndaFileName || '').trim();
    const ndaFileUrl = (fields.ndaFileUrl || '').trim();
    const hasExtras =
      Boolean(mcUser) ||
      Boolean(mcSkinUrl) ||
      urls.length > 0 ||
      fields.attachmentNames.length > 0 ||
      Boolean(fields.ndaActive && (ndaFileUrl || ndaFileName));

    if (hasExtras) {
      lines.push('');
    }
    if (fields.ndaActive && ndaFileUrl) {
      lines.push(`**NDA Document (${ndaFileName || 'Agreement'}):**`);
      lines.push(ndaFileUrl);
    } else if (fields.ndaActive && ndaFileName) {
      lines.push(`**NDA Document:** ${ndaFileName} (attach in DM)`);
    }
    if (mcSkinUrl && mcUser) {
      lines.push(`**Minecraft Skin:** ${mcUser}`);
      lines.push(mcSkinUrl);
    } else if (mcSkinUrl) {
      lines.push('**Minecraft Skin:**');
      lines.push(mcSkinUrl);
    } else if (mcUser) {
      lines.push(`**Minecraft Skin (Username):** ${mcUser}`);
    }
    if (urls.length > 0) {
      lines.push(`**Reference Images (${urls.length}):**`);
      for (const url of urls) {
        lines.push(url);
      }
    } else if (fields.attachmentNames.length > 0) {
      lines.push(
        `**Reference Images (${fields.attachmentNames.length}):** ${fields.attachmentNames.join(', ')}`
      );
    }
    return lines.join('\n');
  }

  function isValidMinecraftUsername(username) {
    return MINECRAFT_USERNAME_RE.test((username || '').trim());
  }

  function shouldShowStickyCta(input) {
    if (input.isInquiryOpen || input.isLightboxOpen) return false;
    const safeViewportH =
      Number.isFinite(input.viewportHeight) && input.viewportHeight > 0 ? input.viewportHeight : 900;
    const safeScrollY = Number.isFinite(input.scrollY) ? Math.max(0, input.scrollY) : 0;
    const revealThreshold = Math.max(220, safeViewportH * 0.45);
    if (safeScrollY < revealThreshold) return false;
    const inlineContactCtaVisible =
      Number.isFinite(input.contactCtaTop) &&
      Number.isFinite(input.contactCtaBottom) &&
      input.contactCtaTop <= safeViewportH - 16 &&
      input.contactCtaBottom >= 54;
    return !inlineContactCtaVisible;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function shouldInterceptPageTransition(opts) {
    if (!opts || !opts.href) return false;
    if (opts.metaKey || opts.ctrlKey || opts.shiftKey || opts.altKey) return false;
    if (typeof opts.button === 'number' && opts.button !== 0) return false;
    const target = String(opts.target || '').trim().toLowerCase();
    if (target === '_blank') return false;
    try {
      const base = opts.baseHref || 'https://example.com/';
      const nextUrl = new URL(String(opts.href), base);
      const currUrl = new URL(base);
      if (nextUrl.origin !== currUrl.origin) return false;
      if (nextUrl.pathname === currUrl.pathname && nextUrl.hash === currUrl.hash) return false;
      return true;
    } catch {
      return false;
    }
  }

  function resolvePageEntryTransition(opts) {
    if (!opts || opts.prefersReducedMotion) return false;
    if (opts.isEditsPage || opts.isShopPage) return true;
    return Boolean(opts.hasValidToken);
  }

  function computeNavGlideDeltas(firstLefts, lastLefts) {
    const out = {};
    if (!firstLefts || !lastLefts) return out;
    for (const key of Object.keys(firstLefts)) {
      const f = Number(firstLefts[key]);
      const l = Number(lastLefts[key]);
      out[key] = Number.isFinite(f) && Number.isFinite(l) ? f - l : 0;
    }
    return out;
  }

  function shouldFloatEditsFilterDock(input) {
    const navH = Number.isFinite(input.navHeight) && input.navHeight > 0 ? input.navHeight : 70;
    const top = Number.isFinite(input.shellTop) ? input.shellTop : navH + 100;
    if (input.currentlyFloating) {
      return top <= navH + 16;
    }
    return top <= navH + 8;
  }

  function computeFlipDelta(firstRect, lastRect) {
    const firstW = Number.isFinite(firstRect.width) && firstRect.width > 0 ? firstRect.width : 0;
    const firstH = Number.isFinite(firstRect.height) && firstRect.height > 0 ? firstRect.height : 0;
    const lastW = Number.isFinite(lastRect.width) && lastRect.width > 0 ? lastRect.width : 0;
    const lastH = Number.isFinite(lastRect.height) && lastRect.height > 0 ? lastRect.height : 0;
    if (firstW === 0 || firstH === 0 || lastW === 0 || lastH === 0) {
      return { dx: 0, dy: 0, sx: 1, sy: 1 };
    }
    const firstCx = (Number.isFinite(firstRect.left) ? firstRect.left : 0) + firstW / 2;
    const firstCy = (Number.isFinite(firstRect.top) ? firstRect.top : 0) + firstH / 2;
    const lastCx = (Number.isFinite(lastRect.left) ? lastRect.left : 0) + lastW / 2;
    const lastCy = (Number.isFinite(lastRect.top) ? lastRect.top : 0) + lastH / 2;
    return {
      dx: Number((firstCx - lastCx).toFixed(2)),
      dy: Number((firstCy - lastCy).toFixed(2)),
      sx: Number((firstW / lastW).toFixed(4)),
      sy: Number((firstH / lastH).toFixed(4)),
    };
  }

  /* ==========================================================================
     Main Static Runtime Initialization
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      document.documentElement.classList.add('has-scroll-reveal');
    }

    const siteHeader = document.getElementById('site-header');
    const homeBtn = document.getElementById('home-btn');
    const hireBtn = document.getElementById('hire-btn');
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-scroll-target]'));
    const contactSection = document.getElementById('contact');
    const siteFooter = document.querySelector('.site-footer');
    const contactDiscordBtn = document.getElementById('contact-discord-btn');
    const stickyCtaBtn = document.getElementById('sticky-discord-btn');

    let isLightboxOpen = false;
    let isInquiryOpen = false;
    let syncEditsFilterDockHook = null;
    const loopSyncHooks = [];
    const syncAllLoops = () => {
      if (window.syncChromeLoop) window.syncChromeLoop();
      for (const hook of loopSyncHooks) hook();
    };

    function getNavHeight() {
      if (siteHeader) {
        const h = siteHeader.getBoundingClientRect().height;
        if (Number.isFinite(h) && h > 0) return h;
      }
      return window.innerWidth <= 640 ? 64 : 76;
    }

    function getMaxScrollY() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    /* ----------------------------------------------------------------------
       01. Liquid Chrome Backdrop Canvas (Bottom Contact + Footer Band)
       ---------------------------------------------------------------------- */
    const chromeLayer = document.getElementById('hero-chrome-backdrop');
    const chromeCanvas = document.getElementById('hero-chrome-canvas');
    const chromeGrain = document.getElementById('hero-chrome-grain');
    const siteStage = document.querySelector('.site-stage');
    const chromeContactEl = contactSection || document.querySelector('.contact-section');

    const getOffsetTopWithin = (el, ancestor) => {
      let top = 0;
      let node = el;
      while (node && node !== ancestor) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
      return top;
    };

    let lastChromeBandHeight = 0;
    const syncChromeBandBounds = () => {
      if (!chromeLayer || !siteStage || !chromeContactEl) return;
      const contactTop = getOffsetTopWithin(chromeContactEl, siteStage);
      const stageHeight = siteStage.offsetHeight;
      const bandHeight = Math.max(280, Math.round(stageHeight - contactTop));
      if (bandHeight !== lastChromeBandHeight) {
        lastChromeBandHeight = bandHeight;
        chromeLayer.style.setProperty('--chrome-band-height', `${bandHeight}px`);
      }
    };

    if (chromeLayer && siteStage && chromeContactEl) {
      syncChromeBandBounds();
      window.addEventListener('resize', syncChromeBandBounds, { passive: true });
      window.addEventListener('load', syncChromeBandBounds, { once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncChromeBandBounds).catch(() => {});
      }
      const chromeBoundsObserver = createDeferredResizeObserver(syncChromeBandBounds);
      if (chromeBoundsObserver) {
        chromeBoundsObserver.observe(siteStage);
        chromeBoundsObserver.observe(chromeContactEl);
      }
    }

    if (chromeGrain) {
      const grainUrl = buildStaticGrainDataUrl(128);
      if (grainUrl) {
        chromeGrain.style.backgroundImage = `url("${grainUrl}")`;
      }
    }

    if (chromeCanvas && chromeCanvas.getContext) {
      const CANVAS_W = 144;
      const CANVAS_H = 104;
      const FRAME_INTERVAL_MS = 45;
      if (chromeCanvas.width !== CANVAS_W) chromeCanvas.width = CANVAS_W;
      if (chromeCanvas.height !== CANVAS_H) chromeCanvas.height = CANVAS_H;
      const ctx = chromeCanvas.getContext('2d', { alpha: false });
      if (ctx) {
        const imgData = ctx.createImageData(CANVAS_W, CANVAS_H);
        const pixels = imgData.data;
        let chromeRafId = null;
        let isPageVisible = !document.hidden;
        let isChromeInView = typeof IntersectionObserver !== 'function';
        let lastDrawMs = 0;
        let simTime = 1.4;
        try {
          const rawTransition = sessionStorage.getItem('jze:pageTransition');
          if (rawTransition) {
            const parsedTransition = JSON.parse(rawTransition);
            if (
              parsedTransition &&
              typeof parsedTransition.ts === 'number' &&
              Date.now() - parsedTransition.ts < 5000 &&
              Number.isFinite(parsedTransition.chromeTime)
            ) {
              simTime = parsedTransition.chromeTime;
            }
          }
        } catch {
          // ignore storage errors
        }
        window.__jzeGetChromeTime = () => simTime;
        let pointerTargetX = 0;
        let pointerTargetY = 0;
        let pointerX = 0;
        let pointerY = 0;
        let scrollTarget = (window.scrollY || window.pageYOffset || 0) * 0.00055;
        let scrollDrift = scrollTarget;

        const uCoords = new Float32Array(CANVAS_W);
        const vBaseCoords = new Float32Array(CANVAS_H);
        for (let x = 0; x < CANVAS_W; x++) {
          uCoords[x] = ((x / (CANVAS_W - 1)) * 2 - 1) * 1.45;
        }
        for (let y = 0; y < CANVAS_H; y++) {
          vBaseCoords[y] = ((y / (CANVAS_H - 1)) * 2 - 1) * 0.85;
        }

        const drawFrame = (tSec) => {
          const isDark = document.documentElement.dataset.theme === 'dark';
          const pOffX = pointerX * 0.14;
          const pOffY = pointerY * 0.1 + scrollDrift;
          const t34 = tSec * 0.34;
          const t25 = tSec * 0.25;
          const t31 = tSec * 0.31;
          const t21 = tSec * 0.21;
          const t27 = tSec * 0.27;
          const t19 = tSec * 0.19;
          const t14 = tSec * 0.14;
          const t11 = tSec * 0.11;

          for (let y = 0; y < CANVAS_H; y++) {
            const v = vBaseCoords[y] + pOffY;
            const sinV = 0.44 * Math.sin(v * 2.15 + t34);
            const sinV2 = 0.22 * Math.sin(v * 2.35 + t21);
            const rowOffset = y * CANVAS_W * 4;
            for (let x = 0; x < CANVAS_W; x++) {
              const u = uCoords[x] + pOffX;
              const wx = u + sinV + 0.24 * Math.cos(u * 1.65 - t25);
              const wy = v + 0.42 * Math.cos(u * 1.95 - t31) + sinV2;
              const flow =
                0.58 * Math.sin(wx * 2.25 + wy * 1.55 + t27) +
                0.42 * Math.cos(wx * 1.35 - wy * 2.55 - t19);
              const ribbon = Math.sin(wx * 2.95 - wy * 2.05 + flow * 1.75 + t14);
              const secondary = Math.cos(wy * 3.1 + wx * 1.25 - flow * 1.35 - t11);
              const absRib = ribbon < 0 ? -ribbon : ribbon;
              const t = 1 - absRib;
              const ridge = t > 0 ? t * t * Math.sqrt(t) : 0;
              const wave = 0.5 + 0.5 * (0.68 * ribbon + 0.32 * secondary);
              let lum = 0.28 + 0.48 * wave + 0.36 * ridge;
              if (lum > 1) lum = 1;
              else if (lum < 0) lum = 0;

              const idx = rowOffset + x * 4;
              if (isDark) {
                pixels[idx] = (8 + 28 * lum + 0.5) | 0;
                pixels[idx + 1] = (9 + 30 * lum + 0.5) | 0;
                pixels[idx + 2] = (13 + 36 * lum + 0.5) | 0;
              } else {
                pixels[idx] = (186 + 64 * lum + 0.5) | 0;
                pixels[idx + 1] = (192 + 59 * lum + 0.5) | 0;
                pixels[idx + 2] = (202 + 51 * lum + 0.5) | 0;
              }
              pixels[idx + 3] = 255;
            }
          }
          ctx.putImageData(imgData, 0, 0);
        };

        window.__jzeRedrawChrome = () => drawFrame(simTime);
        drawFrame(simTime);

        const canRunChrome = () =>
          !prefersReducedMotion && isPageVisible && isChromeInView && !isInquiryOpen && !isLightboxOpen;

        const tickChrome = (now) => {
          chromeRafId = null;
          if (!canRunChrome()) return;

          if (now - lastDrawMs >= FRAME_INTERVAL_MS) {
            const dt = lastDrawMs > 0 ? Math.min(0.08, (now - lastDrawMs) / 1000) : 0.045;
            lastDrawMs = now;
            simTime += dt;
            pointerX += (pointerTargetX - pointerX) * 0.08;
            pointerY += (pointerTargetY - pointerY) * 0.08;
            scrollDrift += (scrollTarget - scrollDrift) * 0.12;
            drawFrame(simTime);
          }

          chromeRafId = requestAnimationFrame(tickChrome);
        };

        window.syncChromeLoop = () => {
          if (canRunChrome()) {
            if (chromeRafId === null) {
              lastDrawMs = performance.now();
              chromeRafId = requestAnimationFrame(tickChrome);
            }
          } else if (chromeRafId !== null) {
            cancelAnimationFrame(chromeRafId);
            chromeRafId = null;
          }
        };

        if (chromeLayer && typeof IntersectionObserver === 'function') {
          const chromeVisibilityObserver = new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isChromeInView = Boolean(entry && entry.isIntersecting);
              window.syncChromeLoop();
            },
            { rootMargin: '120px 0px', threshold: 0 }
          );
          chromeVisibilityObserver.observe(chromeLayer);
        }

        document.addEventListener('visibilitychange', () => {
          isPageVisible = !document.hidden;
          syncAllLoops();
        });

        window.addEventListener(
          'pointermove',
          (e) => {
            if (window.innerWidth <= 0 || window.innerHeight <= 0) return;
            pointerTargetX = (e.clientX / window.innerWidth) * 2 - 1;
            pointerTargetY = (e.clientY / window.innerHeight) * 2 - 1;
          },
          { passive: true }
        );

        window.addEventListener(
          'scroll',
          () => {
            scrollTarget = (window.scrollY || window.pageYOffset || 0) * 0.00055;
            if (prefersReducedMotion) {
              scrollDrift = scrollTarget;
              drawFrame(simTime);
            }
          },
          { passive: true }
        );

        window.syncChromeLoop();
      }
    }

    /* ----------------------------------------------------------------------
       02. Scroll Reveals, Metrics Count-Up & Sticky CTA
       ---------------------------------------------------------------------- */
    const metricNumbers = Array.from(document.querySelectorAll('.metric-number[data-count-target]'))
      .map((el) => ({
        el,
        target: Number(el.getAttribute('data-count-target')),
      }))
      .filter((item) => Number.isFinite(item.target) && item.target > 0);

    let metricsCountStarted = false;

    if (metricNumbers.length > 0 && !prefersReducedMotion) {
      metricNumbers.forEach((item) => {
        item.el.textContent = '0';
      });
    }

    function startMetricsCountUp() {
      if (metricsCountStarted || metricNumbers.length === 0) return;
      metricsCountStarted = true;

      if (prefersReducedMotion || typeof requestAnimationFrame !== 'function') {
        metricNumbers.forEach((item) => {
          item.el.textContent = String(item.target);
        });
        return;
      }

      const startTime = performance.now();
      function tickCountUp(now) {
        const elapsed = now - startTime;
        metricNumbers.forEach((item) => {
          item.el.textContent = String(
            interpolateCountUp(item.target, elapsed, METRIC_COUNTUP_DURATION_MS)
          );
        });
        if (elapsed < METRIC_COUNTUP_DURATION_MS) {
          requestAnimationFrame(tickCountUp);
        } else {
          metricNumbers.forEach((item) => {
            item.el.textContent = String(item.target);
          });
        }
      }

      requestAnimationFrame(tickCountUp);
    }

    const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));
    let hasUnlockedScrollReveal = (window.scrollY || 0) > 8;

    function revealElement(el) {
      if (!el) return;
      if (!el.classList.contains('is-revealed')) {
        el.classList.add('is-revealed');
      }
      if (
        el.classList.contains('metrics-block') ||
        el.classList.contains('metrics-strip') ||
        el.querySelector('.metrics-strip')
      ) {
        startMetricsCountUp();
      }
    }

    function revealAllUpTo(targetEl) {
      if (!targetEl) return;
      hasUnlockedScrollReveal = true;
      const matchedReveal = targetEl.matches('[data-reveal]')
        ? targetEl
        : targetEl.closest('[data-reveal]');
      if (!matchedReveal) return;
      const limitIdx = revealElements.indexOf(matchedReveal);
      if (limitIdx === -1) {
        revealElement(matchedReveal);
        return;
      }
      for (let i = 0; i <= limitIdx; i++) {
        revealElement(revealElements[i]);
      }
    }

    function syncScrollReveals() {
      if (revealElements.length === 0) return;
      if ((window.scrollY || 0) > 8) {
        hasUnlockedScrollReveal = true;
      }
      if (!hasUnlockedScrollReveal && !prefersReducedMotion) {
        return;
      }
      const vh = window.innerHeight || 900;
      const triggerY = vh * 0.94;
      for (const el of revealElements) {
        if (el.classList.contains('is-revealed')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          revealElement(el);
        }
      }
    }

    if (
      revealElements.length > 0 &&
      typeof IntersectionObserver === 'function' &&
      !prefersReducedMotion
    ) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          if ((window.scrollY || 0) > 8) {
            hasUnlockedScrollReveal = true;
          }
          if (!hasUnlockedScrollReveal) return;
          for (const entry of entries) {
            if (
              entry.isIntersecting ||
              entry.boundingClientRect.top <= (window.innerHeight || 900) * 0.94
            ) {
              revealElement(entry.target);
              revealObserver.unobserve(entry.target);
            }
          }
        },
        {
          rootMargin: '0px 0px -6% 0px',
          threshold: 0.03,
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => revealElement(el));
      startMetricsCountUp();
    }

    syncScrollReveals();

    function syncStickyCta() {
      if (!stickyCtaBtn) return;
      const rect = contactDiscordBtn ? contactDiscordBtn.getBoundingClientRect() : null;
      const visible = shouldShowStickyCta({
        scrollY: window.scrollY || 0,
        viewportHeight: window.innerHeight || 900,
        contactCtaTop: rect ? rect.top : Infinity,
        contactCtaBottom: rect ? rect.bottom : Infinity,
        isInquiryOpen,
        isLightboxOpen,
      });
      stickyCtaBtn.classList.toggle('is-visible', visible);
      stickyCtaBtn.setAttribute('aria-hidden', visible ? 'false' : 'true');
      stickyCtaBtn.setAttribute('tabindex', visible ? '0' : '-1');
    }

    /* ----------------------------------------------------------------------
       03. Navigation Scroll Centering & Focus Blur (Unblurs on Manual Scroll)
       ---------------------------------------------------------------------- */
    const smoothScrollState = {
      currentY: window.scrollY || 0,
      targetY: window.scrollY || 0,
      damping: 5.2,
      snapThreshold: 0.2,
      rafId: null,
      lastTimestamp: 0,
      lastAppliedY: window.scrollY || 0,
    };

    let navFocusSection = null;
    let contactFocusIntent = null;
    let isContactHovered = false;
    let isContactFocusedWithin = false;
    let isProgrammaticScroll = false;

    function syncActiveNav() {
      if (navFocusSection === 'work' || navFocusSection === 'clients') {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'is-active',
            link.getAttribute('data-scroll-target') === navFocusSection
          );
        });
        return;
      }

      const scrollTop = window.scrollY || 0;
      const threshold = (window.innerHeight || 900) * 0.38;
      let activeTarget = '';
      if (scrollTop > 80) {
        for (const link of navLinks) {
          const id = link.getAttribute('data-scroll-target');
          const el = id ? document.getElementById(id) : null;
          if (el && el.getBoundingClientRect().top <= threshold) {
            activeTarget = id;
          }
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-scroll-target') === activeTarget);
      });
    }

    function syncPageFocus() {
      const vh = window.innerHeight || 900;
      const contactRect = contactSection ? contactSection.getBoundingClientRect() : null;
      const contactOffScreen = Boolean(
        contactRect && (contactRect.top > vh * 0.94 || contactRect.bottom < 0)
      );

      if (contactOffScreen && !isProgrammaticScroll && contactFocusIntent !== 'contact') {
        isContactHovered = false;
        if (isContactFocusedWithin) {
          isContactFocusedWithin = false;
          if (
            contactSection &&
            document.activeElement &&
            typeof document.activeElement.blur === 'function' &&
            contactSection.contains(document.activeElement)
          ) {
            document.activeElement.blur();
          }
        }
        if (navFocusSection === 'contact') {
          navFocusSection = null;
        }
      }

      const focused = computeSectionFocusState({
        navFocusSection,
        scrollY: window.scrollY || 0,
        maxScrollY: getMaxScrollY(),
        viewportHeight: vh,
        contactTop: contactRect ? contactRect.top : Infinity,
        explicitIntent: contactFocusIntent,
        isContactHovered,
        isContactFocusedWithin,
      });

      if (focused) {
        document.body.setAttribute('data-focused-section', focused);
      } else {
        document.body.removeAttribute('data-focused-section');
      }
      document.body.classList.toggle('is-contact-focused', focused === 'contact');
      syncActiveNav();
      syncStickyCta();
      if (syncEditsFilterDockHook) syncEditsFilterDockHook();
    }

    function clearNavFocusFromUserScroll() {
      isProgrammaticScroll = false;
      if (navFocusSection !== null) {
        navFocusSection = null;
      }
      if (contactFocusIntent === 'contact') {
        contactFocusIntent = null;
      }
      syncPageFocus();
    }

    function stopSmoothScrollLoop() {
      if (smoothScrollState.rafId !== null) {
        cancelAnimationFrame(smoothScrollState.rafId);
        smoothScrollState.rafId = null;
      }
      smoothScrollState.lastTimestamp = 0;
      isProgrammaticScroll = false;
    }

    function tickSmoothScroll(now) {
      const dtSeconds = smoothScrollState.lastTimestamp
        ? Math.min((now - smoothScrollState.lastTimestamp) / 1000, 0.05)
        : 1 / 60;
      smoothScrollState.lastTimestamp = now;

      const maxY = getMaxScrollY();
      const result = stepSmoothScroll(
        {
          currentY: smoothScrollState.currentY,
          targetY: smoothScrollState.targetY,
          minY: 0,
          maxY,
          damping: smoothScrollState.damping,
          snapThreshold: smoothScrollState.snapThreshold,
        },
        dtSeconds
      );

      smoothScrollState.currentY = result.nextY;
      smoothScrollState.targetY = result.targetY;
      smoothScrollState.lastAppliedY = result.nextY;

      window.scrollTo(0, result.nextY);
      syncScrollReveals();
      syncPageFocus();

      if (result.settled) {
        stopSmoothScrollLoop();
        return;
      }

      smoothScrollState.rafId = requestAnimationFrame(tickSmoothScroll);
    }

    function startSmoothScrollLoop() {
      if (smoothScrollState.rafId !== null) return;
      smoothScrollState.lastTimestamp = 0;
      smoothScrollState.rafId = requestAnimationFrame(tickSmoothScroll);
    }

    function smoothScrollToY(targetTop, options) {
      const programmatic = Boolean(options && options.programmatic);
      const maxY = getMaxScrollY();
      const clamped = clampTarget(targetTop, 0, maxY);
      if (prefersReducedMotion) {
        stopSmoothScrollLoop();
        smoothScrollState.currentY = clamped;
        smoothScrollState.targetY = clamped;
        smoothScrollState.lastAppliedY = clamped;
        window.scrollTo(0, clamped);
        syncScrollReveals();
        syncPageFocus();
        return;
      }
      isProgrammaticScroll = programmatic;
      if (smoothScrollState.rafId === null) {
        smoothScrollState.currentY = window.scrollY || 0;
      }
      smoothScrollState.targetY = clamped;
      startSmoothScrollLoop();
    }

    function scrollToCenteredElement(el, sectionKey) {
      if (!el) return;
      revealAllUpTo(siteFooter || contactSection || el);
      navFocusSection = sectionKey || null;
      contactFocusIntent = sectionKey === 'contact' ? 'contact' : 'browse';
      syncPageFocus();

      const rect = el.getBoundingClientRect();
      const elementTop = rect.top + (window.scrollY || 0);
      const target = computeCenteredScrollTarget({
        elementTop,
        elementHeight: rect.height,
        viewportHeight: window.innerHeight || 900,
        navHeight: getNavHeight(),
        maxScrollY: getMaxScrollY(),
      });
      smoothScrollToY(target, { programmatic: true });
    }

    if (contactSection) {
      contactSection.addEventListener('pointerenter', () => {
        if (navFocusSection && navFocusSection !== 'contact') return;
        if (contactFocusIntent === 'browse') {
          contactFocusIntent = null;
        }
        isContactHovered = true;
        syncPageFocus();
      });
      contactSection.addEventListener('pointerleave', () => {
        isContactHovered = false;
        syncPageFocus();
      });
      contactSection.addEventListener('focusin', () => {
        if (navFocusSection && navFocusSection !== 'contact') return;
        if (contactFocusIntent === 'browse') {
          contactFocusIntent = null;
        }
        isContactFocusedWithin = true;
        syncPageFocus();
      });
      contactSection.addEventListener('focusout', (e) => {
        if (!contactSection.contains(e.relatedTarget)) {
          isContactFocusedWithin = false;
          syncPageFocus();
        }
      });
    }

    if (homeBtn && !homeBtn.hasAttribute('data-page-transition')) {
      homeBtn.addEventListener('click', () => {
        closeCommissionInquiry();
        navFocusSection = null;
        contactFocusIntent = 'browse';
        syncPageFocus();
        smoothScrollToY(0, { programmatic: true });
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('data-scroll-target');
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        e.preventDefault();
        closeCommissionInquiry();
        scrollToCenteredElement(targetEl, targetId);
      });
    });

    if (hireBtn && !hireBtn.hasAttribute('data-page-transition')) {
      hireBtn.addEventListener('click', () => {
        closeCommissionInquiry();
        scrollToCenteredElement(contactSection, 'contact');
        if (contactDiscordBtn) {
          setTimeout(() => {
            contactDiscordBtn.focus({ preventScroll: true });
          }, prefersReducedMotion ? 0 : 620);
        }
      });
    }

    /* Smooth Cross-Page Navigation Transition (index <-> shop <-> edits) */
    const rootDocEl = document.documentElement;
    const isEditsPage = rootDocEl.classList.contains('page-edits');
    const isShopPage = rootDocEl.classList.contains('page-shop');
    const isSubPage = isEditsPage || isShopPage;
    const headerNavEl = document.querySelector('.header-nav');
    const workNavLink = headerNavEl ? headerNavEl.querySelector('[data-scroll-target="work"]') : null;
    const clientsNavLink = headerNavEl ? headerNavEl.querySelector('[data-scroll-target="clients"]') : null;
    const shopNavLink = document.getElementById('shop-btn');
    const thumbnailsNavLink = document.getElementById('thumbnails-btn');
    const editsNavLink = document.getElementById('edits-btn');

    let parsedEntryData = null;
    let hasValidEntryToken = false;
    try {
      const rawEntry = sessionStorage.getItem('jze:pageTransition');
      if (rawEntry) {
        parsedEntryData = JSON.parse(rawEntry);
        hasValidEntryToken = Boolean(
          parsedEntryData && typeof parsedEntryData.ts === 'number' && Date.now() - parsedEntryData.ts < 5000
        );
        sessionStorage.removeItem('jze:pageTransition');
      }
    } catch {
      parsedEntryData = null;
      hasValidEntryToken = false;
    }

    const shouldPlayEntry = resolvePageEntryTransition({
      prefersReducedMotion,
      isEditsPage,
      isShopPage,
      hasValidToken: hasValidEntryToken,
    });

    if (shouldPlayEntry) {
      if (
        !isSubPage &&
        parsedEntryData &&
        (parsedEntryData.fromEdits || parsedEntryData.fromShop) &&
        shopNavLink &&
        editsNavLink &&
        Number.isFinite(parsedEntryData.prevShopLeft) &&
        Number.isFinite(parsedEntryData.prevEditsLeft)
      ) {
        const currShopLeft = shopNavLink.getBoundingClientRect().left;
        const currEditsLeft = editsNavLink.getBoundingClientRect().left;
        const deltas = computeNavGlideDeltas(
          { shop: parsedEntryData.prevShopLeft, edits: parsedEntryData.prevEditsLeft },
          { shop: currShopLeft, edits: currEditsLeft }
        );
        if (Math.abs(deltas.shop) > 2 || Math.abs(deltas.edits) > 2) {
          shopNavLink.style.transition = 'none';
          editsNavLink.style.transition = 'none';
          shopNavLink.style.transform = `translate3d(${deltas.shop}px, 0, 0)`;
          editsNavLink.style.transform = `translate3d(${deltas.edits}px, 0, 0)`;
          if (workNavLink) workNavLink.classList.add('is-nav-link-appearing-init');
          if (clientsNavLink) clientsNavLink.classList.add('is-nav-link-appearing-init');
          void shopNavLink.offsetWidth;
        }
      }

      rootDocEl.classList.add('is-page-entering');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          rootDocEl.classList.add('is-page-entering-active');
          rootDocEl.classList.remove('is-page-entering');

          if (shopNavLink && editsNavLink && shopNavLink.style.transform) {
            shopNavLink.style.transition = '';
            editsNavLink.style.transition = '';
            shopNavLink.classList.add('is-nav-link-gliding');
            editsNavLink.classList.add('is-nav-link-gliding');
            shopNavLink.style.transform = 'translate3d(0, 0, 0)';
            editsNavLink.style.transform = 'translate3d(0, 0, 0)';
            if (workNavLink) {
              workNavLink.classList.remove('is-nav-link-appearing-init');
              workNavLink.classList.add('is-nav-link-appearing');
            }
            if (clientsNavLink) {
              clientsNavLink.classList.remove('is-nav-link-appearing-init');
              clientsNavLink.classList.add('is-nav-link-appearing');
            }
            setTimeout(() => {
              shopNavLink.classList.remove('is-nav-link-gliding');
              editsNavLink.classList.remove('is-nav-link-gliding');
              shopNavLink.style.transform = '';
              editsNavLink.style.transform = '';
              if (workNavLink) workNavLink.classList.remove('is-nav-link-appearing');
              if (clientsNavLink) clientsNavLink.classList.remove('is-nav-link-appearing');
            }, 600);
          }

          setTimeout(() => {
            rootDocEl.classList.remove('is-page-entering-active');
          }, 820);
        });
      });
    } else {
      rootDocEl.classList.remove('is-page-entering', 'is-page-entering-active');
    }

    const resetPageTransitionVisuals = () => {
      rootDocEl.classList.remove('is-page-leaving', 'is-page-entering', 'is-page-entering-active');
      ['thumbnails-ghost-btn', 'work-ghost-btn', 'clients-ghost-btn'].forEach((ghostId) => {
        const ghostEl = document.getElementById(ghostId);
        if (ghostEl && ghostEl.parentNode) {
          ghostEl.parentNode.removeChild(ghostEl);
        }
      });
      [workNavLink, clientsNavLink, shopNavLink, thumbnailsNavLink, editsNavLink].forEach((el) => {
        if (!el) return;
        el.classList.remove(
          'is-nav-link-vanishing',
          'is-nav-link-gliding',
          'is-nav-link-appearing-init',
          'is-nav-link-appearing'
        );
        el.style.position = '';
        el.style.left = '';
        el.style.top = '';
        el.style.width = '';
        el.style.height = '';
        el.style.margin = '';
        el.style.pointerEvents = '';
        el.style.transition = '';
        el.style.transform = '';
      });
    };

    window.addEventListener('pageshow', resetPageTransitionVisuals);

    let isPageNavigating = false;
    const pageTransitionLinks = Array.from(document.querySelectorAll('a[data-page-transition]'));
    pageTransitionLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        if (
          !shouldInterceptPageTransition({
            href: link.getAttribute('href'),
            target: link.getAttribute('target'),
            button: e.button,
            metaKey: e.metaKey,
            ctrlKey: e.ctrlKey,
            shiftKey: e.shiftKey,
            altKey: e.altKey,
            baseHref: window.location.href,
          })
        ) {
          return;
        }
        e.preventDefault();
        if (isPageNavigating) return;
        isPageNavigating = true;

        const transitionTarget = link.getAttribute('data-page-transition') || '';
        document.querySelectorAll('.header-nav .nav-link.is-active').forEach((activeEl) => {
          activeEl.classList.remove('is-active');
        });
        if (link.classList.contains('nav-link')) {
          link.classList.add('is-active');
        }

        const prevShopLeft = shopNavLink ? shopNavLink.getBoundingClientRect().left : null;
        const prevEditsLeft = editsNavLink ? editsNavLink.getBoundingClientRect().left : null;

        try {
          const chromeTime =
            typeof window.__jzeGetChromeTime === 'function' ? window.__jzeGetChromeTime() : 1.4;
          sessionStorage.setItem(
            'jze:pageTransition',
            JSON.stringify({
              ts: Date.now(),
              target: transitionTarget,
              chromeTime,
              fromEdits: isEditsPage,
              fromShop: isShopPage,
              prevShopLeft,
              prevEditsLeft,
            })
          );
        } catch {
          // ignore storage errors
        }

        const nextHref = link.href;
        if (prefersReducedMotion) {
          window.location.assign(nextHref);
          return;
        }

        const canFlipFromIndexToSubpage =
          !isSubPage &&
          (transitionTarget === 'edits' || transitionTarget === 'shop') &&
          headerNavEl &&
          workNavLink &&
          clientsNavLink &&
          shopNavLink &&
          editsNavLink &&
          siteHeader;

        if (canFlipFromIndexToSubpage) {
          const headerRect = siteHeader.getBoundingClientRect();
          const workRect = workNavLink.getBoundingClientRect();
          const clientsRect = clientsNavLink.getBoundingClientRect();
          const shopFirstLeft = shopNavLink.getBoundingClientRect().left;
          const editsFirstLeft = editsNavLink.getBoundingClientRect().left;

          [
            [workNavLink, workRect],
            [clientsNavLink, clientsRect],
          ].forEach(([el, rect]) => {
            el.style.position = 'fixed';
            el.style.left = `${rect.left - headerRect.left}px`;
            el.style.top = `${rect.top - headerRect.top}px`;
            el.style.width = `${rect.width}px`;
            el.style.height = `${rect.height}px`;
            el.style.margin = '0';
            el.style.pointerEvents = 'none';
          });

          const thumbsGhost = document.createElement('span');
          thumbsGhost.id = 'thumbnails-ghost-btn';
          thumbsGhost.className = 'nav-link is-nav-link-appearing-init';
          thumbsGhost.textContent = 'Thumbnails';
          thumbsGhost.setAttribute('aria-hidden', 'true');
          headerNavEl.insertBefore(thumbsGhost, editsNavLink);

          const shopLastLeft = shopNavLink.getBoundingClientRect().left;
          const editsLastLeft = editsNavLink.getBoundingClientRect().left;
          const deltas = computeNavGlideDeltas(
            { shop: shopFirstLeft, edits: editsFirstLeft },
            { shop: shopLastLeft, edits: editsLastLeft }
          );

          shopNavLink.style.transition = 'none';
          editsNavLink.style.transition = 'none';
          shopNavLink.style.transform = `translate3d(${deltas.shop}px, 0, 0)`;
          editsNavLink.style.transform = `translate3d(${deltas.edits}px, 0, 0)`;
          void shopNavLink.offsetWidth;

          requestAnimationFrame(() => {
            workNavLink.classList.add('is-nav-link-vanishing');
            clientsNavLink.classList.add('is-nav-link-vanishing');

            thumbsGhost.classList.remove('is-nav-link-appearing-init');
            thumbsGhost.classList.add('is-nav-link-appearing');

            shopNavLink.style.transition = '';
            editsNavLink.style.transition = '';
            shopNavLink.classList.add('is-nav-link-gliding');
            editsNavLink.classList.add('is-nav-link-gliding');
            shopNavLink.style.transform = 'translate3d(0, 0, 0)';
            editsNavLink.style.transform = 'translate3d(0, 0, 0)';

            rootDocEl.classList.remove('is-page-entering', 'is-page-entering-active');
            rootDocEl.classList.add('is-page-leaving');
          });

          setTimeout(() => {
            window.location.assign(nextHref);
          }, 480);
          return;
        }

        const isReturningToIndex =
          isSubPage &&
          transitionTarget !== 'shop' &&
          transitionTarget !== 'edits' &&
          headerNavEl &&
          thumbnailsNavLink &&
          shopNavLink &&
          editsNavLink &&
          siteHeader;

        if (isReturningToIndex) {
          const headerRect = siteHeader.getBoundingClientRect();
          const thumbsRect = thumbnailsNavLink.getBoundingClientRect();
          const shopFirstLeft = shopNavLink.getBoundingClientRect().left;
          const editsFirstLeft = editsNavLink.getBoundingClientRect().left;

          thumbnailsNavLink.style.position = 'fixed';
          thumbnailsNavLink.style.left = `${thumbsRect.left - headerRect.left}px`;
          thumbnailsNavLink.style.top = `${thumbsRect.top - headerRect.top}px`;
          thumbnailsNavLink.style.width = `${thumbsRect.width}px`;
          thumbnailsNavLink.style.height = `${thumbsRect.height}px`;
          thumbnailsNavLink.style.margin = '0';
          thumbnailsNavLink.style.pointerEvents = 'none';

          const workGhost = document.createElement('span');
          workGhost.id = 'work-ghost-btn';
          workGhost.className = 'nav-link is-nav-link-appearing-init';
          workGhost.textContent = 'Work';
          workGhost.setAttribute('aria-hidden', 'true');

          const clientsGhost = document.createElement('span');
          clientsGhost.id = 'clients-ghost-btn';
          clientsGhost.className = 'nav-link is-nav-link-appearing-init';
          clientsGhost.textContent = 'Clients';
          clientsGhost.setAttribute('aria-hidden', 'true');

          headerNavEl.insertBefore(workGhost, shopNavLink);
          headerNavEl.insertBefore(clientsGhost, shopNavLink);

          const shopLastLeft = shopNavLink.getBoundingClientRect().left;
          const editsLastLeft = editsNavLink.getBoundingClientRect().left;
          const deltas = computeNavGlideDeltas(
            { shop: shopFirstLeft, edits: editsFirstLeft },
            { shop: shopLastLeft, edits: editsLastLeft }
          );

          try {
            const chromeTime =
              typeof window.__jzeGetChromeTime === 'function' ? window.__jzeGetChromeTime() : 1.4;
            sessionStorage.setItem(
              'jze:pageTransition',
              JSON.stringify({
                ts: Date.now(),
                target: transitionTarget,
                chromeTime,
                fromEdits: isEditsPage,
                fromShop: isShopPage,
                prevShopLeft: shopLastLeft,
                prevEditsLeft: editsLastLeft,
              })
            );
          } catch {
            // ignore storage errors
          }

          shopNavLink.style.transition = 'none';
          editsNavLink.style.transition = 'none';
          shopNavLink.style.transform = `translate3d(${deltas.shop}px, 0, 0)`;
          editsNavLink.style.transform = `translate3d(${deltas.edits}px, 0, 0)`;
          void shopNavLink.offsetWidth;

          requestAnimationFrame(() => {
            thumbnailsNavLink.classList.add('is-nav-link-vanishing');

            workGhost.classList.remove('is-nav-link-appearing-init');
            workGhost.classList.add('is-nav-link-appearing');
            clientsGhost.classList.remove('is-nav-link-appearing-init');
            clientsGhost.classList.add('is-nav-link-appearing');

            shopNavLink.style.transition = '';
            editsNavLink.style.transition = '';
            shopNavLink.classList.add('is-nav-link-gliding');
            editsNavLink.classList.add('is-nav-link-gliding');
            shopNavLink.style.transform = 'translate3d(0, 0, 0)';
            editsNavLink.style.transform = 'translate3d(0, 0, 0)';

            rootDocEl.classList.remove('is-page-entering', 'is-page-entering-active');
            rootDocEl.classList.add('is-page-leaving');
          });

          setTimeout(() => {
            window.location.assign(nextHref);
          }, 480);
          return;
        }

        rootDocEl.classList.remove('is-page-entering', 'is-page-entering-active');
        rootDocEl.classList.add('is-page-leaving');
        setTimeout(() => {
          window.location.assign(nextHref);
        }, 320);
      });
    });

    const initialHash = window.location.hash ? window.location.hash.slice(1) : '';
    if (initialHash === 'work' || initialHash === 'clients' || initialHash === 'contact') {
      const hashEl = document.getElementById(initialHash);
      if (hashEl) {
        requestAnimationFrame(() => {
          scrollToCenteredElement(hashEl, initialHash);
        });
      }
    }

    if (!prefersReducedMotion) {
      window.addEventListener(
        'wheel',
        (e) => {
          if (e.ctrlKey) return;
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaY) < 1) return;
          if (isInquiryOpen || isLightboxOpen) return;

          const delta = normalizeWheelDelta(e.deltaY, e.deltaMode, window.innerHeight);
          if (delta === 0) return;
          e.preventDefault();

          navFocusSection = null;
          isProgrammaticScroll = false;
          if (contactFocusIntent === 'browse') {
            contactFocusIntent = null;
          } else if (contactFocusIntent === 'contact' && delta < 0) {
            contactFocusIntent = null;
          }

          if (smoothScrollState.rafId === null) {
            smoothScrollState.currentY = window.scrollY || 0;
            smoothScrollState.targetY = smoothScrollState.currentY;
          }
          smoothScrollState.targetY = clampTarget(
            smoothScrollState.targetY + delta,
            0,
            getMaxScrollY()
          );
          startSmoothScrollLoop();
          syncPageFocus();
        },
        { passive: false }
      );
    } else {
      window.addEventListener(
        'wheel',
        (e) => {
          if (isInquiryOpen || isLightboxOpen) return;
          if (Math.abs(e.deltaY) >= 1) {
            clearNavFocusFromUserScroll();
          }
        },
        { passive: true }
      );
    }

    window.addEventListener(
      'touchmove',
      () => {
        if (isInquiryOpen || isLightboxOpen) return;
        clearNavFocusFromUserScroll();
      },
      { passive: true }
    );

    window.addEventListener('keydown', (e) => {
      if (isInquiryOpen || isLightboxOpen) return;
      const target = e.target;
      const isEditable =
        target &&
        target.closest &&
        target.closest('input, textarea, select, [contenteditable="true"]');
      if (isEditable) return;

      const verticalKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
      if (!verticalKeys.includes(e.key)) return;
      if (e.key === ' ' && target && target.closest && target.closest('button, a, [role="slider"]')) {
        return;
      }
      clearNavFocusFromUserScroll();
    });

    let scrollRaf = null;
    window.addEventListener(
      'scroll',
      () => {
        const currentScrollY = window.scrollY || 0;
        if (Math.abs(currentScrollY - smoothScrollState.lastAppliedY) > 2) {
          stopSmoothScrollLoop();
          smoothScrollState.currentY = currentScrollY;
          smoothScrollState.targetY = currentScrollY;
          smoothScrollState.lastAppliedY = currentScrollY;
          navFocusSection = null;
          if (contactFocusIntent === 'contact' && getMaxScrollY() - currentScrollY > 40) {
            contactFocusIntent = null;
          }
          if (contactFocusIntent === 'browse') {
            contactFocusIntent = null;
          }
        }
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = null;
          syncScrollReveals();
          syncPageFocus();
        });
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      () => {
        const maxY = getMaxScrollY();
        smoothScrollState.currentY = clampTarget(window.scrollY || 0, 0, maxY);
        smoothScrollState.targetY = clampTarget(smoothScrollState.targetY, 0, maxY);
        syncScrollReveals();
        syncPageFocus();
      },
      { passive: true }
    );

    syncPageFocus();

    /* ----------------------------------------------------------------------
       04. Selected Work 3D Cylindrical Gallery + Lightbox
       ---------------------------------------------------------------------- */
    const workStage = document.getElementById('work-grid');
    const lightboxEl = document.getElementById('work-canvas-lightbox');
    const lightboxFrameEl = document.getElementById('work-lightbox-frame');
    const lightboxImgEl = document.getElementById('work-lightbox-img');

    const siteCfg = window.JZE_SITE_CONFIG || {};
    const workItems = normalizeWorkImages(siteCfg.workImages, FALLBACK_WORK_ITEMS);
    const aspectRatios = {};
    let activeLightboxIndex = null;
    let lastOpenedCardEl = null;

    function openLightbox(itemIndex, triggerCardEl) {
      const item = workItems[itemIndex];
      if (!item || !lightboxEl || !lightboxFrameEl || !lightboxImgEl) return;
      activeLightboxIndex = itemIndex;
      lastOpenedCardEl = triggerCardEl || null;
      isLightboxOpen = true;
      document.body.classList.add('is-work-lightbox-open');

      const ratio = aspectRatios[itemIndex] || DEFAULT_THUMB_ASPECT_RATIO;
      lightboxFrameEl.style.aspectRatio = String(ratio);
      lightboxImgEl.src = item.src;
      lightboxImgEl.alt = item.alt;
      lightboxEl.setAttribute('aria-label', item.ariaLabel);
      lightboxEl.hidden = false;
      syncStickyCta();
      syncAllLoops();
    }

    function closeLightbox() {
      if (!lightboxEl) return;
      isLightboxOpen = false;
      activeLightboxIndex = null;
      lightboxEl.hidden = true;
      if (lightboxImgEl) {
        lightboxImgEl.removeAttribute('src');
      }
      document.body.classList.remove('is-work-lightbox-open');
      syncStickyCta();
      syncAllLoops();
      if (lastOpenedCardEl && lastOpenedCardEl.isConnected) {
        const restoreEl = lastOpenedCardEl;
        setTimeout(() => restoreEl.focus({ preventScroll: true }), 40);
      }
    }

    if (lightboxEl) {
      lightboxEl.addEventListener('click', closeLightbox);
    }
    if (lightboxFrameEl) {
      lightboxFrameEl.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (activeLightboxIndex === null || workItems.length === 0) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        openLightbox((activeLightboxIndex + 1) % workItems.length, lastOpenedCardEl);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        openLightbox((activeLightboxIndex - 1 + workItems.length) % workItems.length, lastOpenedCardEl);
      }
    });

    if (workStage && workItems.length > 0) {
      const ringCopies = Math.max(1, Math.ceil(16 / workItems.length));
      const slottedCards = [];
      for (let copy = 0; copy < ringCopies; copy++) {
        for (let idx = 0; idx < workItems.length; idx++) {
          slottedCards.push({
            slotIndex: copy * workItems.length + idx,
            isClone: copy > 0 || copy * workItems.length + idx >= workItems.length,
            item: workItems[idx],
          });
        }
      }

      const cardRefs = [];
      const surfaceRefs = [];
      const shadowRefs = [];

      const fragment = document.createDocumentFragment();
      slottedCards.forEach((slot, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'work-arc-card';
        btn.draggable = false;
        if (slot.isClone) {
          btn.setAttribute('aria-hidden', 'true');
          btn.tabIndex = -1;
        } else {
          btn.setAttribute('aria-label', slot.item.ariaLabel);
          btn.tabIndex = 0;
        }

        const shadowEl = document.createElement('span');
        shadowEl.className = 'work-arc-card-shadow';
        shadowEl.setAttribute('aria-hidden', 'true');

        const surfaceEl = document.createElement('span');
        surfaceEl.className = 'work-arc-card-surface';

        const imgEl = document.createElement('img');
        imgEl.src = slot.item.src;
        imgEl.alt = slot.isClone ? '' : slot.item.alt;
        imgEl.className = 'work-arc-img';
        imgEl.decoding = 'async';
        imgEl.loading = 'eager';
        imgEl.fetchPriority = slot.item.index < 2 ? 'high' : 'low';
        imgEl.referrerPolicy = 'no-referrer';
        imgEl.draggable = false;

        imgEl.addEventListener('load', () => {
          aspectRatios[slot.item.index] = clampAspectRatio(imgEl.naturalWidth, imgEl.naturalHeight);
          if (typeof imgEl.decode === 'function') {
            imgEl.decode().catch(() => {});
          }
        });
        imgEl.addEventListener('error', () => {
          const fallback = document.createElement('span');
          fallback.className = 'work-arc-img-fallback';
          fallback.setAttribute('aria-hidden', 'true');
          surfaceEl.replaceChildren(fallback);
        });

        surfaceEl.appendChild(imgEl);
        btn.appendChild(shadowEl);
        btn.appendChild(surfaceEl);
        fragment.appendChild(btn);

        cardRefs[i] = btn;
        surfaceRefs[i] = surfaceEl;
        shadowRefs[i] = shadowEl;
      });
      workStage.replaceChildren(fragment);

      let stageWidth = workStage.clientWidth || window.innerWidth || 1280;
      let baseCardWidth = 340;
      let baseCardHeight = 391;
      let maxSlotWidth = 695;
      let cornerRadiusPx = 18;
      let gapPx = 29;
      let stridePx = baseCardWidth + gapPx;
      let ringWidth = slottedCards.length * stridePx;

      const wasVisible = new Uint8Array(slottedCards.length);
      wasVisible.fill(1);
      const rawOffsets = new Array(slottedCards.length);
      const fullWidths = new Array(slottedCards.length);
      const fullHeights = new Array(slottedCards.length);

      let offset = 0;
      let velocity = 0;
      let glideDeltaRemaining = 0;
      let isHovered = false;
      let isFocused = false;
      const initialWorkRect = workStage.getBoundingClientRect();
      let isInView =
        initialWorkRect.bottom > 0 &&
        initialWorkRect.top < (window.innerHeight || 900) * 0.92;
      let dragActive = false;
      let dragMoved = false;
      let dragStartX = 0;
      let dragStartOffset = 0;
      let lastPointerX = 0;
      let dragInertia = 0;
      let lastTimestamp = 0;

      let lastMeasuredStageWidth = -1;
      const measureWorkGeometry = (force = false) => {
        const nextStageWidth = workStage.clientWidth || window.innerWidth || 1280;
        if (!force && nextStageWidth === lastMeasuredStageWidth) {
          return false;
        }
        lastMeasuredStageWidth = nextStageWidth;
        stageWidth = nextStageWidth;
        const isMobile = stageWidth <= 640;
        cornerRadiusPx = isMobile ? 16 : 18;

        if (isMobile) {
          const fullW = Math.round(Math.min(380, Math.max(296, stageWidth * 0.91)));
          baseCardHeight = Math.round(fullW / DEFAULT_THUMB_ASPECT_RATIO);
          baseCardWidth = Math.round(Math.min(220, Math.max(174, stageWidth * 0.48)));
          gapPx = 12;
          maxSlotWidth = fullW;
        } else {
          baseCardWidth = Math.round(Math.min(460, Math.max(270, stageWidth * 0.305)));
          baseCardHeight = Math.round(baseCardWidth * 1.14);
          gapPx = Math.round(Math.min(34, Math.max(18, stageWidth * 0.022)));
          maxSlotWidth = Math.min(
            Math.round(baseCardHeight * DEFAULT_THUMB_ASPECT_RATIO),
            Math.round(stageWidth * 0.64)
          );
        }

        const stageHeightPx = Math.round(baseCardHeight * (isMobile ? 1.06 : 1.02));
        stridePx = baseCardWidth + gapPx;
        ringWidth = slottedCards.length * stridePx;

        workStage.style.setProperty('--work-card-w', `${baseCardWidth}px`);
        workStage.style.setProperty('--work-card-full-w', `${maxSlotWidth}px`);
        workStage.style.setProperty('--work-card-h', `${baseCardHeight}px`);
        workStage.style.setProperty('--work-stage-h', `${stageHeightPx}px`);
        return true;
      };

      const layoutWorkCards = () => {
        for (let i = 0; i < slottedCards.length; i++) {
          rawOffsets[i] = wrapSignedOffset(i * stridePx + offset, ringWidth);
          const ratio = aspectRatios[slottedCards[i].item.index] || DEFAULT_THUMB_ASPECT_RATIO;
          fullWidths[i] = Math.min(
            Math.max(baseCardWidth, Math.round(baseCardHeight * ratio)),
            maxSlotWidth
          );
          fullHeights[i] = baseCardHeight;
        }

        const layout = computeArcRingLayout({
          rawOffsets,
          ringWidth,
          viewportWidth: stageWidth,
          baseCardWidth,
          baseCardHeight,
          gapPx,
          fullCardWidths: fullWidths,
          fullCardHeights: fullHeights,
          isReducedMotion: prefersReducedMotion,
        });

        const halfBoxW = maxSlotWidth * 0.5;
        const halfBoxH = baseCardHeight * 0.5;

        for (let i = 0; i < slottedCards.length; i++) {
          const el = cardRefs[i];
          const pose = layout[i];
          if (!el || !pose) continue;

          if (!pose.isVisible) {
            if (wasVisible[i]) {
              wasVisible[i] = 0;
              el.style.opacity = '0';
              el.style.pointerEvents = 'none';
              el.style.transform = `translate3d(${(pose.translateX - halfBoxW).toFixed(1)}px, ${(-halfBoxH).toFixed(1)}px, ${pose.translateZ.toFixed(1)}px)`;
            }
            continue;
          }

          wasVisible[i] = 1;
          el.style.opacity = pose.opacity.toFixed(3);
          el.style.pointerEvents = pose.opacity > 0.2 ? 'auto' : 'none';
          el.style.zIndex = String(pose.zIndex);
          el.style.transform = `translate3d(${(pose.translateX - halfBoxW).toFixed(2)}px, ${(-halfBoxH).toFixed(2)}px, ${pose.translateZ.toFixed(2)}px) rotateY(${pose.rotateYDeg.toFixed(2)}deg)`;

          const cropX = Math.max(0, (maxSlotWidth - pose.cardWidth) * 0.5);
          const surfaceEl = surfaceRefs[i];
          if (surfaceEl) {
            surfaceEl.style.clipPath = `inset(0px ${cropX.toFixed(2)}px 0px ${cropX.toFixed(2)}px round ${cornerRadiusPx}px)`;
          }

          const shadowEl = shadowRefs[i];
          if (shadowEl) {
            const sx = Math.max(0.2, pose.cardWidth / maxSlotWidth);
            shadowEl.style.transform = `scale3d(${sx.toFixed(4)}, 1, 1)`;
          }
        }
      };

      let workRafId = null;

      const tickWorkCarousel = (now) => {
        workRafId = null;
        const dt = lastTimestamp ? Math.min((now - lastTimestamp) / 1000, 0.05) : 1 / 60;
        lastTimestamp = now;

        const isPaused =
          prefersReducedMotion ||
          dragActive ||
          isHovered ||
          isFocused ||
          !isInView ||
          isLightboxOpen ||
          document.visibilityState === 'hidden' ||
          isInquiryOpen;

        let offsetMoved = false;
        if (!dragActive) {
          if (Math.abs(glideDeltaRemaining) > 0.35) {
            const step = glideDeltaRemaining * (1 - Math.exp(-8.5 * dt));
            offset += step;
            glideDeltaRemaining -= step;
            offsetMoved = true;
          } else {
            glideDeltaRemaining = 0;
            if (Math.abs(dragInertia) > 4) {
              offset += dragInertia * dt;
              dragInertia *= Math.exp(-5.0 * dt);
              offsetMoved = true;
            } else {
              dragInertia = 0;
              const targetVel = isPaused ? 0 : WORK_CAROUSEL_SPEED_PX;
              velocity = stepCarouselVelocity({
                currentVelocity: velocity,
                targetVelocity: targetVel,
                dtSeconds: dt,
                damping: 5.5,
              });
              if (Math.abs(velocity) > 0.05) {
                offset += velocity * dt;
                offsetMoved = true;
              } else {
                velocity = 0;
              }
            }
          }
          if (offsetMoved) {
            layoutWorkCards();
          }
        }

        const shouldKeepRunning =
          !prefersReducedMotion &&
          document.visibilityState !== 'hidden' &&
          (offsetMoved ||
            !isPaused ||
            dragActive ||
            Math.abs(glideDeltaRemaining) > 0.35 ||
            Math.abs(dragInertia) > 4);

        if (shouldKeepRunning) {
          workRafId = requestAnimationFrame(tickWorkCarousel);
        } else {
          lastTimestamp = 0;
        }
      };

      const ensureWorkRaf = () => {
        if (prefersReducedMotion || workRafId !== null) return;
        const canRun =
          document.visibilityState !== 'hidden' &&
          ((isInView && !isHovered && !isFocused && !isLightboxOpen && !isInquiryOpen) ||
            dragActive ||
            Math.abs(glideDeltaRemaining) > 0.35 ||
            Math.abs(dragInertia) > 4);
        if (canRun) {
          lastTimestamp = performance.now();
          workRafId = requestAnimationFrame(tickWorkCarousel);
        }
      };

      loopSyncHooks.push(ensureWorkRaf);
      measureWorkGeometry();
      offset = computeInitialWorkOffset(stridePx);
      layoutWorkCards();
      ensureWorkRaf();

      cardRefs.forEach((el, idx) => {
        el.addEventListener('click', () => {
          if (dragMoved) return;
          openLightbox(slottedCards[idx].item.index, el);
        });
      });

      workStage.addEventListener('pointerenter', () => {
        isHovered = true;
      });
      workStage.addEventListener('pointerleave', () => {
        isHovered = false;
        ensureWorkRaf();
      });
      workStage.addEventListener('focusin', () => {
        isFocused = true;
      });
      workStage.addEventListener('focusout', (e) => {
        if (!workStage.contains(e.relatedTarget)) {
          isFocused = false;
          ensureWorkRaf();
        }
      });

      workStage.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragActive = true;
        dragMoved = false;
        dragInertia = 0;
        glideDeltaRemaining = 0;
        dragStartX = e.clientX;
        lastPointerX = e.clientX;
        dragStartOffset = offset;
        workStage.classList.add('is-dragging');
      });

      window.addEventListener('pointermove', (e) => {
        if (!dragActive) return;
        const totalDx = e.clientX - dragStartX;
        const frameDx = e.clientX - lastPointerX;
        lastPointerX = e.clientX;
        if (Math.abs(totalDx) > 5) {
          dragMoved = true;
        }
        if (dragMoved) {
          offset = dragStartOffset + totalDx;
          dragInertia = Math.max(-880, Math.min(880, frameDx * 26));
          layoutWorkCards();
        }
      });

      const finishWorkDrag = () => {
        if (!dragActive) return;
        dragActive = false;
        workStage.classList.remove('is-dragging');
        if (dragMoved) {
          setTimeout(() => {
            dragMoved = false;
          }, 60);
        }
        ensureWorkRaf();
      };

      window.addEventListener('pointerup', finishWorkDrag);
      window.addEventListener('pointercancel', finishWorkDrag);

      workStage.addEventListener(
        'wheel',
        (e) => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault();
          glideDeltaRemaining = 0;
          dragInertia = 0;
          offset -= e.deltaX;
          layoutWorkCards();
        },
        { passive: false }
      );

      workStage.addEventListener('keydown', (e) => {
        if (isLightboxOpen) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          glideDeltaRemaining += stridePx;
          ensureWorkRaf();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          glideDeltaRemaining -= stridePx;
          ensureWorkRaf();
        }
      });

      window.addEventListener(
        'resize',
        () => {
          measureWorkGeometry();
          layoutWorkCards();
        },
        { passive: true }
      );

      const workResizeObserver = createDeferredResizeObserver(() => {
        if (measureWorkGeometry()) {
          layoutWorkCards();
        }
      });
      if (workResizeObserver) {
        workResizeObserver.observe(workStage);
      }

      if (typeof IntersectionObserver === 'function') {
        new IntersectionObserver(
          (entries) => {
            if (entries[0]) {
              isInView = entries[0].isIntersecting;
              if (isInView) ensureWorkRaf();
            }
          },
          { threshold: 0.05 }
        ).observe(workStage);
      }
    }

    /* ----------------------------------------------------------------------
       05. Clients Seamless Infinite Marquee Slideshow
       ---------------------------------------------------------------------- */
    const clientsRail = document.getElementById('clients-rail');
    const clientsTrack = document.getElementById('clients-track');

    if (clientsRail && clientsTrack) {
      const trackFrag = document.createDocumentFragment();
      for (let copyIndex = 0; copyIndex < 2; copyIndex++) {
        const isClone = copyIndex === 1;
        for (const client of CLIENT_PROFILE_ITEMS) {
          const card = document.createElement('a');
          card.href = client.url;
          card.target = '_blank';
          card.rel = 'noopener noreferrer';
          card.className = `client-deck-card client-deck-card--${client.theme} client-deck-card--${client.portraitStyle}`;
          card.draggable = false;
          card.dataset.clientId = client.id;
          card.dataset.clientName = client.name;
          if (isClone) {
            card.setAttribute('aria-hidden', 'true');
            card.tabIndex = -1;
          } else {
            card.setAttribute('aria-label', `Visit ${client.name} on YouTube — ${client.subscribers}`);
          }

          const visual = document.createElement('div');
          visual.className = 'client-deck-visual';
          visual.setAttribute('aria-hidden', 'true');

          const avatarWrap = document.createElement('div');
          avatarWrap.className = 'client-deck-avatar-wrap';

          const avatar = document.createElement('img');
          avatar.src = client.avatarSrc;
          avatar.alt = isClone ? '' : client.name;
          avatar.className = 'client-deck-avatar';
          avatar.loading = 'eager';
          avatar.decoding = 'async';
          avatar.referrerPolicy = 'no-referrer';
          avatar.draggable = false;

          avatarWrap.appendChild(avatar);
          visual.appendChild(avatarWrap);

          const body = document.createElement('div');
          body.className = 'client-deck-body';

          const identity = document.createElement('div');
          identity.className = 'client-deck-identity';

          const nameSpan = document.createElement('span');
          nameSpan.className = 'client-deck-name';
          nameSpan.textContent = client.name;

          const handleSpan = document.createElement('span');
          handleSpan.className = 'client-deck-handle';
          handleSpan.textContent = client.handle;

          const subsSpan = document.createElement('span');
          subsSpan.className = 'client-deck-subs';
          subsSpan.textContent = client.subscribers;

          identity.appendChild(nameSpan);
          identity.appendChild(handleSpan);
          identity.appendChild(subsSpan);
          body.appendChild(identity);

          card.appendChild(visual);
          card.appendChild(body);
          trackFrag.appendChild(card);
        }
      }
      clientsTrack.replaceChildren(trackFrag);

      let marqueeOffset = 0;
      let loopWidth = 0;
      let currentSpeed = prefersReducedMotion ? 0 : CLIENTS_MARQUEE_SPEED_PX_PER_SEC;
      let isHoveringRail = false;
      let isFocusInsideRail = false;
      let dragActive = false;
      let dragMoved = false;
      let dragStartX = 0;
      let dragStartOffset = 0;
      let lastFrameTime = 0;

      let marqueeRafId = null;
      let isClientsInView = true;

      const wrapMarqueeOffset = (value) => {
        if (!Number.isFinite(loopWidth) || loopWidth <= 0) return 0;
        const wrapped = value % loopWidth;
        return wrapped < 0 ? wrapped + loopWidth : wrapped;
      };

      const measureLoopWidth = () => {
        const cards = clientsTrack.children;
        const halfCount = Math.floor(cards.length / 2);
        if (halfCount > 0 && cards[0] && cards[halfCount]) {
          const measured = cards[halfCount].offsetLeft - cards[0].offsetLeft;
          if (Number.isFinite(measured) && measured > 0) {
            loopWidth = measured;
            marqueeOffset = wrapMarqueeOffset(marqueeOffset);
          }
        }
      };

      const applyTrackTransform = () => {
        clientsTrack.style.transform = `translate3d(${-marqueeOffset.toFixed(3)}px, 0, 0)`;
      };

      const isMarqueePaused = () =>
        prefersReducedMotion ||
        dragActive ||
        isHoveringRail ||
        isFocusInsideRail ||
        !isClientsInView ||
        document.visibilityState === 'hidden' ||
        isInquiryOpen ||
        isLightboxOpen;

      const tickMarquee = (now) => {
        marqueeRafId = null;
        const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
        lastFrameTime = now;

        if (loopWidth <= 0) measureLoopWidth();

        const shouldPause = isMarqueePaused();
        const targetSpeed = shouldPause ? 0 : CLIENTS_MARQUEE_SPEED_PX_PER_SEC;
        currentSpeed += (targetSpeed - currentSpeed) * (1 - Math.exp(-6.5 * dt));

        if (!dragActive && Math.abs(currentSpeed) > 0.05 && loopWidth > 0) {
          marqueeOffset = wrapMarqueeOffset(marqueeOffset + currentSpeed * dt);
          applyTrackTransform();
        } else if (shouldPause) {
          currentSpeed = 0;
        }

        if (!shouldPause || Math.abs(currentSpeed) > 0.05) {
          marqueeRafId = requestAnimationFrame(tickMarquee);
        } else {
          lastFrameTime = 0;
        }
      };

      const ensureMarqueeRaf = () => {
        if (prefersReducedMotion || marqueeRafId !== null) return;
        if (!isMarqueePaused()) {
          lastFrameTime = performance.now();
          marqueeRafId = requestAnimationFrame(tickMarquee);
        }
      };

      loopSyncHooks.push(ensureMarqueeRaf);
      measureLoopWidth();
      applyTrackTransform();
      ensureMarqueeRaf();

      if (typeof IntersectionObserver === 'function') {
        new IntersectionObserver(
          (entries) => {
            if (entries[0]) {
              isClientsInView = entries[0].isIntersecting;
              if (isClientsInView) ensureMarqueeRaf();
            }
          },
          { threshold: 0.02 }
        ).observe(clientsRail);
      }

      clientsRail.addEventListener('pointerenter', () => {
        isHoveringRail = true;
      });
      clientsRail.addEventListener('pointerleave', () => {
        isHoveringRail = false;
        ensureMarqueeRaf();
      });
      clientsRail.addEventListener('focusin', () => {
        isFocusInsideRail = true;
      });
      clientsRail.addEventListener('focusout', (e) => {
        if (!clientsRail.contains(e.relatedTarget)) {
          isFocusInsideRail = false;
          ensureMarqueeRaf();
        }
      });

      clientsRail.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        measureLoopWidth();
        dragActive = true;
        dragMoved = false;
        dragStartX = e.clientX;
        dragStartOffset = marqueeOffset;
        clientsRail.classList.add('is-dragging');
      });

      window.addEventListener('pointermove', (e) => {
        if (!dragActive) return;
        const dx = e.clientX - dragStartX;
        if (Math.abs(dx) > 6) dragMoved = true;
        if (dragMoved && loopWidth > 0) {
          marqueeOffset = wrapMarqueeOffset(dragStartOffset - dx);
          applyTrackTransform();
        }
      });

      const endRailDrag = () => {
        if (!dragActive) return;
        dragActive = false;
        clientsRail.classList.remove('is-dragging');
        if (dragMoved) {
          setTimeout(() => {
            dragMoved = false;
          }, 40);
        }
        ensureMarqueeRaf();
      };

      window.addEventListener('pointerup', endRailDrag);
      window.addEventListener('pointercancel', endRailDrag);

      clientsRail.addEventListener(
        'click',
        (e) => {
          if (dragMoved) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );

      clientsRail.addEventListener(
        'wheel',
        (e) => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          if (loopWidth <= 0) measureLoopWidth();
          if (loopWidth <= 0) return;
          e.preventDefault();
          marqueeOffset = wrapMarqueeOffset(marqueeOffset + e.deltaX);
          applyTrackTransform();
        },
        { passive: false }
      );

      clientsRail.addEventListener('keydown', (e) => {
        if (loopWidth <= 0) measureLoopWidth();
        if (loopWidth <= 0) return;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          marqueeOffset = wrapMarqueeOffset(marqueeOffset - 280);
          applyTrackTransform();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          marqueeOffset = wrapMarqueeOffset(marqueeOffset + 280);
          applyTrackTransform();
        }
      });

      window.addEventListener(
        'resize',
        () => {
          measureLoopWidth();
          applyTrackTransform();
        },
        { passive: true }
      );

      const clientsResizeObserver = createDeferredResizeObserver(() => {
        measureLoopWidth();
        applyTrackTransform();
      });
      if (clientsResizeObserver) {
        clientsResizeObserver.observe(clientsTrack);
      }
    }

    /* ----------------------------------------------------------------------
       05A. Edits Clients Horizontal Architectural Marquee (H0nri, Beeps, Timeski)
       ---------------------------------------------------------------------- */
    const editsClientsTrack = document.getElementById('edits-clients-track');

    if (editsClientsTrack && EDITS_CLIENT_ITEMS.length > 0) {
      const trackFrag = document.createDocumentFragment();
      const REPEATS_PER_HALF = 4;

      for (let halfIndex = 0; halfIndex < 2; halfIndex++) {
        const groupEl = document.createElement('div');
        groupEl.className = 'edits-clients-group';
        if (halfIndex === 1) {
          groupEl.setAttribute('aria-hidden', 'true');
        }

        for (let repeatIdx = 0; repeatIdx < REPEATS_PER_HALF; repeatIdx++) {
          const isPrimaryGroup = halfIndex === 0 && repeatIdx === 0;

          for (const client of EDITS_CLIENT_ITEMS) {
            const card = document.createElement('a');
            card.href = client.url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.className = 'edits-client-card';
            card.draggable = false;
            card.dataset.clientId = client.id;
            card.dataset.clientName = client.name;
            card.dataset.clientHandle = client.handle;

            if (!isPrimaryGroup) {
              card.setAttribute('aria-hidden', 'true');
              card.tabIndex = -1;
            } else {
              card.setAttribute(
                'aria-label',
                `Visit ${client.name} on YouTube — ${client.subscribers}`
              );
            }

            const avatarFrame = document.createElement('div');
            avatarFrame.className = 'edits-client-avatar-frame';
            avatarFrame.setAttribute('aria-hidden', 'true');

            const avatarImg = document.createElement('img');
            avatarImg.src = client.avatarSrc;
            avatarImg.alt = isPrimaryGroup ? client.name : '';
            avatarImg.className = 'edits-client-avatar';
            avatarImg.width = 58;
            avatarImg.height = 58;
            avatarImg.loading = 'lazy';
            avatarImg.decoding = 'async';
            avatarImg.referrerPolicy = 'no-referrer';
            avatarImg.draggable = false;
            avatarFrame.appendChild(avatarImg);

            const copy = document.createElement('div');
            copy.className = 'edits-client-copy';

            const nameEl = document.createElement('span');
            nameEl.className = 'edits-client-name';
            nameEl.textContent = client.name;

            const metaEl = document.createElement('span');
            metaEl.className = 'edits-client-meta';
            metaEl.textContent = `${client.handle} · ${client.subscribers}`;

            copy.appendChild(nameEl);
            copy.appendChild(metaEl);

            const arrowEl = document.createElement('span');
            arrowEl.className = 'edits-client-arrow';
            arrowEl.setAttribute('aria-hidden', 'true');
            arrowEl.textContent = '↗';

            card.appendChild(avatarFrame);
            card.appendChild(copy);
            card.appendChild(arrowEl);
            groupEl.appendChild(card);
          }
        }

        trackFrag.appendChild(groupEl);
      }

      editsClientsTrack.replaceChildren(trackFrag);
    }

    /* ----------------------------------------------------------------------
       05A-2. Live YouTube Subscriber Sync (Backend API + GitHub Pages Snapshot)
       ---------------------------------------------------------------------- */
    (function initLiveClientSubscriberSync() {
      if (!clientsTrack && !editsClientsTrack) return;

      const CACHE_KEY = 'jze:clientSubsCache:v1';
      const CACHE_TTL_MS = 15 * 60 * 1000;

      const applyStatsMap = (clientsMap) => {
        if (!clientsMap || typeof clientsMap !== 'object') return;

        if (clientsTrack) {
          const cards = clientsTrack.querySelectorAll('.client-deck-card[data-client-id]');
          cards.forEach((card) => {
            const id = card.dataset.clientId;
            const entry = id && clientsMap[id];
            const subs = entry && typeof entry.subscribers === 'string' ? entry.subscribers : '';
            if (!subs) return;
            const subsEl = card.querySelector('.client-deck-subs');
            if (subsEl && subsEl.textContent !== subs) {
              subsEl.textContent = subs;
            }
            if (card.getAttribute('aria-hidden') !== 'true' && card.dataset.clientName) {
              card.setAttribute(
                'aria-label',
                `Visit ${card.dataset.clientName} on YouTube — ${subs}`
              );
            }
          });
        }

        if (editsClientsTrack) {
          const cards = editsClientsTrack.querySelectorAll('.edits-client-card[data-client-id]');
          cards.forEach((card) => {
            const id = card.dataset.clientId;
            const entry = id && clientsMap[id];
            const subs = entry && typeof entry.subscribers === 'string' ? entry.subscribers : '';
            if (!subs) return;
            const metaEl = card.querySelector('.edits-client-meta');
            const handle = card.dataset.clientHandle || '';
            const nextText = handle ? `${handle} · ${subs}` : subs;
            if (metaEl && metaEl.textContent !== nextText) {
              metaEl.textContent = nextText;
            }
            if (card.getAttribute('aria-hidden') !== 'true' && card.dataset.clientName) {
              card.setAttribute(
                'aria-label',
                `Visit ${card.dataset.clientName} on YouTube — ${subs}`
              );
            }
          });
        }
      };

      const readCachedStats = () => {
        try {
          const raw = localStorage.getItem(CACHE_KEY);
          if (!raw) return null;
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed.ts !== 'number' || !parsed.clients) return null;
          if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
          return parsed.clients;
        } catch {
          return null;
        }
      };

      const writeCachedStats = (clientsMap) => {
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), clients: clientsMap }));
        } catch {
          // Ignore storage quota or privacy-mode restrictions
        }
      };

      const cached = readCachedStats();
      if (cached) {
        applyStatsMap(cached);
      }

      const fetchJsonSafe = async (url, cacheMode = 'default') => {
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timerId = controller ? setTimeout(() => controller.abort(), 9000) : null;
        try {
          const res = await fetch(url, {
            cache: cacheMode,
            signal: controller ? controller.signal : undefined,
          });
          if (!res.ok) return null;
          const data = await res.json();
          if (data && data.clients && typeof data.clients === 'object') {
            return data.clients;
          }
          return null;
        } catch {
          return null;
        } finally {
          if (timerId !== null) clearTimeout(timerId);
        }
      };

      (async () => {
        const proto = (window.location && window.location.protocol) || '';
        if (proto === 'file:') return;

        const apiBase = (siteCfg.apiBaseUrl || '').trim().replace(/\/+$/, '');
        const host = (window.location && window.location.hostname) || '';
        const hasBackend =
          Boolean(apiBase) ||
          (!/\.github\.io$/i.test(host) &&
            (host === 'localhost' || host === '127.0.0.1' || /\.run\.app$/i.test(host)));

        if (hasBackend) {
          const liveClients = await fetchJsonSafe(`${apiBase}/api/youtube-subs`);
          if (liveClients && Object.keys(liveClients).length > 0) {
            applyStatsMap(liveClients);
            writeCachedStats(liveClients);
            return;
          }
        }

        const snapshotClients = await fetchJsonSafe('./client-subs.json', 'no-cache');
        if (snapshotClients && Object.keys(snapshotClients).length > 0) {
          applyStatsMap(snapshotClients);
          writeCachedStats(snapshotClients);
        }
      })();
    })();

    /* ----------------------------------------------------------------------
       05B. Video Edits Adaptive Masonry Gallery & Multi-Platform Lightbox
       ---------------------------------------------------------------------- */
    const editsWorkSection = document.getElementById('edits-work');
    const editsCategoryBar = document.getElementById('edits-category-bar');
    const editsFilterIndicator = document.getElementById('edits-filter-indicator');
    const editsFilterBtns = Array.from(
      document.querySelectorAll('.edits-filter-btn[data-edit-category]')
    );
    const editsMasonryGrid = document.getElementById('edits-masonry-grid');
    const editsEmptyState = document.getElementById('edits-empty-state');
    const editsResetFilterBtn = document.getElementById('edits-reset-filter-btn');

    const videoLightboxEl = document.getElementById('video-lightbox');
    const videoLightboxShell = document.getElementById('video-lightbox-shell');
    const videoLightboxFrame = document.getElementById('video-lightbox-frame');
    const videoLightboxTitleEl = document.getElementById('video-lightbox-title');
    const videoLightboxMetaEl = document.getElementById('video-lightbox-meta');
    const videoLightboxCaptionEl = document.getElementById('video-lightbox-caption');
    const videoLightboxCounterEl = document.getElementById('video-lightbox-counter');
    const videoLightboxPrevBtn = document.getElementById('video-lightbox-prev');
    const videoLightboxNextBtn = document.getElementById('video-lightbox-next');
    const videoLightboxCloseBtn = document.getElementById('video-lightbox-close');
    const videoLightboxExtLink = document.getElementById('video-lightbox-ext-link');
    const videoLightboxBookBtn = document.getElementById('video-lightbox-book-btn');

    let setActiveEditFormat = null;

    if (editsWorkSection && editsMasonryGrid) {
      const editsSiteCfg = window.JZE_SITE_CONFIG || {};
      const editVideos = normalizeEditVideos(editsSiteCfg.editVideos, FALLBACK_EDIT_VIDEOS);
      let activeEditCategory = 'all';
      let currentFilteredEdits = editVideos.slice();
      let activeVideoLightboxIndex = null;
      let lastVideoTriggerEl = null;
      let showcasePreviewRaf = null;
      let showcasePreviewPlaying = true;
      let lastMasonryCols = 0;
      let closeVideoTimer = null;
      let closeVideoTransitionHandler = null;

      const editsFilterShell = editsCategoryBar ? editsCategoryBar.parentElement : null;
      let isFilterBarFloating = false;
      let filterFlipAnim = null;

      function syncFilterIndicator(instant = false) {
        if (!editsFilterIndicator) return;
        const selectedBtn = editsFilterBtns.find(
          (btn) => btn.getAttribute('data-edit-category') === activeEditCategory
        );
        if (!selectedBtn || !selectedBtn.offsetWidth || !selectedBtn.offsetHeight) {
          editsFilterIndicator.hidden = true;
          return;
        }
        if (instant) {
          editsFilterIndicator.style.transition = 'none';
        }
        editsFilterIndicator.hidden = false;
        editsFilterIndicator.style.width = `${selectedBtn.offsetWidth}px`;
        editsFilterIndicator.style.height = `${selectedBtn.offsetHeight}px`;
        editsFilterIndicator.style.transform = `translate3d(${selectedBtn.offsetLeft}px, ${selectedBtn.offsetTop}px, 0)`;
        if (instant) {
          void editsFilterIndicator.offsetWidth;
          editsFilterIndicator.style.transition = '';
        }
      }

      function setEditsFilterFloating(nextFloating) {
        if (!editsCategoryBar || !editsFilterShell || nextFloating === isFilterBarFloating) return;

        // Capture visual bounding box while any in-flight WAAPI morph is still active
        // so reversing scroll mid-animation picks up smoothly from the exact current pixel.
        const firstRect = editsCategoryBar.getBoundingClientRect();
        if (filterFlipAnim) {
          filterFlipAnim.cancel();
          filterFlipAnim = null;
        }
        editsCategoryBar.style.transition = '';
        editsCategoryBar.style.transform = '';

        const activeInside =
          document.activeElement && editsCategoryBar.contains(document.activeElement)
            ? document.activeElement
            : null;
        const dockHost = (siteHeader && siteHeader.parentElement) || document.querySelector('.site-stage') || document.body;

        const mountForState = (floating) => {
          if (floating) {
            const shellRect = editsFilterShell.getBoundingClientRect();
            editsFilterShell.style.width = `${shellRect.width}px`;
            editsFilterShell.style.height = `${shellRect.height}px`;
            if (siteHeader && siteHeader.parentElement === dockHost) {
              siteHeader.insertAdjacentElement('afterend', editsCategoryBar);
            } else {
              dockHost.appendChild(editsCategoryBar);
            }
          } else {
            editsFilterShell.appendChild(editsCategoryBar);
            editsFilterShell.style.width = '';
            editsFilterShell.style.height = '';
          }
          editsCategoryBar.classList.toggle('is-floating-island', floating);
          if (activeInside && typeof activeInside.focus === 'function') {
            activeInside.focus({ preventScroll: true });
          }
        };

        isFilterBarFloating = nextFloating;
        mountForState(nextFloating);
        syncFilterIndicator(true);

        if (prefersReducedMotion || typeof editsCategoryBar.animate !== 'function') {
          return;
        }

        const lastRect = editsCategoryBar.getBoundingClientRect();
        const delta = computeFlipDelta(firstRect, lastRect);

        if (
          Math.abs(delta.dx) > 0.5 ||
          Math.abs(delta.dy) > 0.5 ||
          Math.abs(delta.sx - 1) > 0.01 ||
          Math.abs(delta.sy - 1) > 0.01
        ) {
          const anim = editsCategoryBar.animate(
            [
              {
                transform: `translate3d(${delta.dx}px, ${delta.dy}px, 0) scale(${delta.sx}, ${delta.sy})`,
              },
              {
                transform: 'translate3d(0px, 0px, 0) scale(1, 1)',
              },
            ],
            {
              duration: 520,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'none',
            }
          );
          filterFlipAnim = anim;
          anim.onfinish = () => {
            if (filterFlipAnim === anim) filterFlipAnim = null;
          };
          anim.oncancel = () => {
            if (filterFlipAnim === anim) filterFlipAnim = null;
          };
        }
      }

      function syncEditsFilterDock() {
        if (!editsCategoryBar || !editsFilterShell) return;
        const shellRect = editsFilterShell.getBoundingClientRect();
        const nextFloating = shouldFloatEditsFilterDock({
          shellTop: shellRect.top,
          navHeight: getNavHeight(),
          currentlyFloating: isFilterBarFloating,
        });
        setEditsFilterFloating(nextFloating);
      }

      syncEditsFilterDockHook = syncEditsFilterDock;

      function applyResolvedVideoAspect(item, nextRatio, metaLabelEl, cardStageEl, resText) {
        const clamped = clampVideoAspectRatio(nextRatio);
        if (!clamped) return;
        const changed = Math.abs(clamped - item.aspectRatio) > 0.025;
        item.aspectRatio = clamped;
        item.isVertical = clamped < 0.92;
        item.resolutionLabel = resText || formatAspectRatioLabel(clamped);
        if (cardStageEl) {
          cardStageEl.style.aspectRatio = String(clamped);
        }
        if (metaLabelEl) {
          metaLabelEl.textContent = item.creator || '';
          metaLabelEl.hidden = !item.creator;
        }
        if (changed) {
          balanceMasonryColumns(true);
          if (activeVideoLightboxIndex !== null) {
            const openItem = currentFilteredEdits[activeVideoLightboxIndex];
            if (openItem && openItem.id === item.id) {
              resizeVideoLightboxFrame(item);
            }
          }
        }
      }

      function tryHydrateOEmbedMetadata(item, onUpdate) {
        if (!item || !item.url) return;
        let oembedEndpoint = '';
        if (item.provider === 'youtube' || item.provider === 'youtube-shorts') {
          oembedEndpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(item.url)}&format=json`;
        } else if (item.provider === 'tiktok') {
          oembedEndpoint = `https://www.tiktok.com/oembed?url=${encodeURIComponent(item.url)}`;
        } else if (item.provider === 'vimeo') {
          oembedEndpoint = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(item.url)}`;
        }
        if (!oembedEndpoint || typeof fetch !== 'function') return;

        fetch(oembedEndpoint)
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (!data || typeof data !== 'object') return;
            if (typeof data.title === 'string' && data.title.trim() && item.title.startsWith('Selected Edit ')) {
              item.title = data.title.trim();
            }
            if (typeof data.author_name === 'string' && data.author_name.trim() && !item.creator) {
              item.creator = data.author_name.trim();
            }
            if (!item.posterUrl && typeof data.thumbnail_url === 'string' && isSafeWorkImageSrc(data.thumbnail_url)) {
              item.posterUrl = data.thumbnail_url;
            }
            const tw = Number(data.thumbnail_width || data.width);
            const th = Number(data.thumbnail_height || data.height);
            if (Number.isFinite(tw) && Number.isFinite(th) && tw > 0 && th > 0) {
              const inferred = tw / th;
              if (item.provider === 'tiktok' || item.provider === 'vimeo') {
                item.aspectRatio = clampVideoAspectRatio(inferred) || item.aspectRatio;
                item.resolutionLabel = formatAspectRatioLabel(item.aspectRatio);
              }
            }
            onUpdate();
          })
          .catch(() => {
            // Optional metadata enrichment fails silently when offline or blocked
          });
      }

      function createCardElement(item, visibleIndex) {
        const article = document.createElement('article');
        article.className = 'edit-video-card';
        article.style.setProperty('--edit-stagger', `${Math.min(visibleIndex, 7) * 38}ms`);

        const triggerBtn = document.createElement('button');
        triggerBtn.type = 'button';
        triggerBtn.className = 'edit-video-trigger';
        triggerBtn.setAttribute('aria-label', `Play ${item.title} (${item.categoryLabel}, ${item.platform})`);

        const stageEl = document.createElement('div');
        stageEl.className = `edit-video-stage${item.isVertical ? ' is-vertical' : ''}`;
        stageEl.style.aspectRatio = String(item.aspectRatio);

        const infoEl = document.createElement('div');
        infoEl.className = 'edit-video-info';

        const titleEl = document.createElement('h2');
        titleEl.className = 'edit-video-title';
        titleEl.textContent = item.title;
        titleEl.title = item.title;

        const metaEl = document.createElement('p');
        metaEl.className = 'edit-video-meta';
        metaEl.textContent = item.creator || '';
        metaEl.hidden = !item.creator;

        const renderPosterImg = (srcUrl, fallbackUrl) => {
          const imgEl = document.createElement('img');
          imgEl.src = srcUrl;
          imgEl.alt = `${item.title} preview`;
          imgEl.className = 'edit-video-media';
          imgEl.decoding = 'async';
          imgEl.loading = visibleIndex < 4 ? 'eager' : 'lazy';
          imgEl.referrerPolicy = 'no-referrer';
          imgEl.draggable = false;

          let triedFallback = false;
          imgEl.addEventListener('error', () => {
            if (!triedFallback && fallbackUrl && fallbackUrl !== srcUrl) {
              triedFallback = true;
              imgEl.src = fallbackUrl;
              return;
            }
            imgEl.remove();
            stageEl.classList.add('has-fallback-surface');
          });
          imgEl.addEventListener('load', () => {
            if (
              (item.provider === 'external' || item.provider === 'vimeo' || item.provider === 'streamable') &&
              imgEl.naturalWidth > 0 &&
              imgEl.naturalHeight > 0
            ) {
              applyResolvedVideoAspect(
                item,
                imgEl.naturalWidth / imgEl.naturalHeight,
                metaEl,
                stageEl,
                `${imgEl.naturalWidth}×${imgEl.naturalHeight}`
              );
            }
          });
          stageEl.appendChild(imgEl);
        };

        if (item.provider === 'video' && item.url) {
          const videoEl = document.createElement('video');
          videoEl.className = 'edit-video-media';
          videoEl.src = item.url;
          if (item.posterUrl) videoEl.poster = item.posterUrl;
          videoEl.muted = true;
          videoEl.playsInline = true;
          videoEl.loop = true;
          videoEl.preload = 'metadata';

          videoEl.addEventListener('loadedmetadata', () => {
            if (videoEl.videoWidth > 0 && videoEl.videoHeight > 0) {
              applyResolvedVideoAspect(
                item,
                videoEl.videoWidth / videoEl.videoHeight,
                metaEl,
                stageEl,
                `${videoEl.videoWidth}×${videoEl.videoHeight}`
              );
            }
          });
          videoEl.addEventListener('error', () => {
            videoEl.remove();
            if (item.posterUrl) {
              renderPosterImg(item.posterUrl, item.fallbackPosterUrl);
            } else {
              stageEl.classList.add('has-fallback-surface');
            }
          });
          triggerBtn.addEventListener('pointerenter', () => {
            if (!prefersReducedMotion) {
              videoEl.play().catch(() => {});
            }
          });
          triggerBtn.addEventListener('pointerleave', () => {
            videoEl.pause();
          });
          stageEl.appendChild(videoEl);
        } else if (item.posterUrl) {
          renderPosterImg(item.posterUrl, item.fallbackPosterUrl);
        } else {
          stageEl.classList.add('has-fallback-surface');
        }

        const fallbackBackdrop = document.createElement('div');
        fallbackBackdrop.className = 'edit-video-fallback';
        fallbackBackdrop.setAttribute('aria-hidden', 'true');
        const fallbackLabel = document.createElement('span');
        fallbackLabel.className = 'edit-video-fallback-platform';
        fallbackLabel.textContent = item.platform;
        fallbackBackdrop.appendChild(fallbackLabel);
        stageEl.appendChild(fallbackBackdrop);

        const scrimEl = document.createElement('div');
        scrimEl.className = 'edit-video-scrim';
        scrimEl.setAttribute('aria-hidden', 'true');

        const playBtnIcon = document.createElement('span');
        playBtnIcon.className = 'edit-video-play';
        playBtnIcon.setAttribute('aria-hidden', 'true');
        playBtnIcon.innerHTML =
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="9.2,7.15 17.6,12 9.2,16.85" fill="currentColor" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round"/></svg>';
        stageEl.appendChild(scrimEl);
        stageEl.appendChild(playBtnIcon);

        if (item.duration) {
          const durationEl = document.createElement('span');
          durationEl.className = 'edit-video-duration';
          durationEl.textContent = item.duration;
          stageEl.appendChild(durationEl);
        }

        infoEl.appendChild(titleEl);
        infoEl.appendChild(metaEl);

        triggerBtn.appendChild(stageEl);
        triggerBtn.appendChild(infoEl);
        triggerBtn.addEventListener('click', () => {
          openVideoLightbox(visibleIndex, triggerBtn);
        });

        article.appendChild(triggerBtn);

        if (
          (!item.posterUrl || item.title.startsWith('Selected Edit ') || !item.creator) &&
          (item.provider === 'tiktok' || item.provider === 'vimeo' || item.provider === 'youtube' || item.provider === 'youtube-shorts')
        ) {
          tryHydrateOEmbedMetadata(item, () => {
            titleEl.textContent = item.title;
            titleEl.title = item.title;
            metaEl.textContent = item.creator || '';
            metaEl.hidden = !item.creator;
            stageEl.style.aspectRatio = String(item.aspectRatio);
            if (item.posterUrl && !stageEl.querySelector('.edit-video-media')) {
              renderPosterImg(item.posterUrl, item.fallbackPosterUrl);
              stageEl.classList.remove('has-fallback-surface');
            }
            balanceMasonryColumns(true);
          });
        }

        return article;
      }

      let renderedCardNodes = [];

      function balanceMasonryColumns(forceRebuild = false) {
        if (!editsMasonryGrid) return;
        const count = currentFilteredEdits.length;
        if (count === 0) {
          editsMasonryGrid.replaceChildren();
          if (editsEmptyState) editsEmptyState.hidden = false;
          return;
        }
        if (editsEmptyState) editsEmptyState.hidden = true;

        const colCount = computeMasonryColumnCount(
          editsMasonryGrid.clientWidth || window.innerWidth || 1280,
          count
        );
        if (!forceRebuild && colCount === lastMasonryCols && editsMasonryGrid.children.length === colCount) {
          return;
        }
        lastMasonryCols = colCount;

        const colElements = [];
        for (let c = 0; c < colCount; c++) {
          const col = document.createElement('div');
          col.className = 'edits-masonry-col';
          colElements.push(col);
        }

        const assignments = assignMasonryColumns(currentFilteredEdits, colCount);
        assignments.forEach((entry) => {
          const node = renderedCardNodes[entry.visibleIndex];
          if (node && colElements[entry.columnIndex]) {
            colElements[entry.columnIndex].appendChild(node);
          }
        });

        editsMasonryGrid.style.setProperty('--edits-cols', String(colCount));
        editsMasonryGrid.replaceChildren(...colElements);
      }

      function renderEditsGallery(nextCategory) {
        activeEditCategory = normalizeEditCategory(nextCategory || 'all');
        currentFilteredEdits = filterEditVideos(editVideos, activeEditCategory);
        renderedCardNodes = currentFilteredEdits.map((item, idx) => createCardElement(item, idx));

        editsFilterBtns.forEach((btn) => {
          const selected = btn.getAttribute('data-edit-category') === activeEditCategory;
          btn.classList.toggle('is-selected', selected);
          btn.setAttribute('aria-selected', selected ? 'true' : 'false');
        });

        balanceMasonryColumns(true);
        requestAnimationFrame(() => {
          syncFilterIndicator();
          syncEditsFilterDock();
        });
      }

      function stopShowcasePreviewLoop() {
        if (showcasePreviewRaf !== null) {
          cancelAnimationFrame(showcasePreviewRaf);
          showcasePreviewRaf = null;
        }
      }

      function resizeVideoLightboxFrame(item) {
        if (!videoLightboxFrame || !item) return;
        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 900;
        const maxW = Math.max(260, Math.min(1180, vw - (vw <= 640 ? 32 : 88)));
        const maxH = Math.max(240, vh - (vw <= 640 ? 140 : 164));
        const box = computeContainedMediaBox({
          aspectRatio: item.aspectRatio,
          maxWidth: maxW,
          maxHeight: maxH,
        });
        videoLightboxFrame.style.width = `${box.width}px`;
        videoLightboxFrame.style.height = `${box.height}px`;
      }

      function mountShowcaseCanvasPlayer(item) {
        stopShowcasePreviewLoop();
        const wrap = document.createElement('div');
        wrap.className = 'video-showcase-player';

        const canvas = document.createElement('canvas');
        canvas.className = 'video-showcase-canvas';
        wrap.appendChild(canvas);

        const bar = document.createElement('div');
        bar.className = 'video-showcase-controls';

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'video-showcase-toggle';
        toggleBtn.setAttribute('aria-label', 'Pause preview');
        toggleBtn.textContent = 'Pause';

        const progressWrap = document.createElement('div');
        progressWrap.className = 'video-showcase-track';
        const progressFill = document.createElement('div');
        progressFill.className = 'video-showcase-fill';
        progressWrap.appendChild(progressFill);

        const timeLabel = document.createElement('span');
        timeLabel.className = 'video-showcase-time';
        timeLabel.textContent = `0:00 / ${item.duration || '0:30'}`;

        bar.appendChild(toggleBtn);
        bar.appendChild(progressWrap);
        bar.appendChild(timeLabel);
        wrap.appendChild(bar);
        videoLightboxFrame.replaceChildren(wrap);

        const posterImg = new Image();
        posterImg.decoding = 'async';
        if (item.posterUrl) posterImg.src = item.posterUrl;

        showcasePreviewPlaying = true;
        let simProgress = 0;
        let lastFrameTs = 0;

        toggleBtn.addEventListener('click', () => {
          showcasePreviewPlaying = !showcasePreviewPlaying;
          toggleBtn.textContent = showcasePreviewPlaying ? 'Pause' : 'Play';
          toggleBtn.setAttribute('aria-label', showcasePreviewPlaying ? 'Pause preview' : 'Play preview');
        });

        const drawFrame = (now) => {
          if (activeVideoLightboxIndex === null) return;
          const dt = lastFrameTs ? Math.min((now - lastFrameTs) / 1000, 0.05) : 1 / 60;
          lastFrameTs = now;
          if (showcasePreviewPlaying && !prefersReducedMotion) {
            simProgress = (simProgress + dt / 12) % 1;
          }

          const cw = Math.max(320, videoLightboxFrame.clientWidth || 720);
          const ch = Math.max(240, videoLightboxFrame.clientHeight || 405);
          if (canvas.width !== cw || canvas.height !== ch) {
            canvas.width = cw;
            canvas.height = ch;
          }

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.fillStyle = '#0c0d10';
            ctx.fillRect(0, 0, cw, ch);

            if (posterImg.complete && posterImg.naturalWidth > 0) {
              const iw = posterImg.naturalWidth;
              const ih = posterImg.naturalHeight;
              const baseScale = Math.max(cw / iw, ch / ih);
              const zoom = 1.03 + 0.07 * Math.sin(simProgress * Math.PI * 2);
              const panX = Math.sin(simProgress * Math.PI * 2) * 14;
              const panY = Math.cos(simProgress * Math.PI * 2) * 8;
              const drawW = iw * baseScale * zoom;
              const drawH = ih * baseScale * zoom;
              ctx.save();
              ctx.drawImage(
                posterImg,
                (cw - drawW) * 0.5 + panX,
                (ch - drawH) * 0.5 + panY,
                drawW,
                drawH
              );
              ctx.restore();
            }

            const grad = ctx.createLinearGradient(0, ch * 0.52, 0, ch);
            grad.addColorStop(0, 'rgba(8, 9, 12, 0)');
            grad.addColorStop(1, 'rgba(8, 9, 12, 0.72)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, cw, ch);
          }

          progressFill.style.width = `${(simProgress * 100).toFixed(2)}%`;
          const secs = Math.floor(simProgress * 30);
          timeLabel.textContent = `0:${String(secs).padStart(2, '0')} / ${item.duration || '0:30'}`;
          showcasePreviewRaf = requestAnimationFrame(drawFrame);
        };

        showcasePreviewRaf = requestAnimationFrame(drawFrame);
      }

      function renderVideoLightboxItem(visibleIdx) {
        if (!videoLightboxFrame || currentFilteredEdits.length === 0) return;
        const wrappedIdx = stepLightboxIndex(visibleIdx, 0, currentFilteredEdits.length);
        activeVideoLightboxIndex = wrappedIdx;
        const item = currentFilteredEdits[wrappedIdx];
        stopShowcasePreviewLoop();

        if (videoLightboxCounterEl) {
          videoLightboxCounterEl.textContent = formatExhibitCounter(
            wrappedIdx,
            currentFilteredEdits.length
          );
        }
        if (videoLightboxTitleEl) videoLightboxTitleEl.textContent = item.title;
        if (videoLightboxMetaEl) {
          videoLightboxMetaEl.textContent = [
            item.creator,
            item.categoryLabel,
            item.platform,
            item.resolutionLabel,
            item.duration,
          ]
            .filter(Boolean)
            .join(' · ');
        }
        if (videoLightboxCaptionEl) {
          videoLightboxCaptionEl.textContent =
            item.caption || `${item.categoryLabel} Minecraft edit formatted for ${item.platform}.`;
        }
        if (videoLightboxExtLink) {
          if (item.url) {
            videoLightboxExtLink.href = item.url;
            videoLightboxExtLink.hidden = false;
          } else {
            videoLightboxExtLink.hidden = true;
          }
        }

        resizeVideoLightboxFrame(item);

        if (item.provider === 'video' && item.url) {
          const videoEl = document.createElement('video');
          videoEl.className = 'video-lightbox-player';
          videoEl.src = item.url;
          if (item.posterUrl) videoEl.poster = item.posterUrl;
          videoEl.controls = true;
          videoEl.autoplay = true;
          videoEl.playsInline = true;
          videoEl.addEventListener('loadedmetadata', () => {
            if (videoEl.videoWidth > 0 && videoEl.videoHeight > 0) {
              item.aspectRatio = clampVideoAspectRatio(videoEl.videoWidth / videoEl.videoHeight) || item.aspectRatio;
              item.resolutionLabel = `${videoEl.videoWidth}×${videoEl.videoHeight}`;
              resizeVideoLightboxFrame(item);
              if (videoLightboxMetaEl) {
                videoLightboxMetaEl.textContent = [
                  item.creator,
                  item.categoryLabel,
                  item.platform,
                  item.resolutionLabel,
                  item.duration,
                ]
                  .filter(Boolean)
                  .join(' · ');
              }
            }
          });
          videoLightboxFrame.replaceChildren(videoEl);
        } else if (item.embedUrl) {
          const iframeEl = document.createElement('iframe');
          iframeEl.className = 'video-lightbox-iframe';
          iframeEl.src = item.embedUrl;
          iframeEl.title = `${item.title} — ${item.platform}`;
          iframeEl.allow =
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
          iframeEl.allowFullscreen = true;
          iframeEl.referrerPolicy = 'strict-origin-when-cross-origin';
          videoLightboxFrame.replaceChildren(iframeEl);
        } else {
          mountShowcaseCanvasPlayer(item);
        }
      }

      let closeVideoRaf = null;

      function cancelPendingVideoClose() {
        if (closeVideoRaf !== null) {
          cancelAnimationFrame(closeVideoRaf);
          closeVideoRaf = null;
        }
        if (closeVideoTimer !== null) {
          clearTimeout(closeVideoTimer);
          closeVideoTimer = null;
        }
        if (closeVideoTransitionHandler && videoLightboxEl) {
          videoLightboxEl.removeEventListener('transitionend', closeVideoTransitionHandler);
          closeVideoTransitionHandler = null;
        }
      }

      function openVideoLightbox(visibleIdx, triggerEl) {
        if (!videoLightboxEl || currentFilteredEdits.length === 0) return;
        cancelPendingVideoClose();
        lastVideoTriggerEl = triggerEl || null;
        isLightboxOpen = true;
        document.body.classList.add('is-work-lightbox-open');
        videoLightboxEl.hidden = false;
        renderVideoLightboxItem(visibleIdx);
        syncStickyCta();
        syncAllLoops();
        if (prefersReducedMotion) {
          videoLightboxEl.classList.add('is-visible');
          videoLightboxEl.focus({ preventScroll: true });
        } else {
          void videoLightboxEl.offsetWidth;
          requestAnimationFrame(() => {
            if (isLightboxOpen && videoLightboxEl) {
              videoLightboxEl.classList.add('is-visible');
              videoLightboxEl.focus({ preventScroll: true });
            }
          });
        }
      }

      function closeVideoLightbox(options) {
        if (!videoLightboxEl || activeVideoLightboxIndex === null) return;
        const restoreFocus = !options || options.restoreFocus !== false;
        cancelPendingVideoClose();
        stopShowcasePreviewLoop();
        const videoEl = videoLightboxFrame ? videoLightboxFrame.querySelector('video') : null;
        if (videoEl && typeof videoEl.pause === 'function') {
          videoEl.pause();
        }
        isLightboxOpen = false;
        activeVideoLightboxIndex = null;
        videoLightboxEl.classList.remove('is-visible');
        document.body.classList.remove('is-work-lightbox-open');
        syncStickyCta();

        let didFinish = false;
        const finishClose = () => {
          if (didFinish) return;
          didFinish = true;
          cancelPendingVideoClose();
          if (!isLightboxOpen && videoLightboxEl) {
            if (videoLightboxFrame) videoLightboxFrame.replaceChildren();
            videoLightboxEl.hidden = true;
          }
          syncAllLoops();
          if (restoreFocus && lastVideoTriggerEl && lastVideoTriggerEl.isConnected) {
            lastVideoTriggerEl.focus({ preventScroll: true });
          }
        };

        if (prefersReducedMotion) {
          finishClose();
        } else {
          closeVideoTransitionHandler = (e) => {
            if (e.target === videoLightboxEl && e.propertyName === 'opacity') {
              finishClose();
            }
          };
          videoLightboxEl.addEventListener('transitionend', closeVideoTransitionHandler);
          closeVideoRaf = requestAnimationFrame(() => {
            closeVideoRaf = null;
            if (!isLightboxOpen && !didFinish) {
              closeVideoTimer = setTimeout(finishClose, 360);
            }
          });
        }
      }

      editsFilterBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-edit-category') || 'all';
          renderEditsGallery(cat);
        });
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const delta = e.key === 'ArrowRight' ? 1 : -1;
            const nextBtn = editsFilterBtns[(idx + delta + editsFilterBtns.length) % editsFilterBtns.length];
            if (nextBtn) {
              nextBtn.focus();
              renderEditsGallery(nextBtn.getAttribute('data-edit-category') || 'all');
            }
          }
        });
      });

      if (editsResetFilterBtn) {
        editsResetFilterBtn.addEventListener('click', () => {
          renderEditsGallery('all');
        });
      }

      if (videoLightboxCloseBtn) {
        videoLightboxCloseBtn.addEventListener('click', () => closeVideoLightbox());
      }
      if (videoLightboxPrevBtn) {
        videoLightboxPrevBtn.addEventListener('click', () => {
          if (activeVideoLightboxIndex !== null) {
            renderVideoLightboxItem(stepLightboxIndex(activeVideoLightboxIndex, -1, currentFilteredEdits.length));
          }
        });
      }
      if (videoLightboxNextBtn) {
        videoLightboxNextBtn.addEventListener('click', () => {
          if (activeVideoLightboxIndex !== null) {
            renderVideoLightboxItem(stepLightboxIndex(activeVideoLightboxIndex, 1, currentFilteredEdits.length));
          }
        });
      }
      if (videoLightboxEl) {
        videoLightboxEl.addEventListener('click', (e) => {
          const targetEl = e.target;
          if (
            targetEl instanceof Element &&
            !targetEl.closest('#video-lightbox-frame') &&
            !targetEl.closest('#video-lightbox-book-btn')
          ) {
            closeVideoLightbox();
          }
        });
      }
      if (videoLightboxBookBtn) {
        videoLightboxBookBtn.addEventListener('click', () => {
          const currentItem =
            activeVideoLightboxIndex !== null ? currentFilteredEdits[activeVideoLightboxIndex] : null;
          closeVideoLightbox({ restoreFocus: false });
          if (currentItem && typeof setActiveEditFormat === 'function') {
            setActiveEditFormat(currentItem.categoryLabel);
          }
          if (contactDiscordBtn) contactDiscordBtn.click();
        });
      }

      window.addEventListener('keydown', (e) => {
        if (activeVideoLightboxIndex === null) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          closeVideoLightbox();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          renderVideoLightboxItem(stepLightboxIndex(activeVideoLightboxIndex, -1, currentFilteredEdits.length));
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          renderVideoLightboxItem(stepLightboxIndex(activeVideoLightboxIndex, 1, currentFilteredEdits.length));
        }
      });

      window.addEventListener(
        'resize',
        () => {
          balanceMasonryColumns(false);
          if (isFilterBarFloating && editsCategoryBar && editsFilterShell) {
            const dockHost = (siteHeader && siteHeader.parentElement) || document.querySelector('.site-stage') || document.body;
            editsFilterShell.appendChild(editsCategoryBar);
            editsFilterShell.style.width = '';
            editsFilterShell.style.height = '';
            editsCategoryBar.classList.remove('is-floating-island');
            const freshShellRect = editsFilterShell.getBoundingClientRect();
            editsFilterShell.style.width = `${freshShellRect.width}px`;
            editsFilterShell.style.height = `${freshShellRect.height}px`;
            if (siteHeader && siteHeader.parentElement === dockHost) {
              siteHeader.insertAdjacentElement('afterend', editsCategoryBar);
            } else {
              dockHost.appendChild(editsCategoryBar);
            }
            editsCategoryBar.classList.add('is-floating-island');
          }
          syncEditsFilterDock();
          syncFilterIndicator(true);
          if (activeVideoLightboxIndex !== null && currentFilteredEdits[activeVideoLightboxIndex]) {
            resizeVideoLightboxFrame(currentFilteredEdits[activeVideoLightboxIndex]);
          }
        },
        { passive: true }
      );

      const editsFilterObserver = editsCategoryBar
        ? createDeferredResizeObserver(() => {
            syncFilterIndicator();
          })
        : null;
      if (editsFilterObserver) {
        editsFilterObserver.observe(editsCategoryBar);
      }

      renderEditsGallery('all');
      syncEditsFilterDock();
    }

    /* ----------------------------------------------------------------------
       05B. Shop Storefront (Dedicated GFX Pack Showcase, Verified Proof & PSD Templates)
       ---------------------------------------------------------------------- */
    const shopStageEl = document.getElementById('shop-stage');
    if (shopStageEl) {
      const gfxPackMount = document.getElementById('shop-gfx-showcase');
      const proofSummaryMount = document.getElementById('shop-rating-summary');
      const reviewsGridMount = document.getElementById('shop-reviews-grid');
      const reviewsToggleBtn = document.getElementById('shop-reviews-toggle-btn');
      const templatesGridMount = document.getElementById('shop-templates-grid');
      const templatesCountEl = document.getElementById('shop-templates-count');
      const shopFilterBar = document.getElementById('shop-tier-bar');
      const shopFilterIndicator = document.getElementById('shop-filter-indicator');
      const shopTierBtns = Array.from(
        document.querySelectorAll('.shop-filter-btn[data-shop-tier]')
      );
      const shopSortWrap = document.getElementById('shop-sort-wrap');
      const shopSortTrigger = document.getElementById('shop-sort-trigger');
      const shopSortValueEl = document.getElementById('shop-sort-value');
      const shopSortMenu = document.getElementById('shop-sort-listbox');
      const shopSortOptionEls = Array.from(
        document.querySelectorAll('.inquiry-dropdown-option[data-shop-sort]')
      );
      const shopLightboxEl = document.getElementById('shop-lightbox');
      const shopLightboxStage = document.getElementById('shop-lightbox-stage');
      const shopLightboxImg = document.getElementById('shop-lightbox-img');
      const shopLightboxTitle = document.getElementById('shop-lightbox-title');
      const shopLightboxPrice = document.getElementById('shop-lightbox-price');
      const shopLightboxMeta = document.getElementById('shop-lightbox-meta');
      const shopLightboxBuy = document.getElementById('shop-lightbox-buy');
      const shopLightboxCounter = document.getElementById('shop-lightbox-counter');
      const shopLightboxPrev = document.getElementById('shop-lightbox-prev');
      const shopLightboxNext = document.getElementById('shop-lightbox-next');
      const shopLightboxClose = document.getElementById('shop-lightbox-close');

      const gfxPackData = normalizeShopGfxPack(siteCfg.shopGfxPack, FALLBACK_SHOP_GFX_PACK);
      const allShopTemplates = normalizeShopTemplates(
        siteCfg.shopTemplates,
        FALLBACK_SHOP_TEMPLATES
      );
      let reviewStatsData =
        siteCfg.shopReviewStats && typeof siteCfg.shopReviewStats === 'object'
          ? {
              ...siteCfg.shopReviewStats,
              breakdown: Array.isArray(siteCfg.shopReviewStats.breakdown)
                ? siteCfg.shopReviewStats.breakdown.slice()
                : FALLBACK_SHOP_REVIEW_STATS.breakdown.slice(),
            }
          : {
              ...FALLBACK_SHOP_REVIEW_STATS,
              breakdown: FALLBACK_SHOP_REVIEW_STATS.breakdown.slice(),
            };
      const initialLegacyReviews =
        Array.isArray(siteCfg.shopLegacyReviews) && siteCfg.shopLegacyReviews.length > 0
          ? normalizeShopReviews(siteCfg.shopLegacyReviews, [])
          : [];
      let allShopReviews = [
        ...normalizeShopReviews(siteCfg.shopReviews, FALLBACK_SHOP_REVIEWS),
        ...initialLegacyReviews,
      ];
      let gfxRatingAnchorEl = null;

      let activeTier = 'all';
      let activeSort = 'featured';
      let visibleTemplates = sortShopTemplates(filterShopTemplates(allShopTemplates, activeTier), activeSort);
      let showAllReviews = false;
      let activeTemplateLightboxIndex = null;
      let lastTemplateTriggerEl = null;
      let closeShopModalTimer = null;

      function createStarRow(count, sizePx = 13) {
        const wrap = document.createElement('span');
        wrap.className = 'shop-stars';
        wrap.setAttribute('aria-hidden', 'true');
        const total = 5;
        const filled = Math.max(0, Math.min(total, Math.round(Number(count) || 5)));
        for (let i = 0; i < total; i++) {
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('width', String(sizePx));
          svg.setAttribute('height', String(sizePx));
          svg.setAttribute('viewBox', '0 0 24 24');
          svg.setAttribute(
            'class',
            i < filled ? 'shop-star-icon is-filled' : 'shop-star-icon is-empty'
          );
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('fill', 'currentColor');
          path.setAttribute(
            'd',
            'M12 2.4l2.86 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17l-5.72 3.01 1.09-6.37L2.74 9.13l6.4-.93L12 2.4z'
          );
          svg.appendChild(path);
          wrap.appendChild(svg);
        }
        return wrap;
      }

      if (gfxPackMount) {
        const mediaCol = document.createElement('div');
        mediaCol.className = 'shop-gfx-media';

        const ambientCanvas = document.createElement('canvas');
        ambientCanvas.className = 'shop-gfx-ambient';
        ambientCanvas.id = 'shop-gfx-ambient';
        ambientCanvas.width = 64;
        ambientCanvas.height = Math.max(20, Math.round(64 / (gfxPackData.trailerAspectRatio || 64 / 33)));
        ambientCanvas.setAttribute('aria-hidden', 'true');

        const stage = document.createElement('div');
        stage.className = 'shop-gfx-stage';
        stage.style.aspectRatio = gfxPackData.trailerAspectRatioCss;

        const coverImg = document.createElement('img');
        coverImg.src = gfxPackData.cover;
        coverImg.alt = `${gfxPackData.title} graphics package cover`;
        coverImg.className = 'shop-gfx-cover';
        coverImg.decoding = 'async';
        coverImg.fetchPriority = 'high';
        coverImg.draggable = false;
        stage.appendChild(coverImg);

        let trailerIframe = null;
        if (gfxPackData.trailerEmbedUrl) {
          trailerIframe = document.createElement('iframe');
          trailerIframe.className = 'shop-gfx-iframe';
          trailerIframe.id = 'shop-gfx-trailer-iframe';
          trailerIframe.src = gfxPackData.trailerEmbedUrl;
          trailerIframe.title = `${gfxPackData.title} Pack Trailer`;
          trailerIframe.allow =
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
          trailerIframe.allowFullscreen = true;
          trailerIframe.referrerPolicy = 'strict-origin-when-cross-origin';
          stage.appendChild(trailerIframe);
        }

        mediaCol.appendChild(ambientCanvas);
        mediaCol.appendChild(stage);

        // Live YouTube-style ambient light sampler + video sync
        const ambientCtx = ambientCanvas.getContext('2d');
        const ambientKeyframes = SHOP_TRAILER_AMBIENT_KEYFRAMES.map((frame) =>
          frame.map((rgb) => rgb.slice())
        );
        let ytCurrentTime = 0;
        let ytDuration = 34;
        let ytIsPlaying = true;
        let lastFrameTs = performance.now();

        function boostAmbientRgb(rgb) {
          const r = rgb[0];
          const g = rgb[1];
          const b = rgb[2];
          const avg = (r + g + b) / 3;
          const boost = 1.45;
          return [
            Math.max(0, Math.min(255, Math.round(avg + (r - avg) * boost + 18))),
            Math.max(0, Math.min(255, Math.round(avg + (g - avg) * boost + 16))),
            Math.max(0, Math.min(255, Math.round(avg + (b - avg) * boost + 22))),
          ];
        }

        function sampleCoverQuadrantsIntoKeyframe() {
          if (!coverImg.naturalWidth || !coverImg.naturalHeight) return;
          try {
            const sampler = document.createElement('canvas');
            sampler.width = 16;
            sampler.height = 9;
            const sCtx = sampler.getContext('2d', { willReadFrequently: true });
            if (!sCtx) return;
            sCtx.drawImage(coverImg, 0, 0, 16, 9);
            const pixels = sCtx.getImageData(0, 0, 16, 9).data;
            const quadrants = [
              [0, 8, 0, 5],
              [8, 16, 0, 5],
              [0, 8, 4, 9],
              [8, 16, 4, 9],
            ];
            ambientKeyframes[0] = quadrants.map(([x0, x1, y0, y1]) => {
              let sr = 0;
              let sg = 0;
              let sb = 0;
              let count = 0;
              for (let y = y0; y < y1; y++) {
                for (let x = x0; x < x1; x++) {
                  const idx = (y * 16 + x) * 4;
                  sr += pixels[idx];
                  sg += pixels[idx + 1];
                  sb += pixels[idx + 2];
                  count++;
                }
              }
              return count
                ? [Math.round(sr / count), Math.round(sg / count), Math.round(sb / count)]
                : [110, 102, 136];
            });
          } catch {
            // Keep pre-sampled trailer keyframes if image pixel read is blocked
          }
        }

        function drawAmbientFrame(progress01) {
          if (!ambientCtx) return;
          const colors = interpolateAmbientFrameColors(ambientKeyframes, progress01).map(
            boostAmbientRgb
          );
          const w = ambientCanvas.width;
          const h = ambientCanvas.height;
          ambientCtx.clearRect(0, 0, w, h);

          const spots = [
            [w * 0.24, h * 0.28, w * 0.65, colors[0]],
            [w * 0.78, h * 0.26, w * 0.65, colors[1]],
            [w * 0.26, h * 0.74, w * 0.68, colors[2]],
            [w * 0.76, h * 0.72, w * 0.68, colors[3]],
          ];
          spots.forEach(([cx, cy, rad, rgb]) => {
            const grad = ambientCtx.createRadialGradient(cx, cy, 0, cx, cy, rad);
            grad.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.92)`);
            grad.addColorStop(0.55, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.44)`);
            grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
            ambientCtx.fillStyle = grad;
            ambientCtx.fillRect(0, 0, w, h);
          });
        }

        if (coverImg.complete) {
          sampleCoverQuadrantsIntoKeyframe();
        } else {
          coverImg.addEventListener('load', sampleCoverQuadrantsIntoKeyframe, { once: true });
        }
        drawAmbientFrame(0);
        let ensureAmbientRafHook = null;

        if (trailerIframe) {
          let ytPlayerState = -1;
          let ytPlayStartedAt = 0;
          let ytOverlayCleared = false;
          let ytRevealTimer = 0;

          const sendYtCommand = (func) => {
            try {
              trailerIframe.contentWindow?.postMessage(
                JSON.stringify({ event: 'command', func, args: [] }),
                '*'
              );
            } catch {}
          };

          const syncTrailerOverlayVisibility = () => {
            if (ytPlayerState === 1) {
              if (!ytPlayStartedAt) ytPlayStartedAt = performance.now();
              const elapsed = performance.now() - ytPlayStartedAt;
              if (ytOverlayCleared || elapsed >= 3200 || ytCurrentTime >= 3.2) {
                ytOverlayCleared = true;
                stage.classList.add('is-video-ready');
              } else if (!ytRevealTimer) {
                ytRevealTimer = window.setTimeout(() => {
                  ytRevealTimer = 0;
                  if (ytPlayerState === 1) {
                    ytOverlayCleared = true;
                    stage.classList.add('is-video-ready');
                  }
                }, Math.max(200, 3200 - elapsed));
              }
            } else if (ytPlayerState === 2 || ytPlayerState === -1 || ytPlayerState === 5) {
              if (ytRevealTimer) {
                clearTimeout(ytRevealTimer);
                ytRevealTimer = 0;
              }
              ytPlayStartedAt = 0;
              ytOverlayCleared = false;
              stage.classList.remove('is-video-ready');
            }
          };

          const subscribeYtEvents = () => {
            try {
              trailerIframe.contentWindow?.postMessage(
                JSON.stringify({ event: 'listening', id: trailerIframe.id }),
                '*'
              );
            } catch {}
            sendYtCommand('mute');
            sendYtCommand('playVideo');
          };

          trailerIframe.addEventListener('load', subscribeYtEvents);
          stage.addEventListener('click', () => {
            sendYtCommand('mute');
            sendYtCommand('playVideo');
          });

          window.addEventListener('message', (evt) => {
            if (!evt || typeof evt.origin !== 'string' || !evt.origin.includes('youtube')) return;
            try {
              const msg = typeof evt.data === 'string' ? JSON.parse(evt.data) : evt.data;
              if (msg && msg.event === 'infoDelivery' && msg.info) {
                if (Number.isFinite(msg.info.currentTime)) ytCurrentTime = msg.info.currentTime;
                if (Number.isFinite(msg.info.duration) && msg.info.duration > 1) {
                  ytDuration = msg.info.duration;
                }
                if (typeof msg.info.playerState === 'number') {
                  ytPlayerState = msg.info.playerState;
                  // YT state: 1=playing, 3=buffering, 2=paused, 0=ended
                  ytIsPlaying = ytPlayerState === 1 || ytPlayerState === 3;
                  syncTrailerOverlayVisibility();
                  if (ytIsPlaying && ensureAmbientRafHook) ensureAmbientRafHook();
                } else if (ytPlayerState === 1 && !ytOverlayCleared) {
                  syncTrailerOverlayVisibility();
                }
              }
            } catch {}
          });
        }

        if (!prefersReducedMotion) {
          let ambientRafId = 0;
          let isAmbientInView = true;
          let lastAmbientDraw = 0;
          const stepAmbient = (now) => {
            ambientRafId = 0;
            const dt = Math.min(0.1, Math.max(0, (now - lastFrameTs) / 1000));
            lastFrameTs = now;
            if (!document.hidden && isAmbientInView && activeTemplateLightboxIndex === null && ytIsPlaying) {
              ytCurrentTime = (ytCurrentTime + dt) % Math.max(8, ytDuration);
              if (now - lastAmbientDraw >= 48) {
                lastAmbientDraw = now;
                const progress = (ytCurrentTime % Math.max(8, ytDuration)) / Math.max(8, ytDuration);
                drawAmbientFrame(progress);
              }
              ambientRafId = requestAnimationFrame(stepAmbient);
            }
          };
          const ensureAmbientRaf = () => {
            if (!ambientRafId && ytIsPlaying && !document.hidden && isAmbientInView && activeTemplateLightboxIndex === null) {
              lastFrameTs = performance.now();
              ambientRafId = requestAnimationFrame(stepAmbient);
            }
          };
          ensureAmbientRafHook = ensureAmbientRaf;
          loopSyncHooks.push(ensureAmbientRaf);
          if (typeof IntersectionObserver === 'function') {
            new IntersectionObserver(
              (entries) => {
                if (entries[0]) {
                  isAmbientInView = entries[0].isIntersecting;
                  if (isAmbientInView) ensureAmbientRaf();
                }
              },
              { threshold: 0.02 }
            ).observe(ambientCanvas);
          }
          ensureAmbientRaf();
        }

        const infoCol = document.createElement('div');
        infoCol.className = 'shop-gfx-info';

        const titleRow = document.createElement('div');
        titleRow.className = 'shop-gfx-title-row';

        const titleEl = document.createElement('h1');
        titleEl.className = 'shop-gfx-title';
        titleEl.innerHTML = 'Ultimate <em class="hero-italic">Jz.</em>';

        const priceWrap = document.createElement('div');
        priceWrap.className = 'shop-gfx-price-wrap';
        const priceEl = document.createElement('span');
        priceEl.className = 'shop-gfx-price';
        priceEl.textContent = gfxPackData.priceFormatted;
        const currencyEl = document.createElement('span');
        currencyEl.className = 'shop-gfx-currency';
        currencyEl.textContent = gfxPackData.currency;
        priceWrap.appendChild(priceEl);
        priceWrap.appendChild(currencyEl);

        titleRow.appendChild(titleEl);
        titleRow.appendChild(priceWrap);

        const ratingAnchor = document.createElement('a');
        ratingAnchor.href = '#shop-proof';
        ratingAnchor.className = 'shop-gfx-rating-link';
        gfxRatingAnchorEl = ratingAnchor;
        renderGfxPackRating();

        const descEl = document.createElement('p');
        descEl.className = 'shop-gfx-desc';
        descEl.textContent = gfxPackData.description;

        const actionsRow = document.createElement('div');
        actionsRow.className = 'shop-gfx-actions';

        const buyBtn = document.createElement('a');
        buyBtn.href = gfxPackData.url;
        buyBtn.target = '_blank';
        buyBtn.rel = 'noopener noreferrer';
        buyBtn.className = 'contact-discord-btn shop-gfx-buy-btn';
        buyBtn.id = 'shop-gfx-buy-btn';
        buyBtn.textContent = `Get Ultimate Jz — ${gfxPackData.priceFormatted} ↗`;

        const checkoutLink = document.createElement('a');
        checkoutLink.href = gfxPackData.checkoutUrl;
        checkoutLink.target = '_blank';
        checkoutLink.rel = 'noopener noreferrer';
        checkoutLink.className = 'shop-gfx-secondary-btn';
        checkoutLink.textContent = 'Direct Checkout ↗';

        actionsRow.appendChild(buyBtn);
        actionsRow.appendChild(checkoutLink);

        infoCol.appendChild(titleRow);
        infoCol.appendChild(ratingAnchor);
        infoCol.appendChild(descEl);
        infoCol.appendChild(actionsRow);

        gfxPackMount.replaceChildren(mediaCol, infoCol);
      }

      function renderGfxPackRating() {
        if (!gfxRatingAnchorEl) return;
        const starsEl = createStarRow(gfxPackData.rating, 14);
        const ratingText = document.createElement('span');
        ratingText.className = 'shop-gfx-rating-text';
        const count = Math.max(0, Math.round(Number(gfxPackData.ratingCount) || 0));
        ratingText.textContent = `${Number(gfxPackData.rating || 4.9).toFixed(1)} · ${count} verified review${count === 1 ? '' : 's'}`;
        gfxRatingAnchorEl.replaceChildren(starsEl, ratingText);
      }

      function renderProofSummary() {
        if (!proofSummaryMount) return;
        const avgNum = Number(reviewStatsData.averageRating) || 4.9;
        const totalReviews = Math.max(0, Math.round(Number(reviewStatsData.totalReviews) || 0));
        const productsRated = Math.max(0, Math.round(Number(reviewStatsData.totalProductsRated) || 0));
        const breakdown = Array.isArray(reviewStatsData.breakdown)
          ? reviewStatsData.breakdown
          : FALLBACK_SHOP_REVIEW_STATS.breakdown;

        const scoreHeader = document.createElement('div');
        scoreHeader.className = 'shop-rating-score-block';

        const scoreBig = document.createElement('span');
        scoreBig.className = 'shop-rating-big';
        scoreBig.textContent = avgNum.toFixed(1);

        const scoreMeta = document.createElement('div');
        scoreMeta.className = 'shop-rating-meta';
        scoreMeta.appendChild(createStarRow(avgNum, 15));
        const subText = document.createElement('span');
        subText.className = 'shop-rating-count';
        subText.textContent = `From ${totalReviews} verified review${totalReviews === 1 ? '' : 's'} · ${productsRated} rated product${productsRated === 1 ? '' : 's'}`;
        scoreMeta.appendChild(subText);

        scoreHeader.appendChild(scoreBig);
        scoreHeader.appendChild(scoreMeta);

        const barsWrap = document.createElement('div');
        barsWrap.className = 'shop-rating-bars';
        breakdown.forEach((row) => {
          const barRow = document.createElement('div');
          barRow.className = 'shop-rating-bar-row';

          const label = document.createElement('span');
          label.className = 'shop-rating-bar-label';
          label.textContent = `${row.stars} star`;

          const track = document.createElement('div');
          track.className = 'shop-rating-bar-track';
          const fill = document.createElement('div');
          fill.className = 'shop-rating-bar-fill';
          const pct = Math.max(0, Math.min(100, Number(row.percent) || 0));
          fill.style.width = `${pct}%`;
          track.appendChild(fill);

          const pctEl = document.createElement('span');
          pctEl.className = 'shop-rating-bar-pct';
          pctEl.textContent = `${pct}%`;

          barRow.appendChild(label);
          barRow.appendChild(track);
          barRow.appendChild(pctEl);
          barsWrap.appendChild(barRow);
        });

        proofSummaryMount.replaceChildren(scoreHeader, barsWrap);
      }

      renderProofSummary();

      function renderReviewsGrid() {
        if (!reviewsGridMount) return;
        const visibleCount = showAllReviews ? allShopReviews.length : Math.min(6, allShopReviews.length);
        const list = allShopReviews.slice(0, visibleCount);
        const frag = document.createDocumentFragment();
        list.forEach((rev) => {
          const card = document.createElement('article');
          card.className = 'shop-review-card';

          const head = document.createElement('div');
          head.className = 'shop-review-head';
          head.appendChild(createStarRow(rev.stars, 13));
          const productEl = document.createElement('span');
          productEl.className = 'shop-review-product';
          productEl.textContent = rev.product;
          head.appendChild(productEl);

          const quote = document.createElement('blockquote');
          quote.className = 'shop-review-quote';
          quote.textContent = `"${rev.quote}"`;

          const author = document.createElement('p');
          author.className = 'shop-review-author';
          const platformLabel = String(rev.platform || 'Gumroad').trim() || 'Gumroad';
          author.textContent =
            rev.author.toLowerCase() === 'verified buyer'
              ? `Verified ${platformLabel} buyer`
              : `${rev.author} · Verified ${platformLabel} buyer`;

          card.appendChild(head);
          card.appendChild(quote);
          card.appendChild(author);
          frag.appendChild(card);
        });
        reviewsGridMount.replaceChildren(frag);

        if (reviewsToggleBtn) {
          if (allShopReviews.length <= 6) {
            reviewsToggleBtn.hidden = true;
          } else {
            reviewsToggleBtn.hidden = false;
            reviewsToggleBtn.setAttribute('aria-expanded', showAllReviews ? 'true' : 'false');
            reviewsToggleBtn.textContent = showAllReviews
              ? 'Show top 6 reviews'
              : `View all ${allShopReviews.length} buyer reviews`;
          }
        }
      }

      if (reviewsToggleBtn) {
        reviewsToggleBtn.addEventListener('click', () => {
          showAllReviews = !showAllReviews;
          renderReviewsGrid();
        });
      }

      function syncShopFilterIndicator(immediate = false) {
        if (!shopFilterIndicator || !shopFilterBar) return;
        const selectedBtn = shopTierBtns.find((btn) => btn.classList.contains('is-selected'));
        if (!selectedBtn || !selectedBtn.offsetWidth || !selectedBtn.offsetHeight) {
          shopFilterIndicator.hidden = true;
          return;
        }
        const wasHidden = shopFilterIndicator.hidden || !shopFilterIndicator.style.width;
        if (wasHidden || immediate) {
          shopFilterIndicator.style.transition = 'none';
        }
        shopFilterIndicator.hidden = false;
        shopFilterIndicator.style.width = `${selectedBtn.offsetWidth}px`;
        shopFilterIndicator.style.height = `${selectedBtn.offsetHeight}px`;
        shopFilterIndicator.style.transform = `translate3d(${selectedBtn.offsetLeft}px, ${selectedBtn.offsetTop}px, 0)`;
        if (wasHidden || immediate) {
          void shopFilterIndicator.offsetWidth;
          shopFilterIndicator.style.transition = '';
        }
      }

      function renderTemplateLightbox(visibleIdx) {
        if (!shopLightboxStage || visibleTemplates.length === 0) return;
        const wrappedIdx = stepLightboxIndex(visibleIdx, 0, visibleTemplates.length);
        activeTemplateLightboxIndex = wrappedIdx;
        const tpl = visibleTemplates[wrappedIdx];

        if (shopLightboxCounter) {
          shopLightboxCounter.textContent = formatExhibitCounter(
            wrappedIdx,
            visibleTemplates.length
          );
        }
        if (shopLightboxImg) {
          shopLightboxImg.src = tpl.cover;
          shopLightboxImg.alt = `${tpl.title} PSD template cover`;
        }
        if (shopLightboxTitle) shopLightboxTitle.textContent = tpl.title;
        if (shopLightboxPrice) shopLightboxPrice.textContent = tpl.priceFormatted;
        if (shopLightboxMeta) {
          if (tpl.rating) {
            shopLightboxMeta.textContent = `★ ${tpl.rating.toFixed(1)} (${tpl.ratingCount} verified review${tpl.ratingCount === 1 ? '' : 's'})`;
            shopLightboxMeta.hidden = false;
          } else {
            shopLightboxMeta.textContent = '';
            shopLightboxMeta.hidden = true;
          }
        }
        if (shopLightboxBuy) {
          shopLightboxBuy.href = tpl.url;
          shopLightboxBuy.textContent = `Buy on Gumroad — ${tpl.priceFormatted} ↗`;
        }
      }

      function openTemplateLightbox(visibleIdx, triggerEl) {
        if (!shopLightboxEl || visibleTemplates.length === 0) return;
        if (closeShopModalTimer !== null) {
          clearTimeout(closeShopModalTimer);
          closeShopModalTimer = null;
        }
        lastTemplateTriggerEl = triggerEl || null;
        isLightboxOpen = true;
        document.body.classList.add('is-work-lightbox-open');
        shopLightboxEl.hidden = false;
        renderTemplateLightbox(visibleIdx);
        syncStickyCta();
        void shopLightboxEl.offsetWidth;
        requestAnimationFrame(() => {
          if (isLightboxOpen && shopLightboxEl) {
            shopLightboxEl.classList.add('is-visible');
            shopLightboxEl.focus({ preventScroll: true });
          }
        });
      }

      function closeTemplateLightbox() {
        if (!shopLightboxEl || activeTemplateLightboxIndex === null) return;
        isLightboxOpen = false;
        activeTemplateLightboxIndex = null;
        shopLightboxEl.classList.remove('is-visible');
        document.body.classList.remove('is-work-lightbox-open');
        syncStickyCta();

        const finishClose = () => {
          if (!isLightboxOpen && shopLightboxEl) {
            shopLightboxEl.hidden = true;
            if (shopLightboxImg) shopLightboxImg.removeAttribute('src');
          }
          if (lastTemplateTriggerEl && lastTemplateTriggerEl.isConnected) {
            lastTemplateTriggerEl.focus({ preventScroll: true });
          }
        };

        if (prefersReducedMotion) {
          finishClose();
        } else {
          closeShopModalTimer = setTimeout(finishClose, 300);
        }
      }

      function renderTemplatesGrid() {
        if (!templatesGridMount) return;
        visibleTemplates = sortShopTemplates(
          filterShopTemplates(allShopTemplates, activeTier),
          activeSort
        );

        shopTierBtns.forEach((btn) => {
          const selected = btn.getAttribute('data-shop-tier') === activeTier;
          btn.classList.toggle('is-selected', selected);
          btn.setAttribute('aria-selected', selected ? 'true' : 'false');
        });

        if (templatesCountEl) {
          templatesCountEl.textContent = `${visibleTemplates.length} of ${allShopTemplates.length} PSD templates`;
        }

        const frag = document.createDocumentFragment();
        visibleTemplates.forEach((tpl, idx) => {
          const card = document.createElement('article');
          card.className = 'shop-template-card';
          card.style.setProperty('--shop-stagger', `${Math.min(idx * 24, 240)}ms`);

          const mediaBtn = document.createElement('button');
          mediaBtn.type = 'button';
          mediaBtn.className = 'shop-template-media-btn';
          mediaBtn.setAttribute('aria-label', `Preview ${tpl.title} PSD template cover`);

          const img = document.createElement('img');
          img.src = tpl.cover;
          img.alt = `${tpl.title} PSD template thumbnail`;
          img.className = 'shop-template-cover';
          img.loading = idx < 12 ? 'eager' : 'lazy';
          img.decoding = 'async';
          img.draggable = false;
          mediaBtn.appendChild(img);

          mediaBtn.addEventListener('click', () => {
            openTemplateLightbox(idx, mediaBtn);
          });

          const body = document.createElement('div');
          body.className = 'shop-template-body';

          const headRow = document.createElement('div');
          headRow.className = 'shop-template-head';

          const titleEl = document.createElement('h3');
          titleEl.className = 'shop-template-title';
          titleEl.textContent = tpl.title;

          const priceEl = document.createElement('span');
          priceEl.className = 'shop-template-price';
          priceEl.textContent = tpl.priceFormatted;

          headRow.appendChild(titleEl);
          headRow.appendChild(priceEl);

          const actionsRow = document.createElement('div');
          actionsRow.className = 'shop-template-actions';

          const buyLink = document.createElement('a');
          buyLink.href = tpl.url;
          buyLink.target = '_blank';
          buyLink.rel = 'noopener noreferrer';
          buyLink.className = 'shop-template-buy-btn';
          buyLink.setAttribute('aria-label', `Buy ${tpl.title} on Gumroad for ${tpl.priceFormatted}`);
          buyLink.textContent = 'Buy on Gumroad ↗';

          actionsRow.appendChild(buyLink);

          body.appendChild(headRow);
          if (tpl.rating) {
            const metaRow = document.createElement('p');
            metaRow.className = 'shop-template-meta';
            metaRow.textContent = `★ ${tpl.rating.toFixed(1)} (${tpl.ratingCount})`;
            body.appendChild(metaRow);
          }
          body.appendChild(actionsRow);

          card.appendChild(mediaBtn);
          card.appendChild(body);
          frag.appendChild(card);
        });

        templatesGridMount.replaceChildren(frag);
        requestAnimationFrame(() => syncShopFilterIndicator());
      }

      shopTierBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          activeTier = btn.getAttribute('data-shop-tier') || 'all';
          renderTemplatesGrid();
        });
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const delta = e.key === 'ArrowRight' ? 1 : -1;
            const nextBtn = shopTierBtns[(idx + delta + shopTierBtns.length) % shopTierBtns.length];
            if (nextBtn) {
              nextBtn.focus();
              activeTier = nextBtn.getAttribute('data-shop-tier') || 'all';
              renderTemplatesGrid();
            }
          }
        });
      });

      let isShopSortOpen = false;
      function setShopSortMenuOpen(nextOpen, { focusTrigger = false } = {}) {
        if (!shopSortWrap || !shopSortTrigger || !shopSortMenu) return;
        isShopSortOpen = Boolean(nextOpen);
        shopSortWrap.classList.toggle('is-open', isShopSortOpen);
        shopSortTrigger.classList.toggle('is-open', isShopSortOpen);
        shopSortMenu.classList.toggle('is-open', isShopSortOpen);
        shopSortTrigger.setAttribute('aria-expanded', isShopSortOpen ? 'true' : 'false');
        shopSortMenu.setAttribute('aria-hidden', isShopSortOpen ? 'false' : 'true');
        shopSortOptionEls.forEach((opt) => {
          opt.tabIndex = isShopSortOpen ? 0 : -1;
        });
        if (focusTrigger) {
          shopSortTrigger.focus();
        }
      }

      function applyShopSortChoice(sortKey, closeAfter = true) {
        const matchedOpt =
          shopSortOptionEls.find((opt) => opt.getAttribute('data-shop-sort') === sortKey) ||
          shopSortOptionEls[0];
        if (!matchedOpt) return;
        activeSort = matchedOpt.getAttribute('data-shop-sort') || 'featured';
        if (shopSortValueEl) {
          const labelSpan = matchedOpt.querySelector('.inquiry-dropdown-option-label');
          shopSortValueEl.textContent = labelSpan ? labelSpan.textContent : matchedOpt.textContent.trim();
        }
        shopSortOptionEls.forEach((opt) => {
          const selected = opt === matchedOpt;
          opt.classList.toggle('is-selected', selected);
          opt.setAttribute('aria-selected', selected ? 'true' : 'false');
          const checkIcon = opt.querySelector('.inquiry-dropdown-check');
          if (checkIcon) checkIcon.hidden = !selected;
        });
        renderTemplatesGrid();
        if (closeAfter) {
          setShopSortMenuOpen(false, { focusTrigger: true });
        }
      }

      if (shopSortTrigger && shopSortMenu && shopSortOptionEls.length > 0) {
        shopSortTrigger.addEventListener('click', (e) => {
          e.stopPropagation();
          setShopSortMenuOpen(!isShopSortOpen);
          if (isShopSortOpen) {
            const activeOpt =
              shopSortOptionEls.find((opt) => opt.classList.contains('is-selected')) ||
              shopSortOptionEls[0];
            if (activeOpt) requestAnimationFrame(() => activeOpt.focus());
          }
        });

        shopSortTrigger.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setShopSortMenuOpen(true);
            const activeOpt =
              shopSortOptionEls.find((opt) => opt.classList.contains('is-selected')) ||
              shopSortOptionEls[0];
            if (activeOpt) requestAnimationFrame(() => activeOpt.focus());
          }
        });

        shopSortOptionEls.forEach((opt, idx) => {
          opt.addEventListener('click', () => {
            applyShopSortChoice(opt.getAttribute('data-shop-sort') || 'featured', true);
          });
          opt.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              shopSortOptionEls[(idx + 1) % shopSortOptionEls.length].focus();
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              shopSortOptionEls[(idx - 1 + shopSortOptionEls.length) % shopSortOptionEls.length].focus();
            } else if (e.key === 'Home') {
              e.preventDefault();
              shopSortOptionEls[0].focus();
            } else if (e.key === 'End') {
              e.preventDefault();
              shopSortOptionEls[shopSortOptionEls.length - 1].focus();
            } else if (e.key === 'Escape') {
              e.preventDefault();
              setShopSortMenuOpen(false, { focusTrigger: true });
            } else if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              applyShopSortChoice(opt.getAttribute('data-shop-sort') || 'featured', true);
            }
          });
        });

        document.addEventListener('click', (e) => {
          if (isShopSortOpen && shopSortWrap && e.target instanceof Node && !shopSortWrap.contains(e.target)) {
            setShopSortMenuOpen(false);
          }
        });

        document.addEventListener('keydown', (e) => {
          if (isShopSortOpen && e.key === 'Escape') {
            e.preventDefault();
            setShopSortMenuOpen(false, { focusTrigger: true });
          }
        });
      }

      if (shopLightboxClose) {
        shopLightboxClose.addEventListener('click', closeTemplateLightbox);
      }
      if (shopLightboxPrev) {
        shopLightboxPrev.addEventListener('click', () => {
          if (activeTemplateLightboxIndex !== null) {
            renderTemplateLightbox(
              stepLightboxIndex(activeTemplateLightboxIndex, -1, visibleTemplates.length)
            );
          }
        });
      }
      if (shopLightboxNext) {
        shopLightboxNext.addEventListener('click', () => {
          if (activeTemplateLightboxIndex !== null) {
            renderTemplateLightbox(
              stepLightboxIndex(activeTemplateLightboxIndex, 1, visibleTemplates.length)
            );
          }
        });
      }
      if (shopLightboxEl) {
        shopLightboxEl.addEventListener('click', (e) => {
          if (e.target instanceof Element && !e.target.closest('#shop-lightbox-stage')) {
            closeTemplateLightbox();
          }
        });
      }

      window.addEventListener('keydown', (e) => {
        if (activeTemplateLightboxIndex === null) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          closeTemplateLightbox();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          renderTemplateLightbox(
            stepLightboxIndex(activeTemplateLightboxIndex, -1, visibleTemplates.length)
          );
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          renderTemplateLightbox(
            stepLightboxIndex(activeTemplateLightboxIndex, 1, visibleTemplates.length)
          );
        }
      });

      window.addEventListener(
        'resize',
        () => {
          syncShopFilterIndicator(true);
        },
        { passive: true }
      );

      renderReviewsGrid();
      renderTemplatesGrid();

      /* Live Gumroad Rating & Verified Reviews Sync (Polls every 45s + Tab Focus) */
      (() => {
        const GUMROAD_CACHE_KEY = 'jze_gumroad_shop_v5';
        const GUMROAD_CLIENT_CACHE_TTL_MS = 60 * 1000;
        const GUMROAD_POLL_INTERVAL_MS = 45 * 1000;
        let lastAppliedFingerprint = '';
        let lastFetchStartedAt = 0;

        const computePayloadFingerprint = (payload) => {
          if (!payload || typeof payload !== 'object') return '';
          return JSON.stringify({
            gfx: payload.gfxPack || null,
            stats: payload.reviewStats || null,
            reviews: Array.isArray(payload.reviews)
              ? payload.reviews.map((r) => [r.id, r.stars, r.quote, r.author, r.platform || 'Gumroad'])
              : [],
            tpl: payload.templateRatings || {},
          });
        };

        const applyLiveGumroadPayload = (payload) => {
          if (!payload || typeof payload !== 'object') return;
          const nextFingerprint = computePayloadFingerprint(payload);
          if (!nextFingerprint || nextFingerprint === lastAppliedFingerprint) return;
          lastAppliedFingerprint = nextFingerprint;

          if (payload.gfxPack && typeof payload.gfxPack === 'object') {
            const nextRating = Number(payload.gfxPack.rating);
            const nextCount = Number(payload.gfxPack.ratingCount);
            if (Number.isFinite(nextRating) && nextRating > 0) {
              gfxPackData.rating = nextRating;
            }
            if (Number.isFinite(nextCount) && nextCount >= 0) {
              gfxPackData.ratingCount = Math.round(nextCount);
            }
            renderGfxPackRating();
          }

          if (payload.reviewStats && typeof payload.reviewStats === 'object') {
            const stats = payload.reviewStats;
            reviewStatsData = {
              averageRating: Number(stats.averageRating) || reviewStatsData.averageRating,
              totalReviews:
                Number.isFinite(Number(stats.totalReviews)) && Number(stats.totalReviews) >= 0
                  ? Number(stats.totalReviews)
                  : reviewStatsData.totalReviews,
              totalProductsRated:
                Number.isFinite(Number(stats.totalProductsRated)) && Number(stats.totalProductsRated) >= 0
                  ? Number(stats.totalProductsRated)
                  : reviewStatsData.totalProductsRated,
              breakdown: Array.isArray(stats.breakdown)
                ? stats.breakdown
                : reviewStatsData.breakdown,
            };
            renderProofSummary();
          }

          if (Array.isArray(payload.reviews) && payload.reviews.length > 0) {
            const incoming = normalizeShopReviews(payload.reviews, allShopReviews);
            const seenIds = new Set(incoming.map((r) => r.id));
            const extraLegacy = initialLegacyReviews.filter((r) => !seenIds.has(r.id));
            allShopReviews = [...incoming, ...extraLegacy];
            renderReviewsGrid();
          }

          if (payload.templateRatings && typeof payload.templateRatings === 'object') {
            let templatesChanged = false;
            allShopTemplates.forEach((tpl) => {
              const liveTpl = payload.templateRatings[tpl.id];
              if (liveTpl && typeof liveTpl === 'object') {
                const r = Number(liveTpl.rating);
                const c = Number(liveTpl.ratingCount);
                if (Number.isFinite(r) && r > 0 && Number.isFinite(c) && c > 0) {
                  if (tpl.rating !== r || tpl.ratingCount !== Math.round(c)) {
                    tpl.rating = r;
                    tpl.ratingCount = Math.round(c);
                    templatesChanged = true;
                  }
                }
              }
            });
            if (templatesChanged) {
              renderTemplatesGrid();
              if (activeTemplateLightboxIndex !== null) {
                renderTemplateLightbox(activeTemplateLightboxIndex);
              }
            }
          }
        };

        const readCachedGumroad = () => {
          try {
            const raw = localStorage.getItem(GUMROAD_CACHE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed.ts !== 'number' || !parsed.payload) return null;
            if (Date.now() - parsed.ts > GUMROAD_CLIENT_CACHE_TTL_MS) return null;
            return parsed.payload;
          } catch {
            return null;
          }
        };

        const writeCachedGumroad = (payload) => {
          try {
            localStorage.setItem(
              GUMROAD_CACHE_KEY,
              JSON.stringify({ ts: Date.now(), payload })
            );
          } catch {
            // Ignore storage quota or privacy-mode restrictions
          }
        };

        const cachedPayload = readCachedGumroad();
        if (cachedPayload) {
          applyLiveGumroadPayload(cachedPayload);
        }

        const fetchGumroadJsonSafe = async (url, cacheMode = 'no-store') => {
          const controller = typeof AbortController === 'function' ? new AbortController() : null;
          const timerId = controller ? setTimeout(() => controller.abort(), 9500) : null;
          try {
            const res = await fetch(url, {
              cache: cacheMode,
              signal: controller ? controller.signal : undefined,
            });
            if (!res.ok) return null;
            const data = await res.json();
            if (data && typeof data === 'object' && data.reviewStats) {
              return data;
            }
            return null;
          } catch {
            return null;
          } finally {
            if (timerId !== null) clearTimeout(timerId);
          }
        };

        const proto = (window.location && window.location.protocol) || '';
        if (proto === 'file:') return;

        const apiBase = (siteCfg.apiBaseUrl || '').trim().replace(/\/+$/, '');
        const host = (window.location && window.location.hostname) || '';
        const hasBackend =
          Boolean(apiBase) ||
          (!/\.github\.io$/i.test(host) &&
            (host === 'localhost' || host === '127.0.0.1' || /\.run\.app$/i.test(host)));

        const refreshGumroadData = async (force = false) => {
          const now = Date.now();
          if (!force && now - lastFetchStartedAt < 15000) return;
          lastFetchStartedAt = now;

          if (hasBackend) {
            const livePayload = await fetchGumroadJsonSafe(`${apiBase}/api/gumroad-reviews`, 'no-store');
            if (livePayload) {
              applyLiveGumroadPayload(livePayload);
              writeCachedGumroad(livePayload);
              return;
            }
          }

          const snapshotPayload = await fetchGumroadJsonSafe('./shop-reviews.json', 'no-cache');
          if (snapshotPayload) {
            applyLiveGumroadPayload(snapshotPayload);
            writeCachedGumroad(snapshotPayload);
          }
        };

        refreshGumroadData(true);

        if (hasBackend) {
          setInterval(() => {
            if (document.visibilityState === 'visible') {
              refreshGumroadData(true);
            }
          }, GUMROAD_POLL_INTERVAL_MS);

          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
              refreshGumroadData(false);
            }
          });

          window.addEventListener('focus', () => {
            refreshGumroadData(false);
          });
        }
      })();
    }

    /* ----------------------------------------------------------------------
       06. Payment Disclosure Drawer
       ---------------------------------------------------------------------- */
    const paymentToggleBtn = document.getElementById('payment-toggle-btn');
    const paymentDrawer = document.getElementById('payment-drawer');

    if (paymentToggleBtn && paymentDrawer) {
      paymentToggleBtn.addEventListener('click', () => {
        const nextOpen = !paymentDrawer.classList.contains('is-open');
        paymentDrawer.classList.toggle('is-open', nextOpen);
        paymentToggleBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        paymentDrawer.setAttribute('aria-hidden', nextOpen ? 'false' : 'true');
        navFocusSection = null;
        contactFocusIntent = nextOpen ? 'contact' : null;
        syncPageFocus();
      });
    }

    /* ----------------------------------------------------------------------
       07. Commission Inquiry Modal
       ---------------------------------------------------------------------- */
    const inquiryOverlay = document.getElementById('commission-inquiry-overlay');
    const inquiryShell = document.getElementById('inquiry-shell');
    const inquiryCloseBtn = document.getElementById('inquiry-close-btn');
    const inquiryForm = document.getElementById('inquiry-form');
    const pkgContainer = document.getElementById('inquiry-packages');
    const pkgIndicator = document.getElementById('inquiry-pkg-indicator');
    const pkgCards = Array.from(document.querySelectorAll('.inquiry-pkg-card[data-pkg-id]'));
    const bundlePriceEl = document.getElementById('bundle-pkg-price');
    const bundleSubEl = document.getElementById('bundle-pkg-sub');
    const bundleDrawer = document.getElementById('inquiry-bundle-drawer');
    const bundleReadout = document.getElementById('inquiry-bundle-readout');
    const bundleOptions = document.getElementById('inquiry-bundle-options');
    const bundleIndicator = document.getElementById('inquiry-bundle-indicator');
    const bundleBtns = Array.from(document.querySelectorAll('.inquiry-bundle-btn[data-bundle-count]'));
    const cadenceDrawer = document.getElementById('inquiry-cadence-drawer');
    const cadenceOptions = document.getElementById('inquiry-cadence-options');
    const cadenceIndicator = document.getElementById('inquiry-cadence-indicator');
    const cadenceBtns = Array.from(document.querySelectorAll('.inquiry-cadence-btn[data-cadence]'));
    const customCadenceDrawer = document.getElementById('inquiry-custom-cadence-drawer');
    const customCadenceInput = document.getElementById('inquiry-custom-cadence-input');

    const ndaCard = document.getElementById('inquiry-nda-card');
    const ndaSubEl = document.getElementById('inquiry-nda-sub');
    const ndaToggleBtn = document.getElementById('inquiry-nda-toggle');
    const ndaDrawer = document.getElementById('inquiry-nda-drawer');
    const ndaTypeIndicator = document.getElementById('inquiry-nda-type-indicator');
    const ndaTypeBtns = Array.from(
      document.querySelectorAll('.inquiry-segment-btn[data-nda-type]')
    );
    const ndaTypeHintEl = document.getElementById('inquiry-nda-type-hint');
    const ndaUploadBox = document.getElementById('inquiry-nda-upload-box');
    const ndaFileInput = document.getElementById('inquiry-nda-file-input');
    const ndaEmptyCopy = document.getElementById('inquiry-nda-empty-copy');
    const ndaChipEl = document.getElementById('inquiry-nda-chip');
    const ndaBadgeEl = document.getElementById('inquiry-nda-badge');
    const ndaFileNameEl = document.getElementById('inquiry-nda-file-name');
    const ndaFileStateEl = document.getElementById('inquiry-nda-file-state');
    const ndaRemoveBtn = document.getElementById('inquiry-nda-remove-btn');
    const ndaUploadBtn = document.getElementById('inquiry-nda-upload-btn');
    const ndaErrorEl = document.getElementById('inquiry-nda-error');

    const sliderBox = document.getElementById('inquiry-slider-box');
    const sliderLabelEl = document.getElementById('inquiry-budget-label');
    const rushNoteEl = document.getElementById('inquiry-rush-note');
    const budgetReadoutEl = document.getElementById('inquiry-budget-readout');
    const sliderEl = document.getElementById('inquiry-budget-slider');
    const rangeFillEl = document.getElementById('inquiry-range-fill');
    const rangeThumbEl = document.getElementById('inquiry-range-thumb');
    const budgetMinLabelEl = document.getElementById('inquiry-budget-min-label');
    const budgetMaxLabelEl = document.getElementById('inquiry-budget-max-label');

    const paymentMethodIndicator = document.getElementById('inquiry-payment-method-indicator');
    const paymentMethodBtns = Array.from(
      document.querySelectorAll('.inquiry-segment-btn[data-payment-method]')
    );
    const paymentTermsIndicator = document.getElementById('inquiry-payment-terms-indicator');
    const paymentTermsBtns = Array.from(
      document.querySelectorAll('.inquiry-segment-btn[data-payment-terms]')
    );

    const channelTurnaroundGrid = document.getElementById('inquiry-channel-turnaround-grid');
    const turnaroundField = document.getElementById('inquiry-turnaround-field');
    const channelInput = document.getElementById('inquiry-channel-input');
    const channelErrorEl = document.getElementById('inquiry-channel-error');
    const videoTitleInput = document.getElementById('inquiry-video-title-input');
    const videoTitleErrorEl = document.getElementById('inquiry-video-title-error');
    const descriptionInput = document.getElementById('inquiry-description-input');
    const descriptionErrorEl = document.getElementById('inquiry-description-error');

    const turnaroundWrap = document.getElementById('inquiry-turnaround-wrap');
    const turnaroundTrigger = document.getElementById('inquiry-turnaround-trigger');
    const turnaroundValueEl = document.getElementById('inquiry-turnaround-value');
    const turnaroundMenu = document.getElementById('inquiry-turnaround-listbox');
    let turnaroundOpts = Array.from(
      document.querySelectorAll('.inquiry-dropdown-option[data-turnaround-choice]')
    );

    const dropzoneEl = document.getElementById('inquiry-dropzone');
    const fileInputEl = document.getElementById('inquiry-file-upload');
    const browseFilesBtn = document.getElementById('inquiry-browse-btn');
    const attachmentsContainer = document.getElementById('inquiry-attachments');

    const mcLabelEl = document.getElementById('inquiry-mc-label');
    const mcTabIndicator = document.getElementById('inquiry-skin-tab-indicator');
    const mcTabBtns = Array.from(document.querySelectorAll('.inquiry-skin-tab[data-mc-tab]'));
    const mcRowUsername = document.getElementById('inquiry-mc-row-username');
    const mcRowUpload = document.getElementById('inquiry-mc-row-upload');
    const mcUsernameInput = document.getElementById('inquiry-mc-username-input');
    const mcPreviewEl = document.getElementById('inquiry-mc-preview');
    const mcAvatarEl = document.getElementById('inquiry-mc-avatar');
    const mcPreviewNameEl = document.getElementById('inquiry-mc-preview-name');
    const mcPreviewStateEl = document.getElementById('inquiry-mc-preview-state');
    const mcSkinInput = document.getElementById('inquiry-mc-skin-upload');
    const mcUploadBtn = document.getElementById('inquiry-mc-upload-btn');
    const mcUploadChip = document.getElementById('inquiry-mc-upload-chip');
    const mcUploadImg = document.getElementById('inquiry-mc-upload-img');
    const mcUploadName = document.getElementById('inquiry-mc-upload-name');
    const mcUploadState = document.getElementById('inquiry-mc-upload-state');
    const mcUploadRemove = document.getElementById('inquiry-mc-upload-remove');

    const statusEl = document.getElementById('inquiry-status');
    const fallbackWrapEl = document.getElementById('inquiry-fallback-wrap');
    const fallbackTextareaEl = document.getElementById('inquiry-fallback-brief');
    const copyBriefBtn = document.getElementById('inquiry-copy-btn');
    const sendDiscordBtn = document.getElementById('inquiry-send-discord-btn');
    const isEditsInquiryMode = Boolean(
      inquiryOverlay && inquiryOverlay.getAttribute('data-inquiry-mode') === 'edits'
    );
    const editFormatOptions = document.getElementById('inquiry-edit-format-options');
    const editFormatIndicator = document.getElementById('inquiry-format-indicator');
    const editFormatBtns = Array.from(
      document.querySelectorAll('.inquiry-format-btn[data-edit-format]')
    );

    let inquiryTriggerEl = null;
    let closeModalTimer = null;
    let packageId = 'single';
    let bundleCount = BUNDLE_DEFAULT_COUNT;
    let retainerCadence = isEditsInquiryMode
      ? 'Weekly (4 edits / mo)'
      : 'Weekly (4 thumbnails / mo)';
    let editFormat = 'Long-Form';
    let hasUserAdjustedEditsBudget = false;
    let budget = isEditsInquiryMode
      ? getEditFormatOption(editFormat).defaultBudget
      : getPackageOption('single').defaultBudget;
    let currentPct = isEditsInquiryMode
      ? getEditBudgetProgressPercent(editFormat, budget)
      : getBudgetProgressPercent('single', budget, bundleCount);
    let targetPct = currentPct;
    let displayBudget = budget;
    let sliderAnimId = null;
    let isSliderDragging = false;
    let budgetHintDelayTimer = null;
    let budgetHintFadeTimer = null;
    let budgetHintAnimId = null;
    let paymentMethod = 'Wise';
    let paymentTerms = 'Full Upfront';
    let turnaround = isEditsInquiryMode
      ? getEditTurnaroundOptions(editFormat)[0].value
      : TURNAROUND_CHOICES[0];
    let isTurnaroundOpen = false;
    let mcMode = 'username';
    let mcLookupState = 'idle';
    let mcResolvedSkin = null;
    let mcLookupTimer = null;
    let ndaRequired = false;
    let ndaType = 'embargo';
    let ndaFile = null;
    let ndaUploadPromise = null;

    const customFormatDrawer = document.getElementById('inquiry-custom-format-drawer');
    const customFormatInput = document.getElementById('inquiry-custom-format-input');

    function isNdaApplicable() {
      if (!ndaCard) return false;
      if (isEditsInquiryMode) return true;
      return getPackageOption(packageId, bundleCount).isMonthly;
    }

    function isNdaActive() {
      return isNdaApplicable() && ndaRequired;
    }

    function getActiveBudgetBounds() {
      if (isEditsInquiryMode) {
        const spec = getEditFormatOption(editFormat);
        return {
          minBudget: spec.minBudget,
          maxBudget: spec.maxBudget,
          isMonthly: false,
        };
      }
      const pkg = getPackageOption(packageId, bundleCount);
      return {
        minBudget: pkg.minBudget,
        maxBudget: pkg.maxBudget,
        isMonthly: pkg.isMonthly,
      };
    }

    function getActiveTurnaroundOptions() {
      return isEditsInquiryMode
        ? getEditTurnaroundOptions(editFormat)
        : getTurnaroundOptionsForPackage(packageId);
    }

    function getActiveRushFee() {
      return isEditsInquiryMode
        ? getEditTurnaroundRushFee(editFormat, turnaround)
        : getTurnaroundRushFee(packageId, turnaround);
    }

    function clampActiveBudget(val) {
      return isEditsInquiryMode
        ? clampBudgetForEditFormat(editFormat, val)
        : clampBudgetForPackage(packageId, val, bundleCount);
    }

    function formatActiveBudget(val, rushFee) {
      return isEditsInquiryMode
        ? formatEditBudgetLabel(editFormat, val, rushFee)
        : formatBudgetLabel(packageId, val, bundleCount, rushFee);
    }

    function getActiveProgressPercent(val) {
      return isEditsInquiryMode
        ? getEditBudgetProgressPercent(editFormat, val)
        : getBudgetProgressPercent(packageId, val, bundleCount);
    }

    function budgetFromActiveRatio(ratio) {
      return isEditsInquiryMode
        ? editBudgetFromProgressRatio(editFormat, ratio)
        : budgetFromProgressRatio(packageId, ratio, bundleCount);
    }

    setActiveEditFormat = (nextFormat) => {
      if (!editFormatBtns.length) return;
      const rawTarget = String(nextFormat || '').trim() || 'Long-Form';
      const exactMatch = editFormatBtns.find(
        (b) => (b.getAttribute('data-edit-format') || '').toLowerCase() === rawTarget.toLowerCase()
      );
      const otherBtn = editFormatBtns.find(
        (b) => (b.getAttribute('data-edit-format') || '').toLowerCase() === 'other'
      );
      const matchBtn = exactMatch || otherBtn || editFormatBtns[0];
      editFormat = matchBtn.getAttribute('data-edit-format') || 'Long-Form';
      editFormatBtns.forEach((b) => {
        const active = b === matchBtn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      const isOther = editFormat.toLowerCase() === 'other';
      if (customFormatDrawer) {
        customFormatDrawer.classList.toggle('is-open', isOther);
        customFormatDrawer.setAttribute('aria-hidden', isOther ? 'false' : 'true');
      }
      if (customFormatInput) {
        customFormatInput.tabIndex = isOther ? 0 : -1;
        if (!exactMatch && isOther && rawTarget.toLowerCase() !== 'other') {
          customFormatInput.value = rawTarget;
        }
      }

      if (isEditsInquiryMode) {
        const spec = getEditFormatOption(editFormat);
        budget = hasUserAdjustedEditsBudget
          ? clampBudgetForEditFormat(editFormat, budget)
          : spec.defaultBudget;
        if (typeof renderTurnaroundOptionsForEditFormat === 'function') {
          renderTurnaroundOptionsForEditFormat(editFormat);
        }
        if (typeof syncInquiryPackageUI === 'function') {
          syncInquiryPackageUI();
        }
        if (typeof springSliderTo === 'function') {
          springSliderTo(getActiveProgressPercent(budget));
        }
      }
      syncInquiryIndicators();
    };

    editFormatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-edit-format') || 'Long-Form';
        setActiveEditFormat(chosen);
        if (chosen.toLowerCase() === 'other' && customFormatInput) {
          setTimeout(() => customFormatInput.focus({ preventScroll: true }), 80);
        }
      });
    });
    let mcLookupController = null;
    let mcSkinUpload = null;
    const attachments = [];
    const uploadPromises = new Map();
    let mcSkinUploadPromise = null;

    function setInquiryStatus(msg, tone) {
      if (!statusEl) return;
      if (!msg) {
        statusEl.hidden = true;
        statusEl.textContent = '';
        statusEl.className = 'inquiry-status';
        return;
      }
      statusEl.hidden = false;
      statusEl.textContent = msg;
      statusEl.className = `inquiry-status${tone === 'error' ? ' is-error' : tone === 'info' ? ' is-info' : ''}`;
    }

    function positionIndicator(indicatorEl, targetBtn) {
      if (!indicatorEl || !targetBtn) return;
      if (!targetBtn.offsetWidth || !targetBtn.offsetHeight) {
        indicatorEl.hidden = true;
        return;
      }
      const wasHidden = indicatorEl.hidden || !indicatorEl.style.width;
      if (wasHidden) {
        indicatorEl.style.transition = 'none';
      }
      indicatorEl.hidden = false;
      indicatorEl.style.width = `${targetBtn.offsetWidth}px`;
      indicatorEl.style.height = `${targetBtn.offsetHeight}px`;
      indicatorEl.style.transform = `translate3d(${targetBtn.offsetLeft}px, ${targetBtn.offsetTop}px, 0)`;
      if (wasHidden) {
        void indicatorEl.offsetWidth;
        indicatorEl.style.transition = '';
      }
    }

    function syncInquiryIndicators() {
      const selectedPkgBtn = pkgCards.find((btn) => btn.getAttribute('data-pkg-id') === packageId);
      positionIndicator(pkgIndicator, selectedPkgBtn);

      if (packageId === 'bundle') {
        const selectedBundleBtn = bundleBtns.find(
          (btn) => Number(btn.getAttribute('data-bundle-count')) === bundleCount
        );
        positionIndicator(bundleIndicator, selectedBundleBtn);
      } else if (bundleIndicator) {
        bundleIndicator.hidden = true;
      }

      if (packageId === 'retainer') {
        const selectedCadenceBtn = cadenceBtns.find(
          (btn) => btn.getAttribute('data-cadence') === retainerCadence
        );
        positionIndicator(cadenceIndicator, selectedCadenceBtn);
      } else if (cadenceIndicator) {
        cadenceIndicator.hidden = true;
      }

      if (editFormatIndicator && editFormatBtns.length) {
        const selectedFormatBtn = editFormatBtns.find(
          (btn) => (btn.getAttribute('data-edit-format') || '').toLowerCase() === editFormat.toLowerCase()
        );
        positionIndicator(editFormatIndicator, selectedFormatBtn);
      }
    }

    function renderBudgetSliderVisual() {
      const rushFee = getActiveRushFee();
      const clampedPct = Math.max(0, Math.min(100, currentPct));
      if (rangeFillEl) rangeFillEl.style.width = `${clampedPct}%`;
      if (rangeThumbEl) rangeThumbEl.style.left = `${clampedPct}%`;
      if (rushNoteEl) {
        rushNoteEl.hidden = rushFee <= 0;
        if (rushFee > 0) rushNoteEl.textContent = `+$${rushFee} rush`;
      }
      if (budgetReadoutEl) {
        budgetReadoutEl.textContent = formatActiveBudget(
          clampActiveBudget(displayBudget),
          rushFee
        );
      }
      if (sliderEl) {
        const bounds = getActiveBudgetBounds();
        const clampedVal = clampActiveBudget(budget);
        const totalMin = bounds.minBudget + rushFee;
        const totalMax = bounds.maxBudget + rushFee;
        const totalNow = clampedVal + rushFee;
        sliderEl.setAttribute('aria-valuemin', String(totalMin));
        sliderEl.setAttribute('aria-valuemax', String(totalMax));
        sliderEl.setAttribute('aria-valuenow', String(totalNow));
        sliderEl.setAttribute(
          'aria-valuetext',
          formatActiveBudget(clampedVal, rushFee)
        );
      }
    }

    function syncBudgetScaleLabels() {
      const bounds = getActiveBudgetBounds();
      const rushFee = getActiveRushFee();
      if (sliderLabelEl) {
        sliderLabelEl.textContent = bounds.isMonthly
          ? 'Monthly Retainer Budget'
          : 'Estimated Budget';
      }
      if (budgetMinLabelEl) {
        budgetMinLabelEl.textContent = `$${(bounds.minBudget + rushFee).toLocaleString('en-US')}${bounds.isMonthly ? ' / mo' : ''}`;
      }
      if (budgetMaxLabelEl) {
        budgetMaxLabelEl.textContent = `$${(bounds.maxBudget + rushFee).toLocaleString('en-US')}+${bounds.isMonthly ? ' / mo' : ''}`;
      }
    }

    let sliderLastMs = 0;

    function stopBudgetHintDemo(options = {}) {
      const { restore = false } = options;
      if (budgetHintDelayTimer !== null) {
        clearTimeout(budgetHintDelayTimer);
        budgetHintDelayTimer = null;
      }
      if (budgetHintFadeTimer !== null) {
        clearTimeout(budgetHintFadeTimer);
        budgetHintFadeTimer = null;
      }
      if (budgetHintAnimId !== null) {
        cancelAnimationFrame(budgetHintAnimId);
        budgetHintAnimId = null;
      }
      if (sliderBox) sliderBox.classList.remove('is-hinting');
      if (restore) {
        currentPct = getActiveProgressPercent(budget);
        targetPct = currentPct;
        displayBudget = budget;
        renderBudgetSliderVisual();
      }
    }

    function startBudgetHintDemo() {
      stopBudgetHintDemo({ restore: false });
      if (prefersReducedMotion || !sliderBox || !sliderEl) return;

      budgetHintDelayTimer = setTimeout(() => {
        budgetHintDelayTimer = null;
        if (!isInquiryOpen || isSliderDragging) return;

        if (sliderAnimId !== null) {
          cancelAnimationFrame(sliderAnimId);
          sliderAnimId = null;
        }

        const basePct = getActiveProgressPercent(budget);
        const rightPct = Math.min(92, Math.max(basePct + 24, 34));
        const leftPct = Math.max(1.5, basePct - Math.min(6, basePct * 0.55));
        const slideDurationMs = 2400;
        const fadeOutDelayMs = 2850;
        const easeInOutCubic = (t) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        sliderBox.classList.add('is-hinting');
        const startMs = performance.now();

        const tickDemo = (now) => {
          if (!isInquiryOpen || isSliderDragging) {
            budgetHintAnimId = null;
            return;
          }
          const elapsed = now - startMs;
          const progress = Math.min(1, Math.max(0, elapsed / slideDurationMs));

          let nextPct = basePct;
          if (progress < 0.42) {
            const p = easeInOutCubic(progress / 0.42);
            nextPct = basePct + (rightPct - basePct) * p;
          } else if (progress < 0.78) {
            const p = easeInOutCubic((progress - 0.42) / 0.36);
            nextPct = rightPct + (leftPct - rightPct) * p;
          } else {
            const p = easeInOutCubic((progress - 0.78) / 0.22);
            nextPct = leftPct + (basePct - leftPct) * p;
          }

          currentPct = nextPct;
          targetPct = nextPct;
          displayBudget = budgetFromActiveRatio(nextPct / 100);
          renderBudgetSliderVisual();

          if (progress < 1) {
            budgetHintAnimId = requestAnimationFrame(tickDemo);
          } else {
            budgetHintAnimId = null;
            currentPct = basePct;
            targetPct = basePct;
            displayBudget = budget;
            renderBudgetSliderVisual();
          }
        };

        budgetHintAnimId = requestAnimationFrame(tickDemo);
        budgetHintFadeTimer = setTimeout(() => {
          budgetHintFadeTimer = null;
          if (sliderBox) sliderBox.classList.remove('is-hinting');
        }, fadeOutDelayMs);
      }, 380);
    }

    function springSliderTo(nextPct) {
      stopBudgetHintDemo({ restore: false });
      targetPct = Math.min(100, Math.max(0, Number.isFinite(nextPct) ? nextPct : 0));
      if (prefersReducedMotion) {
        if (sliderAnimId !== null) {
          cancelAnimationFrame(sliderAnimId);
          sliderAnimId = null;
        }
        currentPct = targetPct;
        displayBudget = budget;
        renderBudgetSliderVisual();
        return;
      }
      if (sliderAnimId !== null) return;

      sliderLastMs = performance.now();
      const tickSlider = (now) => {
        const dt = Math.min(0.08, Math.max(0.008, (now - sliderLastMs) / 1000));
        sliderLastMs = now;
        const delta = targetPct - currentPct;
        if (Math.abs(delta) <= 0.08) {
          currentPct = targetPct;
          displayBudget = budget;
          renderBudgetSliderVisual();
          sliderAnimId = null;
          return;
        }
        const rate = isSliderDragging ? 32 : 18;
        const alpha = 1 - Math.exp(-rate * dt);
        currentPct += delta * alpha;
        displayBudget = budgetFromActiveRatio(currentPct / 100);
        renderBudgetSliderVisual();
        sliderAnimId = requestAnimationFrame(tickSlider);
      };
      sliderAnimId = requestAnimationFrame(tickSlider);
    }

    function syncInquiryPackageUI() {
      const activePkg = getPackageOption(packageId, bundleCount);
      if (bundlePriceEl) bundlePriceEl.textContent = getPackageOption('bundle', bundleCount).priceTag;
      if (bundleSubEl) {
        bundleSubEl.textContent = isEditsInquiryMode
          ? `${bundleCount} edits · Priority queue · Consistent pacing`
          : getPackageOption('bundle', bundleCount).subtitle;
      }

      pkgCards.forEach((btn) => {
        const selected = btn.getAttribute('data-pkg-id') === packageId;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });

      if (bundleDrawer) {
        const isBundle = packageId === 'bundle';
        bundleDrawer.classList.toggle('is-open', isBundle);
        bundleDrawer.setAttribute('aria-hidden', isBundle ? 'false' : 'true');
        bundleBtns.forEach((btn) => {
          btn.tabIndex = isBundle ? 0 : -1;
          const active = Number(btn.getAttribute('data-bundle-count')) === bundleCount;
          btn.classList.toggle('is-selected', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
      if (bundleReadout) {
        bundleReadout.textContent = `${bundleCount} ${isEditsInquiryMode ? 'edits' : 'thumbnails'}`;
      }

      if (cadenceDrawer) {
        const isRetainer = activePkg.isMonthly;
        cadenceDrawer.classList.toggle('is-open', isRetainer);
        cadenceDrawer.setAttribute('aria-hidden', isRetainer ? 'false' : 'true');
        cadenceBtns.forEach((btn) => {
          btn.tabIndex = isRetainer ? 0 : -1;
          const active = btn.getAttribute('data-cadence') === retainerCadence;
          btn.classList.toggle('is-selected', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (customCadenceDrawer) {
          const isCustom = retainerCadence === 'Custom';
          customCadenceDrawer.classList.toggle('is-open', isCustom);
          customCadenceDrawer.setAttribute('aria-hidden', isCustom ? 'false' : 'true');
          if (customCadenceInput) {
            customCadenceInput.tabIndex = isRetainer && isCustom ? 0 : -1;
          }
        }
      }

      if (channelTurnaroundGrid) {
        channelTurnaroundGrid.classList.toggle('is-single-col', activePkg.isMonthly);
      }
      if (turnaroundField) {
        turnaroundField.hidden = activePkg.isMonthly;
      }

      syncNdaUI();
      syncBudgetScaleLabels();
      renderBudgetSliderVisual();
      requestAnimationFrame(syncInquiryIndicators);
    }

    function syncNdaUI() {
      const applicable = isNdaApplicable();
      const active = applicable && ndaRequired;
      if (ndaCard) {
        ndaCard.classList.toggle('is-active', active);
      }
      if (ndaToggleBtn) {
        ndaToggleBtn.setAttribute('aria-checked', ndaRequired ? 'true' : 'false');
        ndaToggleBtn.tabIndex = applicable ? 0 : -1;
      }
      if (ndaSubEl) {
        ndaSubEl.textContent = ndaRequired
          ? 'NDA required · Select terms and attach your NDA document below'
          : isEditsInquiryMode
            ? 'Optional · Upload an NDA if your edit & footage are confidential'
            : 'Optional · Upload an NDA if this retainer is confidential';
      }
      if (ndaDrawer) {
        ndaDrawer.classList.toggle('is-open', ndaRequired);
        ndaDrawer.setAttribute('aria-hidden', active ? 'false' : 'true');
      }
      ndaTypeBtns.forEach((btn) => {
        const selected = btn.getAttribute('data-nda-type') === ndaType;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        btn.tabIndex = active ? 0 : -1;
      });
      if (ndaTypeIndicator) {
        ndaTypeIndicator.classList.toggle('is-second', ndaType === 'strict');
      }
      if (ndaTypeHintEl) {
        ndaTypeHintEl.textContent = getNdaTypeSpec(ndaType).hint;
      }
      if (ndaUploadBtn) {
        ndaUploadBtn.tabIndex = active ? 0 : -1;
        ndaUploadBtn.textContent = ndaFile ? 'Replace NDA' : 'Upload NDA';
      }
      if (ndaRemoveBtn) {
        ndaRemoveBtn.tabIndex = active && ndaFile ? 0 : -1;
      }
      if (ndaEmptyCopy) {
        ndaEmptyCopy.hidden = Boolean(ndaFile);
      }
      if (ndaChipEl) {
        ndaChipEl.hidden = !ndaFile;
      }
      if (ndaFile) {
        if (ndaBadgeEl) ndaBadgeEl.textContent = getNdaBadgeLabel(ndaFile.name);
        if (ndaFileNameEl) ndaFileNameEl.textContent = ndaFile.name;
        if (ndaFileStateEl) {
          ndaFileStateEl.className = `inquiry-attachment-size${ndaFile.uploadStatus === 'ready' ? ' is-ready' : ''}`;
          const label =
            ndaFile.uploadStatus === 'uploading'
              ? 'Uploading…'
              : ndaFile.uploadStatus === 'ready'
                ? 'Ready'
                : 'Attach in Discord DM';
          ndaFileStateEl.textContent = `${ndaFile.sizeLabel} · ${label}`;
        }
      }
      if (!active && ndaUploadBox) {
        ndaUploadBox.classList.remove('has-error');
      }
      if (!active && ndaErrorEl) {
        ndaErrorEl.hidden = true;
      }
    }

    const inquiryScrollState = {
      currentY: 0,
      targetY: 0,
      damping: 5.2,
      snapThreshold: 0.2,
      rafId: null,
      lastTimestamp: 0,
      lastAppliedY: 0,
    };

    function getInquiryMaxScrollY() {
      if (!inquiryOverlay) return 0;
      return Math.max(0, inquiryOverlay.scrollHeight - inquiryOverlay.clientHeight);
    }

    function stopInquirySmoothScroll() {
      if (inquiryScrollState.rafId !== null) {
        cancelAnimationFrame(inquiryScrollState.rafId);
        inquiryScrollState.rafId = null;
      }
      inquiryScrollState.lastTimestamp = 0;
    }

    function syncInquirySmoothScrollPosition() {
      if (!inquiryOverlay) return;
      const y = inquiryOverlay.scrollTop || 0;
      inquiryScrollState.currentY = y;
      inquiryScrollState.targetY = y;
      inquiryScrollState.lastAppliedY = y;
    }

    function tickInquirySmoothScroll(now) {
      if (!inquiryOverlay || !isInquiryOpen) {
        stopInquirySmoothScroll();
        return;
      }
      const dtSeconds = inquiryScrollState.lastTimestamp
        ? Math.min((now - inquiryScrollState.lastTimestamp) / 1000, 0.05)
        : 1 / 60;
      inquiryScrollState.lastTimestamp = now;

      const maxY = getInquiryMaxScrollY();
      const result = stepSmoothScroll(
        {
          currentY: inquiryScrollState.currentY,
          targetY: inquiryScrollState.targetY,
          minY: 0,
          maxY,
          damping: inquiryScrollState.damping,
          snapThreshold: inquiryScrollState.snapThreshold,
        },
        dtSeconds
      );

      inquiryScrollState.currentY = result.nextY;
      inquiryScrollState.targetY = result.targetY;
      inquiryScrollState.lastAppliedY = result.nextY;
      inquiryOverlay.scrollTop = result.nextY;

      if (result.settled) {
        stopInquirySmoothScroll();
        return;
      }

      inquiryScrollState.rafId = requestAnimationFrame(tickInquirySmoothScroll);
    }

    function startInquirySmoothScroll() {
      if (inquiryScrollState.rafId !== null) return;
      inquiryScrollState.lastTimestamp = 0;
      inquiryScrollState.rafId = requestAnimationFrame(tickInquirySmoothScroll);
    }

    function shouldLetInnerInquiryElementScroll(target, overlayEl, deltaY) {
      if (!target || !overlayEl || deltaY === 0) return false;
      let el = target.nodeType === 1 ? target : target.parentElement;
      while (el && el !== overlayEl) {
        if (el.scrollHeight > el.clientHeight + 1) {
          const style = window.getComputedStyle ? window.getComputedStyle(el) : null;
          const overflowY = style ? style.overflowY : '';
          if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') {
            const atTop = el.scrollTop <= 0;
            const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
            if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
              return true;
            }
          }
        }
        el = el.parentElement;
      }
      return false;
    }

    if (inquiryOverlay && !prefersReducedMotion) {
      inquiryOverlay.addEventListener(
        'wheel',
        (e) => {
          if (!isInquiryOpen || e.ctrlKey) return;
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaY) < 1) return;

          const delta = normalizeWheelDelta(
            e.deltaY,
            e.deltaMode,
            inquiryOverlay.clientHeight || window.innerHeight
          );
          if (delta === 0) return;
          if (shouldLetInnerInquiryElementScroll(e.target, inquiryOverlay, delta)) return;

          const maxY = getInquiryMaxScrollY();
          if (maxY <= 0) return;
          e.preventDefault();

          if (inquiryScrollState.rafId === null) {
            syncInquirySmoothScrollPosition();
          }
          inquiryScrollState.targetY = clampTarget(inquiryScrollState.targetY + delta, 0, maxY);
          startInquirySmoothScroll();
        },
        { passive: false }
      );

      inquiryOverlay.addEventListener(
        'scroll',
        () => {
          const currentTop = inquiryOverlay.scrollTop || 0;
          if (Math.abs(currentTop - inquiryScrollState.lastAppliedY) > 2) {
            stopInquirySmoothScroll();
            syncInquirySmoothScrollPosition();
          }
        },
        { passive: true }
      );

      inquiryOverlay.addEventListener(
        'touchstart',
        () => {
          stopInquirySmoothScroll();
          syncInquirySmoothScrollPosition();
        },
        { passive: true }
      );
    }

    function openCommissionInquiry(triggerEl) {
      if (!inquiryOverlay) return;
      if (closeModalTimer !== null) {
        clearTimeout(closeModalTimer);
        closeModalTimer = null;
      }
      if (triggerEl) inquiryTriggerEl = triggerEl;
      isInquiryOpen = true;
      document.body.classList.add('is-inquiry-open');
      inquiryOverlay.hidden = false;
      stopInquirySmoothScroll();
      syncInquirySmoothScrollPosition();
      syncInquiryIndicators();
      if (contactDiscordBtn) contactDiscordBtn.setAttribute('aria-expanded', 'true');
      if (stickyCtaBtn) stickyCtaBtn.setAttribute('aria-expanded', 'true');
      syncStickyCta();
      syncAllLoops();

      if (prefersReducedMotion) {
        inquiryOverlay.classList.add('is-visible');
        syncInquiryIndicators();
      } else {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (inquiryOverlay) inquiryOverlay.classList.add('is-visible');
            syncInquiryIndicators();
          });
        });
        startBudgetHintDemo();
      }
    }

    function closeCommissionInquiry() {
      if (!inquiryOverlay || !isInquiryOpen) return;
      stopInquirySmoothScroll();
      stopBudgetHintDemo({ restore: true });
      isInquiryOpen = false;
      isTurnaroundOpen = false;
      if (turnaroundWrap) turnaroundWrap.classList.remove('is-open');
      if (turnaroundTrigger) {
        turnaroundTrigger.classList.remove('is-open');
        turnaroundTrigger.setAttribute('aria-expanded', 'false');
      }
      if (turnaroundMenu) {
        turnaroundMenu.classList.remove('is-open');
        turnaroundMenu.setAttribute('aria-hidden', 'true');
      }
      inquiryOverlay.classList.remove('is-visible');
      document.body.classList.remove('is-inquiry-open');
      if (contactDiscordBtn) contactDiscordBtn.setAttribute('aria-expanded', 'false');
      if (stickyCtaBtn) stickyCtaBtn.setAttribute('aria-expanded', 'false');
      syncStickyCta();
      syncAllLoops();

      const finishClose = () => {
        if (!isInquiryOpen && inquiryOverlay) {
          inquiryOverlay.hidden = true;
        }
        const restoreEl =
          inquiryTriggerEl &&
          inquiryTriggerEl.isConnected &&
          inquiryTriggerEl.tabIndex !== -1 &&
          inquiryTriggerEl.getAttribute('aria-hidden') !== 'true'
            ? inquiryTriggerEl
            : contactDiscordBtn;
        if (restoreEl && restoreEl.focus) {
          restoreEl.focus({ preventScroll: true });
        }
      };

      if (prefersReducedMotion) {
        finishClose();
      } else {
        closeModalTimer = setTimeout(finishClose, 340);
      }
    }

    if (contactDiscordBtn) {
      contactDiscordBtn.addEventListener('click', () => openCommissionInquiry(contactDiscordBtn));
    }
    if (stickyCtaBtn) {
      stickyCtaBtn.addEventListener('click', () => openCommissionInquiry(stickyCtaBtn));
    }
    if (inquiryCloseBtn) {
      inquiryCloseBtn.addEventListener('click', closeCommissionInquiry);
    }
    if (inquiryShell) {
      inquiryShell.addEventListener('click', (e) => {
        if (e.target === inquiryShell) closeCommissionInquiry();
      });
    }

    // Turnaround Select Dropdown (Dynamic per package + +$10 Rush Fee)
    function setTurnaroundChoice(nextChoice) {
      turnaround = nextChoice;
      if (turnaroundValueEl) turnaroundValueEl.textContent = nextChoice;
      turnaroundOpts.forEach((opt) => {
        const selected = opt.getAttribute('data-turnaround-choice') === nextChoice;
        opt.classList.toggle('is-selected', selected);
        opt.setAttribute('aria-selected', selected ? 'true' : 'false');
        const check = opt.querySelector('.inquiry-dropdown-check');
        if (check) check.hidden = !selected;
      });
      syncBudgetScaleLabels();
      renderBudgetSliderVisual();
    }

    function setTurnaroundOpen(nextOpen) {
      isTurnaroundOpen = Boolean(nextOpen);
      if (turnaroundWrap) turnaroundWrap.classList.toggle('is-open', isTurnaroundOpen);
      if (turnaroundTrigger) {
        turnaroundTrigger.classList.toggle('is-open', isTurnaroundOpen);
        turnaroundTrigger.setAttribute('aria-expanded', isTurnaroundOpen ? 'true' : 'false');
      }
      if (turnaroundMenu) {
        turnaroundMenu.classList.toggle('is-open', isTurnaroundOpen);
        turnaroundMenu.setAttribute('aria-hidden', isTurnaroundOpen ? 'false' : 'true');
      }
      turnaroundOpts.forEach((opt) => {
        opt.tabIndex = isTurnaroundOpen ? 0 : -1;
      });
    }

    function renderTurnaroundMenu(options, preserveTier) {
      if (!turnaroundMenu || options.length === 0) {
        turnaround = '';
        setTurnaroundOpen(false);
        return;
      }

      const validValues = options.map((o) => o.value);
      let nextChoice = validValues.includes(turnaround) ? turnaround : options[0].value;
      if (preserveTier && !validValues.includes(turnaround)) {
        if (/rush/i.test(turnaround)) {
          nextChoice = (options.find((o) => o.rushFee > 0) || options[0]).value;
        } else if (/flexible/i.test(turnaround)) {
          nextChoice = (options.find((o) => /flexible/i.test(o.value)) || options[0]).value;
        }
      }
      turnaround = nextChoice;
      if (turnaroundValueEl) turnaroundValueEl.textContent = nextChoice;

      const frag = document.createDocumentFragment();
      options.forEach((opt) => {
        const selected = opt.value === nextChoice;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', selected ? 'true' : 'false');
        btn.tabIndex = isTurnaroundOpen ? 0 : -1;
        btn.className = `inquiry-dropdown-option${selected ? ' is-selected' : ''}`;
        btn.setAttribute('data-turnaround-choice', opt.value);

        const labelSpan = document.createElement('span');
        labelSpan.className = 'inquiry-dropdown-option-label';
        labelSpan.textContent = opt.label;
        btn.appendChild(labelSpan);

        const checkSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        checkSvg.setAttribute('class', 'inquiry-dropdown-check');
        checkSvg.setAttribute('width', '13');
        checkSvg.setAttribute('height', '13');
        checkSvg.setAttribute('viewBox', '0 0 24 24');
        checkSvg.setAttribute('fill', 'none');
        checkSvg.setAttribute('stroke', 'currentColor');
        checkSvg.setAttribute('stroke-width', '2.4');
        checkSvg.setAttribute('stroke-linecap', 'round');
        checkSvg.setAttribute('stroke-linejoin', 'round');
        checkSvg.setAttribute('aria-hidden', 'true');
        if (!selected) checkSvg.hidden = true;
        const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        poly.setAttribute('points', '20 6 9 17 4 12');
        checkSvg.appendChild(poly);
        btn.appendChild(checkSvg);

        btn.addEventListener('click', () => {
          setTurnaroundChoice(opt.value);
          setTurnaroundOpen(false);
          if (turnaroundTrigger) turnaroundTrigger.focus({ preventScroll: true });
        });
        frag.appendChild(btn);
      });

      turnaroundMenu.replaceChildren(frag);
      turnaroundOpts = Array.from(
        turnaroundMenu.querySelectorAll('.inquiry-dropdown-option[data-turnaround-choice]')
      );
    }

    function renderTurnaroundOptionsForPackage(nextPackageId) {
      renderTurnaroundMenu(getTurnaroundOptionsForPackage(nextPackageId), false);
    }

    function renderTurnaroundOptionsForEditFormat(nextFormat) {
      renderTurnaroundMenu(getEditTurnaroundOptions(nextFormat), true);
    }

    if (turnaroundTrigger) {
      turnaroundTrigger.addEventListener('click', () => setTurnaroundOpen(!isTurnaroundOpen));
      turnaroundTrigger.addEventListener('keydown', (e) => {
        const pkgOpts = getActiveTurnaroundOptions().map((o) => o.value);
        if (pkgOpts.length === 0) return;
        const idx = Math.max(0, pkgOpts.indexOf(turnaround));
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (!isTurnaroundOpen) setTurnaroundOpen(true);
          else setTurnaroundChoice(pkgOpts[Math.min(pkgOpts.length - 1, idx + 1)]);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (!isTurnaroundOpen) setTurnaroundOpen(true);
          else setTurnaroundChoice(pkgOpts[Math.max(0, idx - 1)]);
        } else if (e.key === 'Home' && isTurnaroundOpen) {
          e.preventDefault();
          setTurnaroundChoice(pkgOpts[0]);
        } else if (e.key === 'End' && isTurnaroundOpen) {
          e.preventDefault();
          setTurnaroundChoice(pkgOpts[pkgOpts.length - 1]);
        } else if ((e.key === 'Tab' || e.key === 'Enter') && isTurnaroundOpen) {
          if (e.key === 'Enter') e.preventDefault();
          setTurnaroundOpen(false);
        }
      });
    }

    turnaroundOpts.forEach((opt) => {
      opt.addEventListener('click', () => {
        const choice = opt.getAttribute('data-turnaround-choice');
        if (choice) setTurnaroundChoice(choice);
        setTurnaroundOpen(false);
        if (turnaroundTrigger) turnaroundTrigger.focus({ preventScroll: true });
      });
    });

    document.addEventListener('pointerdown', (e) => {
      if (isTurnaroundOpen && turnaroundWrap && !turnaroundWrap.contains(e.target)) {
        setTurnaroundOpen(false);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!isInquiryOpen || e.key !== 'Escape') return;
      e.preventDefault();
      if (isTurnaroundOpen) {
        setTurnaroundOpen(false);
        if (turnaroundTrigger) turnaroundTrigger.focus({ preventScroll: true });
      } else {
        closeCommissionInquiry();
      }
    });

    // Package, Bundle Count, Cadence Selection
    pkgCards.forEach((card) => {
      card.addEventListener('click', () => {
        const nextId = card.getAttribute('data-pkg-id');
        if (!nextId) return;
        packageId = nextId;
        const nextPkg = getPackageOption(nextId, bundleCount);
        budget = nextPkg.defaultBudget;
        renderTurnaroundOptionsForPackage(nextId);
        setInquiryStatus('');
        syncInquiryPackageUI();
        springSliderTo(getBudgetProgressPercent(nextId, budget, bundleCount));
      });
    });

    bundleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const count = clampBundleCount(Number(btn.getAttribute('data-bundle-count')));
        bundleCount = count;
        const nextPkg = getPackageOption('bundle', count);
        budget = nextPkg.defaultBudget;
        setInquiryStatus('');
        syncInquiryPackageUI();
        springSliderTo(getBudgetProgressPercent('bundle', budget, count));
      });
    });

    cadenceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCadence = btn.getAttribute('data-cadence');
        if (!nextCadence) return;
        retainerCadence = nextCadence;
        syncInquiryPackageUI();
        if (nextCadence === 'Custom' && customCadenceInput) {
          setTimeout(() => customCadenceInput.focus({ preventScroll: true }), 120);
        }
      });
    });

    const indicatorObserver = createDeferredResizeObserver(syncInquiryIndicators);
    if (indicatorObserver) {
      if (pkgContainer) indicatorObserver.observe(pkgContainer);
      if (bundleOptions) indicatorObserver.observe(bundleOptions);
      if (cadenceOptions) indicatorObserver.observe(cadenceOptions);
      if (editFormatOptions) indicatorObserver.observe(editFormatOptions);
    }

    // Fluid Slider
    function applySliderClientX(clientX) {
      if (!sliderEl) return;
      const rect = sliderEl.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      budget = budgetFromActiveRatio(ratio);
      springSliderTo(ratio * 100);
    }

    if (sliderEl) {
      sliderEl.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        stopBudgetHintDemo({ restore: false });
        sliderEl.focus({ preventScroll: true });
        sliderEl.setPointerCapture(e.pointerId);
        isSliderDragging = true;
        if (isEditsInquiryMode) hasUserAdjustedEditsBudget = true;
        if (sliderBox) sliderBox.classList.add('is-dragging');
        applySliderClientX(e.clientX);
      });
      sliderEl.addEventListener('pointermove', (e) => {
        if (!isSliderDragging) return;
        applySliderClientX(e.clientX);
      });
      const finishSliderDrag = () => {
        if (!isSliderDragging) return;
        isSliderDragging = false;
        if (sliderBox) sliderBox.classList.remove('is-dragging');
        springSliderTo(getActiveProgressPercent(budget));
      };
      sliderEl.addEventListener('pointerup', finishSliderDrag);
      sliderEl.addEventListener('pointercancel', finishSliderDrag);
      sliderEl.addEventListener('keydown', (e) => {
        if (isEditsInquiryMode) {
          const spec = getEditFormatOption(editFormat);
          let nextVal = budget;
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') nextVal = stepEditBudget(editFormat, budget, 1, 1);
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') nextVal = stepEditBudget(editFormat, budget, -1, 1);
          else if (e.key === 'PageUp') nextVal = stepEditBudget(editFormat, budget, 1, 3);
          else if (e.key === 'PageDown') nextVal = stepEditBudget(editFormat, budget, -1, 3);
          else if (e.key === 'Home') nextVal = spec.minBudget;
          else if (e.key === 'End') nextVal = spec.maxBudget;
          else return;

          e.preventDefault();
          hasUserAdjustedEditsBudget = true;
          budget = clampBudgetForEditFormat(editFormat, nextVal);
          springSliderTo(getEditBudgetProgressPercent(editFormat, budget));
          return;
        }

        const pkg = getPackageOption(packageId, bundleCount);
        let nextVal = budget;
        const bigStep = pkg.step * 3;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') nextVal += pkg.step;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') nextVal -= pkg.step;
        else if (e.key === 'PageUp') nextVal += bigStep;
        else if (e.key === 'PageDown') nextVal -= bigStep;
        else if (e.key === 'Home') nextVal = pkg.minBudget;
        else if (e.key === 'End') nextVal = pkg.maxBudget;
        else return;

        e.preventDefault();
        budget = clampBudgetForPackage(packageId, nextVal, bundleCount);
        springSliderTo(getBudgetProgressPercent(packageId, budget, bundleCount));
      });
    }

    // Payment Segments
    paymentMethodBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-payment-method');
        if (!next) return;
        paymentMethod = next;
        if (paymentMethodIndicator) {
          paymentMethodIndicator.classList.toggle('is-second', next === 'Remitly');
        }
        paymentMethodBtns.forEach((b) => {
          const active = b.getAttribute('data-payment-method') === next;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });

    paymentTermsBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-payment-terms');
        if (!next) return;
        paymentTerms = next;
        if (paymentTermsIndicator) {
          paymentTermsIndicator.classList.toggle('is-second', next === '50% Upfront');
        }
        paymentTermsBtns.forEach((b) => {
          const active = b.getAttribute('data-payment-terms') === next;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });

    // Reference Uploads & Local Attachments (Direct Cloud CORS Upload for GitHub Pages + Optional API Fallback)
    function resolveApiBase() {
      const base = (siteCfg.apiBaseUrl || '').trim().replace(/\/+$/, '');
      return base;
    }

    function canAttemptApiUploadFallback() {
      if (resolveApiBase()) return true;
      const host = (window.location && window.location.hostname) || '';
      const proto = (window.location && window.location.protocol) || '';
      if (proto === 'file:' || /\.github\.io$/i.test(host)) return false;
      return host === 'localhost' || host === '127.0.0.1' || /\.run\.app$/i.test(host);
    }

    async function fetchWithTimeout(url, options, timeoutMs) {
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timerId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
      try {
        return await fetch(url, controller ? { ...options, signal: controller.signal } : options);
      } finally {
        if (timerId !== null) clearTimeout(timerId);
      }
    }

    async function uploadDirectToKappalol(file) {
      try {
        const ext = inferImageExtension(file.type, file.name);
        const form = new FormData();
        form.append('file', file, file.name || `reference.${ext}`);
        const res = await fetchWithTimeout(
          'https://kappalol.com/api/upload',
          { method: 'POST', body: form },
          22000
        );
        if (!res.ok) return null;
        const data = await res.json();
        return parseKappalolUploadResponse(data, file.type, file.name);
      } catch {
        return null;
      }
    }

    async function uploadDirectToTempfile(file) {
      try {
        const ext = inferImageExtension(file.type, file.name);
        const form = new FormData();
        form.append('files', file, file.name || `reference.${ext}`);
        form.append('expiryHours', '72');
        const res = await fetchWithTimeout(
          'https://tempfile.org/api/upload/local',
          { method: 'POST', body: form },
          22000
        );
        if (!res.ok) return null;
        const data = await res.json();
        return parseTempfileUploadResponse(data);
      } catch {
        return null;
      }
    }

    async function uploadViaBackendApi(file) {
      try {
        const endpoint = `${resolveApiBase()}/api/references`;
        const res = await fetchWithTimeout(
          endpoint,
          {
            method: 'POST',
            headers: {
              'Content-Type': file.type || 'application/octet-stream',
              'X-File-Name': encodeURIComponent(file.name || 'attachment'),
            },
            body: file,
          },
          22000
        );
        if (!res.ok) return null;
        const data = await res.json();
        if (typeof data.url === 'string' && data.url.startsWith('https://')) return data.url;
        if (data.path) {
          try {
            return new URL(data.path, resolveApiBase() || window.location.origin).toString();
          } catch {
            return data.path;
          }
        }
        return null;
      } catch {
        return null;
      }
    }

    async function uploadReferenceToServer(file) {
      if (resolveApiBase()) {
        const customUrl = await uploadViaBackendApi(file);
        if (customUrl) return customUrl;
      }

      const kappalolUrl = await uploadDirectToKappalol(file);
      if (kappalolUrl) return kappalolUrl;

      const tempfileUrl = await uploadDirectToTempfile(file);
      if (tempfileUrl) return tempfileUrl;

      if (!resolveApiBase() && canAttemptApiUploadFallback()) {
        return uploadViaBackendApi(file);
      }
      return null;
    }

    async function uploadNdaToServer(file) {
      if (canAttemptApiUploadFallback()) {
        const backendUrl = await uploadViaBackendApi(file);
        if (backendUrl) return backendUrl;
      }

      const tempfileUrl = await uploadDirectToTempfile(file);
      if (tempfileUrl) return tempfileUrl;

      return null;
    }

    async function imageUrlToPngBlob(imageUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = imageUrl;
      });
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width || 1280;
      canvas.height = img.naturalHeight || img.height || 720;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.drawImage(img, 0, 0);
      return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('PNG failed'))), 'image/png');
      });
    }

    function renderAttachments() {
      if (!attachmentsContainer) return;
      if (browseFilesBtn) {
        browseFilesBtn.disabled = attachments.length >= MAX_ATTACHMENTS;
        browseFilesBtn.textContent =
          attachments.length >= MAX_ATTACHMENTS ? 'Limit reached' : 'Browse files';
      }
      if (attachments.length === 0) {
        attachmentsContainer.hidden = true;
        attachmentsContainer.replaceChildren();
        return;
      }
      attachmentsContainer.hidden = false;
      const frag = document.createDocumentFragment();
      attachments.forEach((file) => {
        const chip = document.createElement('div');
        chip.className = 'inquiry-attachment-chip';

        const thumb = document.createElement('img');
        thumb.src = file.previewUrl;
        thumb.alt = file.name;
        thumb.className = 'inquiry-attachment-thumb';

        const meta = document.createElement('div');
        meta.className = 'inquiry-attachment-meta';
        const nameEl = document.createElement('span');
        nameEl.className = 'inquiry-attachment-name';
        nameEl.textContent = file.name;
        const sizeEl = document.createElement('span');
        sizeEl.className = `inquiry-attachment-size${file.uploadStatus === 'ready' ? ' is-ready' : file.uploadStatus === 'error' ? ' is-error' : ''}`;
        const statusLabel =
          file.uploadStatus === 'uploading'
            ? 'Uploading…'
            : file.uploadStatus === 'ready'
              ? 'Ready'
              : 'Local only';
        sizeEl.textContent = `${file.sizeLabel} · ${statusLabel}`;
        meta.appendChild(nameEl);
        meta.appendChild(sizeEl);

        chip.appendChild(thumb);
        chip.appendChild(meta);

        if (file.uploadStatus === 'error') {
          const copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.className = 'inquiry-attachment-copy';
          copyBtn.setAttribute('aria-label', `Copy ${file.name} for Discord`);
          copyBtn.textContent = 'Copy Image';
          copyBtn.addEventListener('click', async () => {
            if (!navigator.clipboard || !navigator.clipboard.write || typeof ClipboardItem === 'undefined') {
              setInquiryStatus(
                `Direct image clipboard is unavailable here — attach "${file.name}" directly inside Discord DM.`,
                'info'
              );
              return;
            }
            try {
              const pngBlob = await imageUrlToPngBlob(file.previewUrl);
              await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })]);
              copyBtn.textContent = 'Copied ✓';
              copyBtn.classList.add('is-copied');
              setInquiryStatus(
                `Reference image "${file.name}" copied — paste inside your Discord message.`,
                'success'
              );
            } catch {
              setInquiryStatus(
                `Attach "${file.name}" directly in Discord DM.`,
                'info'
              );
            }
          });
          chip.appendChild(copyBtn);
        }

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'inquiry-attachment-remove';
        removeBtn.setAttribute('aria-label', `Remove ${file.name}`);
        removeBtn.textContent = '✕';
        removeBtn.addEventListener('click', () => {
          uploadPromises.delete(file.id);
          URL.revokeObjectURL(file.previewUrl);
          const idx = attachments.findIndex((a) => a.id === file.id);
          if (idx !== -1) attachments.splice(idx, 1);
          renderAttachments();
        });
        chip.appendChild(removeBtn);
        frag.appendChild(chip);
      });
      attachmentsContainer.replaceChildren(frag);
    }

    function addReferenceFiles(fileList) {
      const incoming = Array.from(fileList).filter(
        (f) =>
          (f.type && f.type.startsWith('image/')) ||
          /\.(png|jpe?g|webp|gif)$/i.test(f.name || '')
      );
      if (incoming.length === 0) return;
      const oversized = incoming.some((f) => f.size > MAX_UPLOAD_BYTES);
      const validSized = incoming.filter((f) => f.size <= MAX_UPLOAD_BYTES);
      if (oversized) {
        setInquiryStatus('Each reference image must be 8 MB or smaller.', 'error');
      } else {
        setInquiryStatus('');
      }
      const remaining = Math.max(0, MAX_ATTACHMENTS - attachments.length);
      if (remaining === 0 || validSized.length === 0) return;

      const slice = validSized.slice(0, remaining);
      slice.forEach((file, idx) => {
        const item = {
          id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name || `reference-${attachments.length + 1}.png`,
          sizeLabel: formatBytes(file.size),
          previewUrl: URL.createObjectURL(file),
          uploadStatus: 'uploading',
          hostedUrl: undefined,
        };
        attachments.push(item);
        const promise = uploadReferenceToServer(file).then((hostedUrl) => {
          uploadPromises.delete(item.id);
          item.uploadStatus = hostedUrl ? 'ready' : 'error';
          item.hostedUrl = hostedUrl || undefined;
          renderAttachments();
          return hostedUrl;
        });
        uploadPromises.set(item.id, promise);
      });
      renderAttachments();
    }

    if (browseFilesBtn && fileInputEl) {
      browseFilesBtn.addEventListener('click', () => fileInputEl.click());
      fileInputEl.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) addReferenceFiles(e.target.files);
        e.target.value = '';
      });
    }
    if (dropzoneEl) {
      dropzoneEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzoneEl.classList.add('is-drag-over');
      });
      dropzoneEl.addEventListener('dragleave', () => dropzoneEl.classList.remove('is-drag-over'));
      dropzoneEl.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzoneEl.classList.remove('is-drag-over');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          addReferenceFiles(e.dataTransfer.files);
        }
      });
    }
    if (inquiryOverlay) {
      inquiryOverlay.addEventListener('paste', (e) => {
        const items = e.clipboardData && e.clipboardData.items;
        if (!items) return;
        const files = [];
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.startsWith('image/')) {
            const f = items[i].getAsFile();
            if (f) files.push(f);
          }
        }
        if (files.length > 0) {
          e.preventDefault();
          addReferenceFiles(files);
        }
      });
    }

    // Minecraft Skin Tab + Lookup (Backend + Static Public Fallback for GitHub Pages)
    function renderMcPreview() {
      if (!mcPreviewEl || !mcAvatarEl || !mcPreviewNameEl || !mcPreviewStateEl) return;
      if (mcLookupState === 'idle') {
        mcPreviewEl.hidden = true;
        return;
      }
      mcPreviewEl.hidden = false;
      if (mcLookupState === 'checking') {
        mcAvatarEl.hidden = true;
        mcPreviewNameEl.hidden = false;
        mcPreviewNameEl.textContent = (mcUsernameInput ? mcUsernameInput.value : '').trim();
        mcPreviewStateEl.textContent = 'Checking skin…';
        mcPreviewStateEl.className = 'inquiry-skin-preview-state is-checking';
      } else if (mcLookupState === 'found' && mcResolvedSkin) {
        mcAvatarEl.src = mcResolvedSkin.avatarUrl;
        mcAvatarEl.alt = `${mcResolvedSkin.username} Minecraft head`;
        mcAvatarEl.hidden = false;
        mcPreviewNameEl.hidden = false;
        mcPreviewNameEl.textContent = mcResolvedSkin.username;
        mcPreviewStateEl.textContent = 'Skin linked';
        mcPreviewStateEl.className = 'inquiry-skin-preview-state';
      } else {
        mcAvatarEl.hidden = true;
        mcPreviewNameEl.hidden = true;
        mcPreviewStateEl.textContent = 'Invalid username';
        mcPreviewStateEl.className = 'inquiry-skin-preview-state is-error';
      }
    }

    async function lookupMinecraftSkin(username, signal) {
      try {
        const res = await fetch(
          `${resolveApiBase()}/api/minecraft-skin/${encodeURIComponent(username)}`,
          { signal }
        );
        if (res.ok) {
          const data = await res.json();
          if (data && data.found && data.avatarUrl && data.skinUrl) {
            return { username: data.username, avatarUrl: data.avatarUrl, skinUrl: data.skinUrl };
          }
        }
      } catch (err) {
        if (signal.aborted) throw err;
      }

      // Direct client-side fallback for standalone GitHub Pages hosting
      const pdb = await fetch(
        `https://playerdb.co/api/player/minecraft/${encodeURIComponent(username)}`,
        { signal }
      );
      if (pdb.ok) {
        const data = await pdb.json();
        const player = data && data.data && data.data.player;
        if (data.success && player && player.id && player.username) {
          return {
            username: player.username,
            avatarUrl: `https://mc-heads.net/avatar/${encodeURIComponent(player.id)}/64`,
            skinUrl: `https://mc-heads.net/skin/${encodeURIComponent(player.username)}`,
          };
        }
      }
      return {
        username,
        avatarUrl: `https://mc-heads.net/avatar/${encodeURIComponent(username)}/64`,
        skinUrl: `https://mc-heads.net/skin/${encodeURIComponent(username)}`,
      };
    }

    if (mcUsernameInput) {
      mcUsernameInput.addEventListener('input', () => {
        if (mcLookupTimer) clearTimeout(mcLookupTimer);
        if (mcLookupController) mcLookupController.abort();
        const trimmed = mcUsernameInput.value.trim();
        if (!trimmed) {
          mcLookupState = 'idle';
          mcResolvedSkin = null;
          renderMcPreview();
          return;
        }
        mcLookupTimer = setTimeout(async () => {
          if (!isValidMinecraftUsername(trimmed)) {
            mcLookupState = 'error';
            mcResolvedSkin = null;
            renderMcPreview();
            return;
          }
          mcLookupState = 'checking';
          renderMcPreview();
          mcLookupController = new AbortController();
          try {
            const skin = await lookupMinecraftSkin(trimmed, mcLookupController.signal);
            if (mcLookupController.signal.aborted) return;
            mcLookupState = 'found';
            mcResolvedSkin = skin;
            renderMcPreview();
          } catch {
            if (mcLookupController && mcLookupController.signal.aborted) return;
            mcLookupState = 'error';
            mcResolvedSkin = null;
            renderMcPreview();
          }
        }, 340);
      });
    }

    mcTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-mc-tab');
        if (!nextTab) return;
        mcMode = nextTab;
        if (mcTabIndicator) mcTabIndicator.classList.toggle('is-upload', nextTab === 'upload');
        mcTabBtns.forEach((b) => {
          const selected = b.getAttribute('data-mc-tab') === nextTab;
          b.classList.toggle('is-selected', selected);
          b.setAttribute('aria-selected', selected ? 'true' : 'false');
        });
        if (mcLabelEl) {
          mcLabelEl.setAttribute(
            'for',
            nextTab === 'username' ? 'inquiry-mc-username-input' : 'inquiry-mc-skin-upload'
          );
        }
        if (mcRowUsername) mcRowUsername.hidden = nextTab !== 'username';
        if (mcRowUpload) mcRowUpload.hidden = nextTab !== 'upload';
      });
    });

    function renderMcUploadChip() {
      if (!mcUploadBtn || !mcUploadChip) return;
      if (!mcSkinUpload) {
        mcUploadBtn.hidden = false;
        mcUploadChip.hidden = true;
        return;
      }
      mcUploadBtn.hidden = true;
      mcUploadChip.hidden = false;
      if (mcUploadImg) {
        mcUploadImg.src = mcSkinUpload.previewUrl;
        mcUploadImg.alt = mcSkinUpload.name;
      }
      if (mcUploadName) mcUploadName.textContent = mcSkinUpload.name;
      if (mcUploadState) {
        mcUploadState.className = `inquiry-attachment-size${mcSkinUpload.uploadStatus === 'ready' ? ' is-ready' : mcSkinUpload.uploadStatus === 'error' ? ' is-error' : ''}`;
        const label =
          mcSkinUpload.uploadStatus === 'uploading'
            ? 'Uploading…'
            : mcSkinUpload.uploadStatus === 'ready'
              ? 'Skin ready'
              : 'Local only';
        mcUploadState.textContent = `${mcSkinUpload.sizeLabel} · ${label}`;
      }
    }

    if (mcUploadBtn && mcSkinInput) {
      mcUploadBtn.addEventListener('click', () => mcSkinInput.click());
      mcSkinInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        const isSupportedSkin =
          file &&
          ((file.type && file.type.startsWith('image/')) ||
            /\.(png|jpe?g|webp|gif)$/i.test(file.name || ''));
        if (!isSupportedSkin) return;
        if (file.size > MAX_UPLOAD_BYTES) {
          setInquiryStatus('Minecraft skin image must be 8 MB or smaller.', 'error');
          return;
        }
        if (mcSkinUpload) URL.revokeObjectURL(mcSkinUpload.previewUrl);
        mcSkinUpload = {
          name: file.name || 'minecraft-skin.png',
          sizeLabel: formatBytes(file.size),
          previewUrl: URL.createObjectURL(file),
          uploadStatus: 'uploading',
          hostedUrl: undefined,
        };
        renderMcUploadChip();
        mcSkinUploadPromise = uploadReferenceToServer(file).then((hostedUrl) => {
          mcSkinUploadPromise = null;
          if (mcSkinUpload) {
            mcSkinUpload.uploadStatus = hostedUrl ? 'ready' : 'error';
            mcSkinUpload.hostedUrl = hostedUrl || undefined;
            renderMcUploadChip();
          }
          return hostedUrl;
        });
      });
    }
    if (mcUploadRemove) {
      mcUploadRemove.addEventListener('click', () => {
        mcSkinUploadPromise = null;
        if (mcSkinUpload) URL.revokeObjectURL(mcSkinUpload.previewUrl);
        mcSkinUpload = null;
        renderMcUploadChip();
      });
    }

    if (ndaToggleBtn) {
      ndaToggleBtn.addEventListener('click', () => {
        ndaRequired = !ndaRequired;
        clearFieldErrors();
        setInquiryStatus('');
        syncNdaUI();
      });
    }

    ndaTypeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextType = btn.getAttribute('data-nda-type');
        if (!nextType) return;
        ndaType = nextType === 'strict' ? 'strict' : 'embargo';
        syncNdaUI();
      });
    });

    if (ndaUploadBtn && ndaFileInput) {
      ndaUploadBtn.addEventListener('click', () => ndaFileInput.click());
      ndaFileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        if (!isSupportedNdaFile(file.name, file.type)) {
          setInquiryStatus('Please upload a PDF, DOCX, DOC, TXT, or image NDA file.', 'error');
          return;
        }
        if (file.size > MAX_UPLOAD_BYTES) {
          setInquiryStatus('NDA document must be 8 MB or smaller.', 'error');
          return;
        }
        clearFieldErrors();
        setInquiryStatus('');
        ndaFile = {
          name: file.name || 'nda-agreement.pdf',
          sizeLabel: formatBytes(file.size),
          uploadStatus: 'uploading',
          hostedUrl: undefined,
        };
        syncNdaUI();
        const currentEntry = ndaFile;
        ndaUploadPromise = uploadNdaToServer(file).then((hostedUrl) => {
          ndaUploadPromise = null;
          if (ndaFile === currentEntry) {
            ndaFile.uploadStatus = hostedUrl ? 'ready' : 'error';
            ndaFile.hostedUrl = hostedUrl || undefined;
            syncNdaUI();
          }
          return hostedUrl;
        });
      });
    }

    if (ndaRemoveBtn) {
      ndaRemoveBtn.addEventListener('click', () => {
        ndaUploadPromise = null;
        ndaFile = null;
        clearFieldErrors();
        syncNdaUI();
      });
    }

    // Field Validation & Submit / Copy
    function clearFieldErrors() {
      if (channelInput) {
        channelInput.classList.remove('has-error');
        channelInput.setAttribute('aria-invalid', 'false');
      }
      if (channelErrorEl) channelErrorEl.hidden = true;
      if (videoTitleInput) {
        videoTitleInput.classList.remove('has-error');
        videoTitleInput.setAttribute('aria-invalid', 'false');
      }
      if (videoTitleErrorEl) videoTitleErrorEl.hidden = true;
      if (descriptionInput) {
        descriptionInput.classList.remove('has-error');
        descriptionInput.setAttribute('aria-invalid', 'false');
      }
      if (descriptionErrorEl) descriptionErrorEl.hidden = true;
      if (ndaUploadBox) ndaUploadBox.classList.remove('has-error');
      if (ndaErrorEl) ndaErrorEl.hidden = true;
    }

    function applyValidationErrors(errors) {
      clearFieldErrors();
      if (errors.channel && channelInput && channelErrorEl) {
        channelInput.classList.add('has-error');
        channelInput.setAttribute('aria-invalid', 'true');
        channelErrorEl.textContent = errors.channel;
        channelErrorEl.hidden = false;
      }
      if (errors.videoTitle && videoTitleInput && videoTitleErrorEl) {
        videoTitleInput.classList.add('has-error');
        videoTitleInput.setAttribute('aria-invalid', 'true');
        videoTitleErrorEl.textContent = errors.videoTitle;
        videoTitleErrorEl.hidden = false;
      }
      if (errors.description && descriptionInput && descriptionErrorEl) {
        descriptionInput.classList.add('has-error');
        descriptionInput.setAttribute('aria-invalid', 'true');
        descriptionErrorEl.textContent = errors.description;
        descriptionErrorEl.hidden = false;
      }
      if (errors.nda && ndaUploadBox && ndaErrorEl) {
        ndaUploadBox.classList.add('has-error');
        ndaErrorEl.textContent = errors.nda;
        ndaErrorEl.hidden = false;
      }
      if (errors.channel && channelInput) channelInput.focus();
      else if (errors.videoTitle && videoTitleInput) videoTitleInput.focus();
      else if (errors.description && descriptionInput) descriptionInput.focus();
      else if (errors.nda && ndaUploadBtn) ndaUploadBtn.focus();
    }

    if (channelInput) channelInput.addEventListener('input', () => clearFieldErrors());
    if (videoTitleInput) videoTitleInput.addEventListener('input', () => clearFieldErrors());
    if (descriptionInput) descriptionInput.addEventListener('input', () => clearFieldErrors());

    async function copyBriefText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          // fallback below
        }
      }
      try {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.focus();
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        return Boolean(ok);
      } catch {
        return false;
      }
    }

    function buildValidatedBrief() {
      const channel = channelInput ? channelInput.value : '';
      const videoTitle = videoTitleInput ? videoTitleInput.value : '';
      const description = descriptionInput ? descriptionInput.value : '';
      const ndaActive = isNdaActive();
      const validation = validateInquiryForm({
        channel,
        videoTitle,
        description,
        ndaActive,
        hasNdaFile: Boolean(ndaFile),
      });
      if (!validation.valid) {
        applyValidationErrors(validation.errors);
        setInquiryStatus(
          validation.errors.nda && !validation.errors.channel && !validation.errors.videoTitle && !validation.errors.description
            ? validation.errors.nda
            : 'Please fill in the highlighted fields before continuing.',
          'error'
        );
        return null;
      }
      clearFieldErrors();
      const attachmentUrls = attachments.map((a) => a.hostedUrl || '').filter(Boolean);
      const mcUserRaw = mcUsernameInput ? mcUsernameInput.value.trim() : '';
      let activeMcUsername = '';
      let activeMcSkinUrl = '';
      if (mcMode === 'username') {
        if (mcResolvedSkin) {
          activeMcUsername = mcResolvedSkin.username;
          activeMcSkinUrl = mcResolvedSkin.skinUrl;
        } else if (isValidMinecraftUsername(mcUserRaw) && mcLookupState !== 'error') {
          activeMcUsername = mcUserRaw;
          activeMcSkinUrl = `https://mc-heads.net/skin/${encodeURIComponent(mcUserRaw)}`;
        }
      } else if (mcSkinUpload) {
        if (mcSkinUpload.hostedUrl) {
          activeMcSkinUrl = mcSkinUpload.hostedUrl;
        } else {
          activeMcUsername = `${mcSkinUpload.name} (attach in DM)`;
        }
      }

      const resolvedEditFormat = (() => {
        if (!isEditsInquiryMode) return '';
        const customVal = customFormatInput ? customFormatInput.value.trim() : '';
        if (editFormat.toLowerCase() === 'other' && customVal) {
          return `Other (${customVal})`;
        }
        return editFormat;
      })();

      return formatInquiryBrief({
        inquiryMode: isEditsInquiryMode ? 'edits' : 'thumbnails',
        editFormat: resolvedEditFormat,
        packageId,
        bundleCount,
        retainerCadence,
        customCadence: customCadenceInput ? customCadenceInput.value : '',
        budget: clampActiveBudget(budget),
        paymentMethod,
        paymentTerms,
        channel,
        videoTitle,
        description,
        turnaround,
        attachmentNames: attachments.map((a) => a.name),
        attachmentUrls,
        minecraftUsername: activeMcUsername,
        minecraftSkinUrl: activeMcSkinUrl,
        ndaActive,
        ndaType,
        ndaFileName: ndaFile ? ndaFile.name : '',
        ndaFileUrl: ndaFile && ndaFile.hostedUrl ? ndaFile.hostedUrl : '',
      });
    }

    async function handleCopyBrief() {
      const channel = channelInput ? channelInput.value : '';
      const videoTitle = videoTitleInput ? videoTitleInput.value : '';
      const description = descriptionInput ? descriptionInput.value : '';
      const ndaActive = isNdaActive();
      const validation = validateInquiryForm({
        channel,
        videoTitle,
        description,
        ndaActive,
        hasNdaFile: Boolean(ndaFile),
      });
      if (!validation.valid) {
        applyValidationErrors(validation.errors);
        setInquiryStatus(
          validation.errors.nda && !validation.errors.channel && !validation.errors.videoTitle && !validation.errors.description
            ? validation.errors.nda
            : 'Please fill in the highlighted fields before continuing.',
          'error'
        );
        return;
      }

      const pendingUploads = attachments.map((a) => uploadPromises.get(a.id)).filter(Boolean);
      const pendingSkin = mcMode === 'upload' ? mcSkinUploadPromise : null;
      const pendingNda = ndaActive ? ndaUploadPromise : null;
      if (pendingUploads.length > 0 || pendingSkin || pendingNda) {
        setInquiryStatus('Finishing file upload…', 'info');
        await Promise.all([...pendingUploads, pendingSkin, pendingNda].filter(Boolean));
      }

      const brief = buildValidatedBrief();
      if (!brief) return;

      const copied = await copyBriefText(brief);
      if (copied) {
        if (fallbackWrapEl) fallbackWrapEl.hidden = true;
        setInquiryStatus(
          attachments.length > 0 || (mcMode === 'upload' && mcSkinUpload)
            ? 'Inquiry brief & images copied — paste directly into Discord DM to send.'
            : 'Inquiry brief copied — paste it into Discord DM to send.',
          'success'
        );
      } else {
        if (fallbackWrapEl && fallbackTextareaEl) {
          fallbackTextareaEl.value = brief;
          fallbackWrapEl.hidden = false;
        }
        setInquiryStatus('Clipboard access is blocked here — copy your formatted brief below.', 'info');
      }
    }

    if (inquiryForm) {
      inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        void handleCopyBrief();
      });
    }
    if (copyBriefBtn) {
      copyBriefBtn.addEventListener('click', () => {
        void handleCopyBrief();
      });
    }
    if (sendDiscordBtn) {
      sendDiscordBtn.href = DISCORD_URL;
      sendDiscordBtn.addEventListener('click', (e) => {
        const brief = buildValidatedBrief();
        if (!brief) {
          e.preventDefault();
          return;
        }
        void copyBriefText(brief).then((copied) => {
          if (copied) {
            if (fallbackWrapEl) fallbackWrapEl.hidden = true;
            setInquiryStatus(
              attachments.length > 0
                ? 'Brief & reference image links copied — paste directly into Discord DM.'
                : 'Brief copied and opening Discord DM.',
              'success'
            );
          } else {
            if (fallbackWrapEl && fallbackTextareaEl) {
              fallbackTextareaEl.value = brief;
              fallbackWrapEl.hidden = false;
            }
            setInquiryStatus('Opening Discord DM — copy the formatted brief below if needed.', 'info');
          }
        });
      });
    }
    if (fallbackTextareaEl) {
      fallbackTextareaEl.addEventListener('focus', () => fallbackTextareaEl.select());
    }

    if (isEditsInquiryMode) {
      renderTurnaroundOptionsForEditFormat(editFormat);
    }
    syncInquiryPackageUI();

    /* ----------------------------------------------------------------------
       08. Theme Switcher, Footer Year & Client-Side Protection
       ---------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeToggleLabel = themeToggleBtn ? themeToggleBtn.querySelector('.theme-toggle-label') : null;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    const themeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    const readSavedTheme = () => {
      try {
        return normalizeThemePreference(localStorage.getItem(THEME_STORAGE_KEY));
      } catch {
        return null;
      }
    };

    const applyTheme = (requestedTheme, { persist = false } = {}) => {
      const nextTheme = normalizeThemePreference(requestedTheme) || 'light';
      const isDark = nextTheme === 'dark';

      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.style.colorScheme = nextTheme;

      if (themeColorMeta) {
        themeColorMeta.setAttribute('content', isDark ? '#0a0b0e' : '#f7f7f5');
      }

      if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        if (themeToggleLabel) {
          themeToggleLabel.textContent = isDark ? 'Light' : 'Dark';
        }
      }

      if (persist) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        } catch {
          // ignore storage errors
        }
      }

      if (typeof window.__jzeRedrawChrome === 'function') {
        window.__jzeRedrawChrome();
      }
    };

    applyTheme(resolveInitialTheme(readSavedTheme(), Boolean(themeMedia && themeMedia.matches)));

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const current = normalizeThemePreference(document.documentElement.dataset.theme) || 'light';
        applyTheme(getNextTheme(current), { persist: true });
      });
    }

    if (themeMedia && typeof themeMedia.addEventListener === 'function') {
      themeMedia.addEventListener('change', (evt) => {
        if (readSavedTheme()) return;
        applyTheme(evt.matches ? 'dark' : 'light');
      });
    }

    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
      footerYear.textContent = new Date().getFullYear().toString();
    }

    const isInsideInquiry = (evt) => {
      const target = evt && evt.target;
      return Boolean(target && target.closest && target.closest('.inquiry-overlay'));
    };

    document.addEventListener('contextmenu', (e) => {
      if (!isInsideInquiry(e)) e.preventDefault();
    });
    document.addEventListener('dragstart', (e) => {
      if (!isInsideInquiry(e)) e.preventDefault();
    });
    document.addEventListener('selectstart', (e) => {
      if (!isInsideInquiry(e)) e.preventDefault();
    });
    document.addEventListener('copy', (e) => {
      if (!isInsideInquiry(e)) e.preventDefault();
    });
    document.addEventListener('cut', (e) => {
      if (!isInsideInquiry(e)) e.preventDefault();
    });

    window.addEventListener(
      'keydown',
      (e) => {
        if (isBlockedInspectShortcut(e)) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );

    if ('serviceWorker' in navigator) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let swReloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || swReloading) return;
        swReloading = true;
        window.location.reload();
      });
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((reg) => reg.update().catch(() => {})))
        .catch(() => {});
    }
  });
})();
