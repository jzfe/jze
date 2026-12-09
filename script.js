(function () {
  /* ==========================================================================
     Shared Pure Helpers (Exported for Unit Tests & Used by Static Runtime)
     ========================================================================== */
  const DISCORD_URL = 'https://discord.com/users/1071929676223762452';
  const DEFAULT_THUMB_ASPECT_RATIO = 16 / 9;
  const WORK_CAROUSEL_SPEED_PX = 44;
  const CLIENTS_MARQUEE_SPEED_PX_PER_SEC = 42;
  const SHOWCASE_AUTOPLAY_INTERVAL_MS = 3800;
  const METRIC_COUNTUP_DURATION_MS = 2600;
  const MAX_ATTACHMENTS = 6;
  const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
  const MINECRAFT_USERNAME_RE = /^[A-Za-z0-9_]{3,16}$/;
  const CLOUD_HOST_BARE_REGEX =
    /^(?:file\.garden|kappalol\.com|kappa\.lol|i\.imgur\.com|cdn\.discordapp\.com|media\.discordapp\.net)\//i;

  const FALLBACK_WORK_ITEMS = [
    { src: 'thumbnails/thumb1.jpg', alt: 'Selected artwork 01', title: '01' },
    { src: 'thumbnails/thumb2.jpg', alt: 'Selected artwork 02', title: '02' },
    { src: 'thumbnails/thumb3.jpg', alt: 'Selected artwork 03', title: '03' },
    { src: 'thumbnails/thumb4.jpg', alt: 'Selected artwork 04', title: '04' },
    { src: 'thumbnails/thumb5.jpg', alt: 'Selected artwork 05', title: '05' },
    { src: 'thumbnails/thumb_nether_citadel_1796787470842.jpg', alt: 'Selected artwork 06', title: '06' },
    { src: 'thumbnails/thumb_ender_dragon_1796787471742.jpg', alt: 'Selected artwork 07', title: '07' },
    { src: 'thumbnails/thumb_deep_warden_1796787472654.jpg', alt: 'Selected artwork 08', title: '08' },
    { src: 'thumbnails/thumb_pirate_kraken_1796787471746.jpg', alt: 'Selected artwork 09', title: '09' },
    { src: 'thumbnails/thumb_skyblock_isle_1796787473713.jpg', alt: 'Selected artwork 10', title: '10' },
    { src: 'thumbnails/thumb_emerald_raid_1796787473663.jpg', alt: 'Selected artwork 11', title: '11' },
  ];

  const CLIENT_PROFILE_ITEMS = [
    {
      id: 'wisp',
      name: 'Wisp',
      handle: '@wisp',
      subscribers: '5.89M Subscribers',
      url: 'https://www.youtube.com/@wisp',
      avatarSrc: 'avatars/wisp.jpg',
      theme: 'mist',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'sharpness',
      name: 'Sharpness',
      handle: '@sharpnessyt',
      subscribers: '982K Subscribers',
      url: 'https://www.youtube.com/@sharpnessyt',
      avatarSrc: 'avatars/sharpnessyt.jpg',
      theme: 'white',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'reddoons',
      name: 'Reddoons',
      handle: '@reddoons',
      subscribers: '763K Subscribers',
      url: 'https://www.youtube.com/@reddoons',
      avatarSrc: 'avatars/reddoons.jpg',
      theme: 'stone',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'avoma',
      name: 'Avoma',
      handle: '@avoma',
      subscribers: '220K Subscribers',
      url: 'https://www.youtube.com/@avoma',
      avatarSrc: 'avatars/avoma.jpg',
      theme: 'sand',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'beeps',
      name: 'Beeps',
      handle: '@Beepstv',
      subscribers: '62.8K Subscribers',
      url: 'https://www.youtube.com/@Beepstv',
      avatarSrc: 'avatars/Beepstv.jpg',
      theme: 'silver',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'icynutella',
      name: 'Icynutella',
      handle: '@icynutella',
      subscribers: '49.3K Subscribers',
      url: 'https://www.youtube.com/@icynutella',
      avatarSrc: 'avatars/icynutella.jpg',
      theme: 'mist',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'icynutella2',
      name: 'IcyNutella 2',
      handle: '@icynutella2',
      subscribers: '12.8K Subscribers',
      url: 'https://www.youtube.com/@icynutella2',
      avatarSrc: 'avatars/icynutella2.jpg',
      theme: 'sand',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'mbrayanc',
      name: 'I am MBrayanC',
      handle: '@soyjess_gg',
      subscribers: '11.1K Subscribers',
      url: 'https://youtube.com/@soyjess_gg',
      avatarSrc: 'avatars/soyjess_gg.jpg',
      theme: 'paper',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'h0nri',
      name: 'H0nri',
      handle: '@h0nritv',
      subscribers: '3.52K Subscribers',
      url: 'https://www.youtube.com/@h0nritv',
      avatarSrc: 'avatars/h0nritv.jpg',
      theme: 'silver',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'deadpoolzain',
      name: 'deadpoolzain',
      handle: '@deadpoolzain',
      subscribers: '2.76K Subscribers',
      url: 'https://www.youtube.com/@deadpoolzain',
      avatarSrc: 'avatars/deadpoolzain.jpg',
      theme: 'paper',
      portraitStyle: 'bleed-fade',
    },
    {
      id: 'kremiii',
      name: 'Kremiii',
      handle: '@KremiiiYT',
      subscribers: '1.06K Subscribers',
      url: 'https://www.youtube.com/@KremiiiYT',
      avatarSrc: 'avatars/KremiiiYT.jpg',
      theme: 'stone',
      portraitStyle: 'bleed-fade',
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
      maxBudget: 250,
      defaultBudget: 50,
      step: 5,
      isMonthly: false,
    },
    {
      id: 'bundle',
      title: 'Multi Thumbnail',
      priceTag: '$120+',
      subtitle: '4 thumbnails · Priority queue · A/B concepts',
      minBudget: 100,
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
      minBudget: 150,
      maxBudget: 1200,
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

  if (typeof module === 'object' && module.exports) {
    module.exports = {
      SHOWCASE_AUTOPLAY_INTERVAL_MS,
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
      formatInquiryBrief,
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
    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }

  function formatInquiryBrief(fields) {
    const count = clampBundleCount(fields.bundleCount);
    const pkg = getPackageOption(fields.packageId, count);
    const rushFee = getTurnaroundRushFee(fields.packageId, fields.turnaround);
    const budgetText = formatBudgetLabel(fields.packageId, fields.budget, count, rushFee);
    const packageSummary =
      fields.packageId === 'bundle' ? `${pkg.title} (${count} thumbnails)` : pkg.title;
    const lines = [
      '## :splatter: Jz Commission Inquiry',
      '----------------------',
      `**Package:** ${packageSummary}`,
    ];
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
    lines.push(`**Channel:** ${fields.channel.trim()}`);
    lines.push(`**Video Title:** ${fields.videoTitle.trim()}`);
    lines.push('**Concept:**');
    const conceptLines = fields.description
      .trim()
      .split(/\r?\n/)
      .map((line) => `> ${line}`);
    lines.push(...conceptLines);

    const mcUser = (fields.minecraftUsername || '').trim();
    const mcSkinUrl = (fields.minecraftSkinUrl || '').trim();
    const urls = (fields.attachmentUrls || []).map((u) => u.trim()).filter(Boolean);
    const hasExtras =
      Boolean(mcUser) ||
      Boolean(mcSkinUrl) ||
      urls.length > 0 ||
      fields.attachmentNames.length > 0;

    if (hasExtras) {
      lines.push('');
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

    function getNavHeight() {
      if (siteHeader) {
        const h = siteHeader.getBoundingClientRect().height;
        if (Number.isFinite(h) && h > 0) return h;
      }
      return window.innerWidth <= 640 ? 65 : 70;
    }

    function getMaxScrollY() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    /* ----------------------------------------------------------------------
       01. Liquid Chrome Backdrop Canvas
       ---------------------------------------------------------------------- */
    const chromeCanvas = document.getElementById('hero-chrome-canvas');
    const chromeGrain = document.getElementById('hero-chrome-grain');

    if (chromeGrain) {
      const grainUrl = buildStaticGrainDataUrl(128);
      if (grainUrl) {
        chromeGrain.style.backgroundImage = `url("${grainUrl}")`;
      }
    }

    if (chromeCanvas && chromeCanvas.getContext) {
      const CANVAS_W = 224;
      const CANVAS_H = 160;
      const FRAME_INTERVAL_MS = 33;
      const ctx = chromeCanvas.getContext('2d', { alpha: false });
      if (ctx) {
        const imgData = ctx.createImageData(CANVAS_W, CANVAS_H);
        const pixels = imgData.data;
        let chromeRafId = null;
        let isPageVisible = !document.hidden;
        let lastDrawMs = 0;
        let simTime = 1.4;
        let pointerTargetX = 0;
        let pointerTargetY = 0;
        let pointerX = 0;
        let pointerY = 0;
        let scrollTarget = (window.scrollY || window.pageYOffset || 0) * 0.00055;
        let scrollDrift = scrollTarget;

        const drawFrame = (tSec) => {
          for (let y = 0; y < CANVAS_H; y++) {
            const ny = y / (CANVAS_H - 1);
            const rowOffset = y * CANVAS_W * 4;
            for (let x = 0; x < CANVAS_W; x++) {
              const nx = x / (CANVAS_W - 1);
              const sample = evaluateChromeSample(nx, ny, tSec, pointerX, pointerY, scrollDrift);
              const idx = rowOffset + x * 4;
              pixels[idx] = sample.r;
              pixels[idx + 1] = sample.g;
              pixels[idx + 2] = sample.b;
              pixels[idx + 3] = 255;
            }
          }
          ctx.putImageData(imgData, 0, 0);
        };

        drawFrame(simTime);

        const canRunChrome = () => !prefersReducedMotion && isPageVisible && !isInquiryOpen;

        const tickChrome = (now) => {
          chromeRafId = null;
          if (!canRunChrome()) return;

          if (now - lastDrawMs >= FRAME_INTERVAL_MS) {
            const dt = lastDrawMs > 0 ? Math.min(0.08, (now - lastDrawMs) / 1000) : 0.033;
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

        document.addEventListener('visibilitychange', () => {
          isPageVisible = !document.hidden;
          window.syncChromeLoop();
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
      const focused = computeSectionFocusState({
        navFocusSection,
        scrollY: window.scrollY || 0,
        maxScrollY: getMaxScrollY(),
        viewportHeight: window.innerHeight || 900,
        contactTop: contactSection ? contactSection.getBoundingClientRect().top : Infinity,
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

    if (homeBtn) {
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

    if (hireBtn) {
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
        imgEl.referrerPolicy = 'no-referrer';
        imgEl.draggable = false;

        imgEl.addEventListener('load', () => {
          aspectRatios[slot.item.index] = clampAspectRatio(imgEl.naturalWidth, imgEl.naturalHeight);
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
      let velocity = prefersReducedMotion ? 0 : WORK_CAROUSEL_SPEED_PX;
      let glideDeltaRemaining = 0;
      let isHovered = false;
      let isFocused = false;
      let isInView = true;
      let dragActive = false;
      let dragMoved = false;
      let dragStartX = 0;
      let dragStartOffset = 0;
      let lastPointerX = 0;
      let dragInertia = 0;
      let lastTimestamp = 0;

      const measureWorkGeometry = () => {
        stageWidth = workStage.clientWidth || window.innerWidth || 1280;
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

      const tickWorkCarousel = (now) => {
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

        if (!dragActive) {
          if (Math.abs(glideDeltaRemaining) > 0.35) {
            const step = glideDeltaRemaining * (1 - Math.exp(-8.5 * dt));
            offset += step;
            glideDeltaRemaining -= step;
          } else {
            glideDeltaRemaining = 0;
            if (Math.abs(dragInertia) > 4) {
              offset += dragInertia * dt;
              dragInertia *= Math.exp(-5.0 * dt);
            } else {
              dragInertia = 0;
              const targetVel = isPaused ? 0 : WORK_CAROUSEL_SPEED_PX;
              velocity = stepCarouselVelocity({
                currentVelocity: velocity,
                targetVelocity: targetVel,
                dtSeconds: dt,
                damping: 5.5,
              });
              offset += velocity * dt;
            }
          }
          layoutWorkCards();
        }

        requestAnimationFrame(tickWorkCarousel);
      };

      measureWorkGeometry();
      offset = -Math.floor(workItems.length / 2) * stridePx;
      layoutWorkCards();

      if (!prefersReducedMotion) {
        requestAnimationFrame(tickWorkCarousel);
      }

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
      });
      workStage.addEventListener('focusin', () => {
        isFocused = true;
      });
      workStage.addEventListener('focusout', (e) => {
        if (!workStage.contains(e.relatedTarget)) {
          isFocused = false;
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
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          glideDeltaRemaining -= stridePx;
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

      if (typeof ResizeObserver === 'function') {
        new ResizeObserver(() => {
          measureWorkGeometry();
          layoutWorkCards();
        }).observe(workStage);
      }

      if (typeof IntersectionObserver === 'function') {
        new IntersectionObserver(
          (entries) => {
            if (entries[0]) isInView = entries[0].isIntersecting;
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

      const tickMarquee = (now) => {
        const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
        lastFrameTime = now;

        if (loopWidth <= 0) measureLoopWidth();

        const shouldPause =
          prefersReducedMotion ||
          dragActive ||
          isHoveringRail ||
          isFocusInsideRail ||
          document.visibilityState === 'hidden' ||
          isInquiryOpen;

        const targetSpeed = shouldPause ? 0 : CLIENTS_MARQUEE_SPEED_PX_PER_SEC;
        currentSpeed += (targetSpeed - currentSpeed) * (1 - Math.exp(-6.5 * dt));

        if (!dragActive && Math.abs(currentSpeed) > 0.05 && loopWidth > 0) {
          marqueeOffset = wrapMarqueeOffset(marqueeOffset + currentSpeed * dt);
          applyTrackTransform();
        }

        requestAnimationFrame(tickMarquee);
      };

      measureLoopWidth();
      applyTrackTransform();
      if (!prefersReducedMotion) {
        requestAnimationFrame(tickMarquee);
      }

      clientsRail.addEventListener('pointerenter', () => {
        isHoveringRail = true;
      });
      clientsRail.addEventListener('pointerleave', () => {
        isHoveringRail = false;
      });
      clientsRail.addEventListener('focusin', () => {
        isFocusInsideRail = true;
      });
      clientsRail.addEventListener('focusout', (e) => {
        if (!clientsRail.contains(e.relatedTarget)) {
          isFocusInsideRail = false;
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

      if (typeof ResizeObserver === 'function') {
        new ResizeObserver(() => {
          measureLoopWidth();
          applyTrackTransform();
        }).observe(clientsTrack);
      }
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

    let inquiryTriggerEl = null;
    let closeModalTimer = null;
    let packageId = 'single';
    let bundleCount = BUNDLE_DEFAULT_COUNT;
    let retainerCadence = 'Weekly (4 thumbnails / mo)';
    let budget = getPackageOption('single').defaultBudget;
    let currentPct = getBudgetProgressPercent('single', budget, bundleCount);
    let targetPct = currentPct;
    let displayBudget = budget;
    let sliderAnimId = null;
    let isSliderDragging = false;
    let paymentMethod = 'Wise';
    let paymentTerms = 'Full Upfront';
    let turnaround = TURNAROUND_CHOICES[0];
    let isTurnaroundOpen = false;
    let mcMode = 'username';
    let mcLookupState = 'idle';
    let mcResolvedSkin = null;
    let mcLookupTimer = null;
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
      indicatorEl.hidden = false;
      indicatorEl.style.width = `${targetBtn.offsetWidth}px`;
      indicatorEl.style.height = `${targetBtn.offsetHeight}px`;
      indicatorEl.style.transform = `translate3d(${targetBtn.offsetLeft}px, ${targetBtn.offsetTop}px, 0)`;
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
    }

    function renderBudgetSliderVisual() {
      const rushFee = getTurnaroundRushFee(packageId, turnaround);
      const clampedPct = Math.max(0, Math.min(100, currentPct));
      if (rangeFillEl) rangeFillEl.style.width = `${clampedPct}%`;
      if (rangeThumbEl) rangeThumbEl.style.left = `${clampedPct}%`;
      if (rushNoteEl) {
        rushNoteEl.hidden = rushFee <= 0;
        if (rushFee > 0) rushNoteEl.textContent = `+$${rushFee} rush`;
      }
      if (budgetReadoutEl) {
        budgetReadoutEl.textContent = formatBudgetLabel(
          packageId,
          clampBudgetForPackage(packageId, displayBudget, bundleCount),
          bundleCount,
          rushFee
        );
      }
      if (sliderEl) {
        const activePkg = getPackageOption(packageId, bundleCount);
        const clampedVal = clampBudgetForPackage(packageId, budget, bundleCount);
        const totalMin = activePkg.minBudget + rushFee;
        const totalMax = activePkg.maxBudget + rushFee;
        const totalNow = clampedVal + rushFee;
        sliderEl.setAttribute('aria-valuemin', String(totalMin));
        sliderEl.setAttribute('aria-valuemax', String(totalMax));
        sliderEl.setAttribute('aria-valuenow', String(totalNow));
        sliderEl.setAttribute(
          'aria-valuetext',
          formatBudgetLabel(packageId, clampedVal, bundleCount, rushFee)
        );
      }
    }

    function syncBudgetScaleLabels() {
      const activePkg = getPackageOption(packageId, bundleCount);
      const rushFee = getTurnaroundRushFee(packageId, turnaround);
      if (sliderLabelEl) {
        sliderLabelEl.textContent = activePkg.isMonthly
          ? 'Monthly Retainer Budget'
          : 'Estimated Budget';
      }
      if (budgetMinLabelEl) {
        budgetMinLabelEl.textContent = `$${(activePkg.minBudget + rushFee).toLocaleString('en-US')}${activePkg.isMonthly ? ' / mo' : ''}`;
      }
      if (budgetMaxLabelEl) {
        budgetMaxLabelEl.textContent = `$${(activePkg.maxBudget + rushFee).toLocaleString('en-US')}+${activePkg.isMonthly ? ' / mo' : ''}`;
      }
    }

    function springSliderTo(nextPct) {
      targetPct = Math.min(100, Math.max(0, Number.isFinite(nextPct) ? nextPct : 0));
      if (prefersReducedMotion) {
        if (sliderAnimId !== null) {
          cancelAnimationFrame(sliderAnimId);
          sliderAnimId = null;
        }
        currentPct = targetPct;
        displayBudget = budgetFromProgressRatio(packageId, targetPct / 100, bundleCount);
        renderBudgetSliderVisual();
        return;
      }
      if (sliderAnimId !== null) return;

      const tickSlider = () => {
        const delta = targetPct - currentPct;
        if (Math.abs(delta) <= 0.04) {
          currentPct = targetPct;
          displayBudget = budgetFromProgressRatio(packageId, targetPct / 100, bundleCount);
          renderBudgetSliderVisual();
          sliderAnimId = null;
          return;
        }
        const damping = isSliderDragging ? 0.36 : 0.22;
        currentPct += delta * damping;
        displayBudget = budgetFromProgressRatio(packageId, currentPct / 100, bundleCount);
        renderBudgetSliderVisual();
        sliderAnimId = requestAnimationFrame(tickSlider);
      };
      sliderAnimId = requestAnimationFrame(tickSlider);
    }

    function syncInquiryPackageUI() {
      const activePkg = getPackageOption(packageId, bundleCount);
      if (bundlePriceEl) bundlePriceEl.textContent = getPackageOption('bundle', bundleCount).priceTag;
      if (bundleSubEl) bundleSubEl.textContent = getPackageOption('bundle', bundleCount).subtitle;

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
      if (bundleReadout) bundleReadout.textContent = `${bundleCount} thumbnails`;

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

      syncBudgetScaleLabels();
      renderBudgetSliderVisual();
      requestAnimationFrame(syncInquiryIndicators);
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
      if (contactDiscordBtn) contactDiscordBtn.setAttribute('aria-expanded', 'true');
      if (stickyCtaBtn) stickyCtaBtn.setAttribute('aria-expanded', 'true');
      syncStickyCta();
      if (window.syncChromeLoop) window.syncChromeLoop();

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
      }
    }

    function closeCommissionInquiry() {
      if (!inquiryOverlay || !isInquiryOpen) return;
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
      if (window.syncChromeLoop) window.syncChromeLoop();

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

    function renderTurnaroundOptionsForPackage(nextPackageId) {
      const options = getTurnaroundOptionsForPackage(nextPackageId);
      if (!turnaroundMenu || options.length === 0) {
        turnaround = '';
        setTurnaroundOpen(false);
        return;
      }

      const validValues = options.map((o) => o.value);
      const nextChoice = validValues.includes(turnaround) ? turnaround : options[0].value;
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

    if (turnaroundTrigger) {
      turnaroundTrigger.addEventListener('click', () => setTurnaroundOpen(!isTurnaroundOpen));
      turnaroundTrigger.addEventListener('keydown', (e) => {
        const pkgOpts = getTurnaroundOptionsForPackage(packageId).map((o) => o.value);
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

    if (typeof ResizeObserver === 'function' && pkgContainer) {
      new ResizeObserver(syncInquiryIndicators).observe(pkgContainer);
      if (bundleOptions) new ResizeObserver(syncInquiryIndicators).observe(bundleOptions);
      if (cadenceOptions) new ResizeObserver(syncInquiryIndicators).observe(cadenceOptions);
    }

    // Fluid Slider
    function applySliderClientX(clientX) {
      if (!sliderEl) return;
      const rect = sliderEl.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      budget = budgetFromProgressRatio(packageId, ratio, bundleCount);
      springSliderTo(ratio * 100);
    }

    if (sliderEl) {
      sliderEl.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        sliderEl.focus({ preventScroll: true });
        sliderEl.setPointerCapture(e.pointerId);
        isSliderDragging = true;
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
        springSliderTo(getBudgetProgressPercent(packageId, budget, bundleCount));
      };
      sliderEl.addEventListener('pointerup', finishSliderDrag);
      sliderEl.addEventListener('pointercancel', finishSliderDrag);
      sliderEl.addEventListener('keydown', (e) => {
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
            headers: { 'Content-Type': file.type || 'application/octet-stream' },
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
      if (errors.channel && channelInput) channelInput.focus();
      else if (errors.videoTitle && videoTitleInput) videoTitleInput.focus();
      else if (errors.description && descriptionInput) descriptionInput.focus();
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
      const validation = validateInquiryForm({ channel, videoTitle, description });
      if (!validation.valid) {
        applyValidationErrors(validation.errors);
        setInquiryStatus('Please fill in the highlighted fields before continuing.', 'error');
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

      return formatInquiryBrief({
        packageId,
        bundleCount,
        retainerCadence,
        customCadence: customCadenceInput ? customCadenceInput.value : '',
        budget: clampBudgetForPackage(packageId, budget, bundleCount),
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
      });
    }

    async function handleCopyBrief() {
      const channel = channelInput ? channelInput.value : '';
      const videoTitle = videoTitleInput ? videoTitleInput.value : '';
      const description = descriptionInput ? descriptionInput.value : '';
      const validation = validateInquiryForm({ channel, videoTitle, description });
      if (!validation.valid) {
        applyValidationErrors(validation.errors);
        setInquiryStatus('Please fill in the highlighted fields before continuing.', 'error');
        return;
      }

      const pendingUploads = attachments.map((a) => uploadPromises.get(a.id)).filter(Boolean);
      const pendingSkin = mcMode === 'upload' ? mcSkinUploadPromise : null;
      if (pendingUploads.length > 0 || pendingSkin) {
        setInquiryStatus('Finishing image upload…', 'info');
        await Promise.all([...pendingUploads, pendingSkin].filter(Boolean));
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

    syncInquiryPackageUI();

    /* ----------------------------------------------------------------------
       08. Footer Year & Client-Side Inspection / Asset-Drag Protection
       ---------------------------------------------------------------------- */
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
