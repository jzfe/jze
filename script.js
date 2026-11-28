(function () {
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

  function stepSmoothScroll(state, dtSeconds) {
    const minY = Number.isFinite(state.minY) ? state.minY : 0;
    const maxY = Number.isFinite(state.maxY) ? state.maxY : minY;
    const targetY = clampTarget(state.targetY, minY, maxY);
    const currentY = clampTarget(state.currentY, minY, maxY);
    const damping = Number.isFinite(state.damping) && state.damping > 0 ? state.damping : 7.8;
    const snapThreshold = Number.isFinite(state.snapThreshold) && state.snapThreshold > 0 ? state.snapThreshold : 0.35;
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

  function interpolateCountUp(target, elapsedMs, durationMs = 900) {
    const safeTarget = Number.isFinite(target) && target > 0 ? Math.round(target) : 0;
    if (safeTarget === 0) return 0;
    const safeDuration = Number.isFinite(durationMs) && durationMs > 0 ? durationMs : 0;
    if (safeDuration === 0) return safeTarget;
    const clampedElapsed = Math.min(Math.max(Number.isFinite(elapsedMs) ? elapsedMs : 0, 0), safeDuration);
    const progress = clampedElapsed / safeDuration;
    if (progress >= 1) return safeTarget;
    const eased = 1 - Math.pow(1 - progress, 4);
    return Math.min(safeTarget, Math.round(safeTarget * eased));
  }

  function computeContactFocusState({
    scrollY = 0,
    maxScrollY = 0,
    viewportHeight = 900,
    contactTop = Infinity,
    explicitIntent = null,
  } = {}) {
    if (explicitIntent === 'contact') return true;
    if (explicitIntent === 'browse') return false;
    if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) return false;
    if (!Number.isFinite(maxScrollY) || maxScrollY <= 0) return false;

    const safeScrollY = Number.isFinite(scrollY) ? Math.max(0, scrollY) : 0;
    const distanceFromBottom = Math.max(0, maxScrollY - safeScrollY);
    const contactVisibleTop = Number.isFinite(contactTop) && contactTop <= viewportHeight * 0.48;
    const atBottomFocus =
      distanceFromBottom <= 28 &&
      Number.isFinite(contactTop) &&
      contactTop < viewportHeight * 0.78;

    return Boolean(contactVisibleTop || atBottomFocus);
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

  function normalizeWorkImages(rawImages, fallbackImages = []) {
    const normalizeRawList = (list) => {
      if (!Array.isArray(list)) return [];
      const cleaned = [];
      for (const entry of list) {
        let rawSrc = '';
        let rawAlt = '';
        let rawTitle = '';
        if (typeof entry === 'string') {
          rawSrc = entry.trim();
        } else if (entry && typeof entry === 'object') {
          const candidate = typeof entry.src === 'string'
            ? entry.src
            : typeof entry.url === 'string'
              ? entry.url
              : '';
          rawSrc = candidate.trim();
          if (typeof entry.alt === 'string') rawAlt = entry.alt.trim();
          if (typeof entry.title === 'string') rawTitle = entry.title.trim();
        }
        if (!isSafeWorkImageSrc(rawSrc)) continue;
        cleaned.push({ src: rawSrc, alt: rawAlt, title: rawTitle });
      }
      return cleaned;
    };

    const primaryList = normalizeRawList(rawImages);
    const chosenList = primaryList.length > 0 ? primaryList : normalizeRawList(fallbackImages);

    return chosenList.map((item, idx) => {
      const padded = String(idx + 1).padStart(2, '0');
      return {
        index: idx,
        src: item.src,
        alt: item.alt || `Selected artwork ${padded}`,
        ariaLabel: `Inspect artwork ${padded}`,
        title: item.title || padded,
        layoutClass: idx === 0 ? 'work-plate--lead' : idx === 1 ? 'work-plate--side' : '',
      };
    });
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = {
      normalizeWheelDelta,
      clampTarget,
      stepSmoothScroll,
      computeClientsWindowState,
      getExtraCardStaggerMs,
      stepLightboxIndex,
      formatExhibitCounter,
      isBlockedInspectShortcut,
      interpolateCountUp,
      computeContactFocusState,
      normalizeWorkImages,
    };
  }

  if (typeof document === 'undefined') return;

  document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerOffset = 70;
    const lightbox = document.getElementById('work-lightbox');

    const smoothScrollState = {
      currentY: window.scrollY || 0,
      targetY: window.scrollY || 0,
      damping: 5.2,
      snapThreshold: 0.2,
      rafId: null,
      lastTimestamp: 0,
      lastAppliedY: window.scrollY || 0,
    };

    function getMaxScrollY() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function stopSmoothScrollLoop() {
      if (smoothScrollState.rafId !== null) {
        cancelAnimationFrame(smoothScrollState.rafId);
        smoothScrollState.rafId = null;
      }
      smoothScrollState.lastTimestamp = 0;
    }

    function tickSmoothScroll(now) {
      const dtSeconds = smoothScrollState.lastTimestamp
        ? Math.min((now - smoothScrollState.lastTimestamp) / 1000, 0.05)
        : 1 / 60;
      smoothScrollState.lastTimestamp = now;

      const maxY = getMaxScrollY();
      const result = stepSmoothScroll({
        currentY: smoothScrollState.currentY,
        targetY: smoothScrollState.targetY,
        minY: 0,
        maxY,
        damping: smoothScrollState.damping,
        snapThreshold: smoothScrollState.snapThreshold,
      }, dtSeconds);

      smoothScrollState.currentY = result.nextY;
      smoothScrollState.targetY = result.targetY;
      smoothScrollState.lastAppliedY = result.nextY;

      window.scrollTo(0, result.nextY);
      syncActiveNav();
      syncContactFocus();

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

    function smoothScrollToY(targetTop) {
      const maxY = getMaxScrollY();
      const clamped = clampTarget(targetTop, 0, maxY);
      if (prefersReducedMotion) {
        stopSmoothScrollLoop();
        smoothScrollState.currentY = clamped;
        smoothScrollState.targetY = clamped;
        smoothScrollState.lastAppliedY = clamped;
        window.scrollTo(0, clamped);
        return;
      }
      if (smoothScrollState.rafId === null) {
        smoothScrollState.currentY = window.scrollY || 0;
      }
      smoothScrollState.targetY = clamped;
      startSmoothScrollLoop();
    }

    function scrollToElement(el) {
      if (!el) return;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
      smoothScrollToY(top);
    }

    const homeBtn = document.getElementById('home-btn');
    const hireBtn = document.getElementById('hire-btn');
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-scroll-target]'));
    const contactSection = document.getElementById('contact');
    const contactDiscordBtn = document.getElementById('contact-discord-btn');

    let contactFocusIntent = null;

    function syncContactFocus() {
      if (!contactSection) return;
      const focused = computeContactFocusState({
        scrollY: window.scrollY || 0,
        maxScrollY: getMaxScrollY(),
        viewportHeight: window.innerHeight || 900,
        contactTop: contactSection.getBoundingClientRect().top,
        explicitIntent: contactFocusIntent,
      });
      document.body.classList.toggle('is-contact-focused', focused);
    }

    if (homeBtn) {
      homeBtn.addEventListener('click', () => {
        contactFocusIntent = 'browse';
        syncContactFocus();
        smoothScrollToY(0);
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('data-scroll-target');
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        e.preventDefault();
        contactFocusIntent = 'browse';
        syncContactFocus();
        scrollToElement(targetEl);
      });
    });

    if (hireBtn) {
      hireBtn.addEventListener('click', () => {
        contactFocusIntent = 'contact';
        syncContactFocus();
        scrollToElement(contactSection);
        if (contactDiscordBtn) {
          setTimeout(() => {
            contactDiscordBtn.focus({ preventScroll: true });
          }, prefersReducedMotion ? 0 : 620);
        }
      });
    }

    // Active nav highlight on scroll
    function syncActiveNav() {
      const scrollTop = window.scrollY;
      const threshold = window.innerHeight * 0.38;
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

    if (!prefersReducedMotion) {
      window.addEventListener('wheel', (e) => {
        if (e.ctrlKey) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaY) < 1) return;
        if (lightbox && lightbox.open) {
          e.preventDefault();
          return;
        }
        const delta = normalizeWheelDelta(e.deltaY, e.deltaMode, window.innerHeight);
        if (delta === 0) return;
        e.preventDefault();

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
        syncContactFocus();
      }, { passive: false });
    }

    let scrollRaf = null;
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY || 0;
      if (Math.abs(currentScrollY - smoothScrollState.lastAppliedY) > 2) {
        stopSmoothScrollLoop();
        smoothScrollState.currentY = currentScrollY;
        smoothScrollState.targetY = currentScrollY;
        smoothScrollState.lastAppliedY = currentScrollY;
        if (contactFocusIntent === 'contact' && getMaxScrollY() - currentScrollY > 40) {
          contactFocusIntent = null;
        }
      }
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        syncActiveNav();
        syncContactFocus();
      });
    }, { passive: true });

    window.addEventListener('resize', () => {
      const maxY = getMaxScrollY();
      smoothScrollState.currentY = clampTarget(window.scrollY || 0, 0, maxY);
      smoothScrollState.targetY = clampTarget(smoothScrollState.targetY, 0, maxY);
      syncContactFocus();
    }, { passive: true });

    syncActiveNav();
    syncContactFocus();

    // Selected Work Gallery Sync (Single Link Config in config.js)
    const workGridEl = document.getElementById('work-grid');
    const lightboxShell = document.getElementById('lightbox-shell');
    const lightboxWindow = document.getElementById('lightbox-window');
    const lightboxTrack = document.getElementById('lightbox-track');
    const lightboxDotsContainer = document.getElementById('lightbox-dots');
    const lightboxViewport = document.getElementById('lightbox-viewport');
    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
    const lightboxNextBtn = document.getElementById('lightbox-next-btn');

    const fallbackWorkItems = workGridEl
      ? Array.from(workGridEl.querySelectorAll('.work-plate')).map((plate) => {
          const img = plate.querySelector('img');
          return {
            src: plate.getAttribute('data-src') || (img ? img.getAttribute('src') || '' : ''),
            alt: img ? img.getAttribute('alt') || '' : '',
            title: plate.getAttribute('data-title') || '',
          };
        })
      : [];

    const configuredWorkImages =
      window.JZE_SITE_CONFIG && Array.isArray(window.JZE_SITE_CONFIG.workImages)
        ? window.JZE_SITE_CONFIG.workImages
        : null;

    const resolvedWorkItems = normalizeWorkImages(configuredWorkImages, fallbackWorkItems);

    function syncWorkGalleryFromConfig() {
      if (!workGridEl || !lightboxTrack || !lightboxDotsContainer || resolvedWorkItems.length === 0) {
        return;
      }

      const existingPlates = Array.from(workGridEl.querySelectorAll('.work-plate[data-lightbox-index]'));
      const existingSlides = Array.from(lightboxTrack.querySelectorAll('.lightbox-slide'));
      const existingDots = Array.from(lightboxDotsContainer.querySelectorAll('.lightbox-dot[data-slide-index]'));

      const domMatchesConfig =
        existingPlates.length === resolvedWorkItems.length &&
        existingSlides.length === resolvedWorkItems.length &&
        existingDots.length === resolvedWorkItems.length &&
        resolvedWorkItems.every((item, idx) => {
          const plate = existingPlates[idx];
          const plateImg = plate ? plate.querySelector('img') : null;
          const slideImg = existingSlides[idx] ? existingSlides[idx].querySelector('img') : null;
          return (
            plate &&
            plateImg &&
            slideImg &&
            plate.getAttribute('data-src') === item.src &&
            plateImg.getAttribute('src') === item.src &&
            slideImg.getAttribute('src') === item.src
          );
        });

      if (domMatchesConfig) {
        existingPlates.forEach((plate) => {
          const img = plate.querySelector('img');
          if (img) img.referrerPolicy = 'no-referrer';
        });
        existingSlides.forEach((slide) => {
          const img = slide.querySelector('img');
          if (img) img.referrerPolicy = 'no-referrer';
        });
        return;
      }

      const workFrag = document.createDocumentFragment();
      const slidesFrag = document.createDocumentFragment();
      const dotsFrag = document.createDocumentFragment();

      resolvedWorkItems.forEach((item) => {
        const plateBtn = document.createElement('button');
        plateBtn.type = 'button';
        plateBtn.className = item.layoutClass ? `work-plate ${item.layoutClass}` : 'work-plate';
        plateBtn.setAttribute('data-lightbox-index', String(item.index));
        plateBtn.setAttribute('data-src', item.src);
        plateBtn.setAttribute('data-title', item.title);
        plateBtn.setAttribute('aria-label', item.ariaLabel);

        const plateImg = document.createElement('img');
        plateImg.src = item.src;
        plateImg.alt = item.alt;
        plateImg.className = 'work-img';
        plateImg.decoding = 'async';
        plateImg.referrerPolicy = 'no-referrer';
        plateBtn.appendChild(plateImg);
        workFrag.appendChild(plateBtn);

        const slideEl = document.createElement('div');
        slideEl.className = 'lightbox-slide';
        slideEl.setAttribute('data-slide-index', String(item.index));

        const slideImg = document.createElement('img');
        slideImg.src = item.src;
        slideImg.alt = item.alt;
        slideImg.className = 'lightbox-slide-img';
        slideImg.decoding = 'async';
        slideImg.referrerPolicy = 'no-referrer';
        slideEl.appendChild(slideImg);
        slidesFrag.appendChild(slideEl);

        const dotBtn = document.createElement('button');
        dotBtn.type = 'button';
        dotBtn.className = item.index === 0 ? 'lightbox-dot is-active' : 'lightbox-dot';
        dotBtn.setAttribute('data-slide-index', String(item.index));
        dotBtn.setAttribute('aria-label', `Show artwork ${item.index + 1}`);
        dotBtn.setAttribute('aria-selected', item.index === 0 ? 'true' : 'false');
        dotsFrag.appendChild(dotBtn);
      });

      workGridEl.replaceChildren(workFrag);
      lightboxTrack.replaceChildren(slidesFrag);
      lightboxDotsContainer.replaceChildren(dotsFrag);
    }

    syncWorkGalleryFromConfig();

    // Windowed Apple-Style Frosted-Glass Artwork Slider
    const workPlates = Array.from(document.querySelectorAll('.work-plate[data-lightbox-index]'));
    const lightboxSlides = Array.from(document.querySelectorAll('.lightbox-slide'));
    const lightboxDots = Array.from(document.querySelectorAll('.lightbox-dot[data-slide-index]'));

    let activeLightboxIndex = 0;
    let lastLightboxTrigger = null;
    let lightboxCloseTimer = null;

    function renderLightboxFrame(idx, { immediate = false } = {}) {
      const totalSlides = lightboxSlides.length || workPlates.length;
      if (totalSlides === 0 || !lightboxTrack) return;
      activeLightboxIndex = stepLightboxIndex(idx, 0, totalSlides);

      if (immediate || prefersReducedMotion) {
        lightboxTrack.style.transition = 'none';
      }

      lightboxTrack.style.transform = `translate3d(-${activeLightboxIndex * 100}%, 0, 0)`;

      if (immediate && !prefersReducedMotion) {
        void lightboxTrack.offsetWidth;
        lightboxTrack.style.transition = '';
      }

      lightboxSlides.forEach((slide, slideIdx) => {
        slide.classList.toggle('is-active', slideIdx === activeLightboxIndex);
      });

      lightboxDots.forEach((dot, dotIdx) => {
        const isCurrent = dotIdx === activeLightboxIndex;
        dot.classList.toggle('is-active', isCurrent);
        dot.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
    }

    function openLightbox(idx, triggerEl) {
      if (!lightbox) return;
      if (lightboxCloseTimer) {
        clearTimeout(lightboxCloseTimer);
        lightboxCloseTimer = null;
      }
      lastLightboxTrigger = triggerEl || null;
      renderLightboxFrame(idx, { immediate: true });

      if (typeof lightbox.showModal === 'function') {
        if (!lightbox.open) lightbox.showModal();
      } else {
        lightbox.setAttribute('open', '');
      }

      if (prefersReducedMotion) {
        lightbox.classList.add('is-visible');
      } else {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            lightbox.classList.add('is-visible');
          });
        });
      }
    }

    function finishCloseLightbox() {
      if (!lightbox) return;
      lightboxCloseTimer = null;
      if (typeof lightbox.close === 'function') {
        if (lightbox.open) lightbox.close();
      } else {
        lightbox.removeAttribute('open');
      }
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
        lastLightboxTrigger.focus({ preventScroll: true });
      }
    }

    function closeLightbox() {
      if (!lightbox) return;
      if (lightboxCloseTimer) return;
      lightbox.classList.remove('is-visible');

      if (prefersReducedMotion) {
        finishCloseLightbox();
        return;
      }

      lightboxCloseTimer = setTimeout(finishCloseLightbox, 320);
    }

    workPlates.forEach((plate, idx) => {
      plate.addEventListener('click', () => {
        openLightbox(idx, plate);
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', closeLightbox);
    }

    if (lightboxPrevBtn) {
      lightboxPrevBtn.addEventListener('click', () => {
        renderLightboxFrame(activeLightboxIndex - 1);
      });
    }

    if (lightboxNextBtn) {
      lightboxNextBtn.addEventListener('click', () => {
        renderLightboxFrame(activeLightboxIndex + 1);
      });
    }

    lightboxDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetIdx = Number(dot.getAttribute('data-slide-index'));
        if (Number.isFinite(targetIdx)) {
          renderLightboxFrame(targetIdx);
        }
      });
    });

    if (lightboxViewport) {
      let swipeStartX = 0;
      let swipeActive = false;

      lightboxViewport.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        swipeStartX = e.clientX;
        swipeActive = true;
      });

      lightboxViewport.addEventListener('pointerup', (e) => {
        if (!swipeActive) return;
        swipeActive = false;
        const deltaX = e.clientX - swipeStartX;
        if (Math.abs(deltaX) > 42) {
          renderLightboxFrame(activeLightboxIndex + (deltaX < 0 ? 1 : -1));
        }
      });

      lightboxViewport.addEventListener('pointercancel', () => {
        swipeActive = false;
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (
          e.target === lightbox ||
          e.target === lightboxShell ||
          (lightboxWindow && !lightboxWindow.contains(e.target))
        ) {
          closeLightbox();
        }
      });

      lightbox.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeLightbox();
      });

      lightbox.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          renderLightboxFrame(activeLightboxIndex - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          renderLightboxFrame(activeLightboxIndex + 1);
        }
      });
    }

    // Clients Expandable Blurred Window (3 Primary + Smooth Focus Reveal)
    const clientsWindow = document.getElementById('clients-window');
    const clientsExtraViewport = document.getElementById('clients-extra-viewport');
    const clientsExtraGrid = document.getElementById('clients-extra-grid');
    const clientsExpandBtn = document.getElementById('clients-expand-btn');

    if (clientsWindow && clientsExtraViewport && clientsExtraGrid && clientsExpandBtn) {
      const extraCards = Array.from(clientsExtraGrid.querySelectorAll('.client-card'));
      const primaryCount = document.querySelectorAll('.clients-primary-grid .client-card').length || 3;
      const totalClientCount = primaryCount + extraCards.length;
      const expandLabelEl = clientsExpandBtn.querySelector('.clients-expand-label');
      let isClientsExpanded = false;

      extraCards.forEach((card, idx) => {
        card.style.setProperty('--card-delay', `${getExtraCardStaggerMs(idx, true)}ms`);
      });

      function syncClientsAccessibility(expanded) {
        const state = computeClientsWindowState(expanded, totalClientCount, primaryCount);
        clientsExpandBtn.setAttribute('aria-expanded', state.ariaExpanded);
        if (expandLabelEl) {
          expandLabelEl.textContent = state.buttonLabel;
        }
        extraCards.forEach((card) => {
          if (state.extraCardsHidden) {
            card.setAttribute('aria-hidden', 'true');
            card.setAttribute('tabindex', '-1');
          } else {
            card.removeAttribute('aria-hidden');
            card.removeAttribute('tabindex');
          }
        });
      }

      clientsExtraViewport.addEventListener('transitionend', (e) => {
        if (e.target !== clientsExtraViewport || e.propertyName !== 'height') return;
        if (isClientsExpanded) {
          clientsExtraViewport.style.height = 'auto';
        }
        syncContactFocus();
      });

      clientsExpandBtn.addEventListener('click', () => {
        contactFocusIntent = 'browse';
        syncContactFocus();
        isClientsExpanded = !isClientsExpanded;
        syncClientsAccessibility(isClientsExpanded);

        if (prefersReducedMotion) {
          clientsWindow.classList.toggle('is-expanded', isClientsExpanded);
          clientsExtraViewport.style.height = isClientsExpanded ? 'auto' : '';
          return;
        }

        if (isClientsExpanded) {
          const startHeight = clientsExtraViewport.getBoundingClientRect().height;
          clientsExtraViewport.style.transition = 'none';
          clientsExtraViewport.style.height = `${startHeight}px`;
          void clientsExtraViewport.offsetHeight;
          clientsExtraViewport.style.transition = '';

          const targetHeight = clientsExtraGrid.scrollHeight;
          clientsWindow.classList.add('is-expanded');
          clientsExtraViewport.style.height = `${targetHeight}px`;
        } else {
          const currentHeight = clientsExtraViewport.getBoundingClientRect().height;
          clientsExtraViewport.style.transition = 'none';
          clientsExtraViewport.style.height = `${currentHeight}px`;
          void clientsExtraViewport.offsetHeight;
          clientsExtraViewport.style.transition = '';

          clientsWindow.classList.remove('is-expanded');
          clientsExtraViewport.style.height = '';
        }
      });

      syncClientsAccessibility(false);
    }

    // Payment Methods Disclosure Toggle
    const paymentToggleBtn = document.getElementById('payment-toggle-btn');
    const paymentDrawer = document.getElementById('payment-drawer');

    if (paymentToggleBtn && paymentDrawer) {
      paymentToggleBtn.addEventListener('click', () => {
        const nextOpen = !paymentDrawer.classList.contains('is-open');
        paymentDrawer.classList.toggle('is-open', nextOpen);
        paymentToggleBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        paymentDrawer.setAttribute('aria-hidden', nextOpen ? 'false' : 'true');
        contactFocusIntent = 'contact';
        syncContactFocus();
      });
    }

    // Metric Count-Up Animation on Initial Load
    const metricNumbers = Array.from(document.querySelectorAll('.metric-number[data-count-target]'))
      .map((el) => ({
        el,
        target: Number(el.getAttribute('data-count-target')),
      }))
      .filter((item) => Number.isFinite(item.target) && item.target > 0);

    if (metricNumbers.length > 0 && !prefersReducedMotion && typeof requestAnimationFrame === 'function') {
      const countDurationMs = 900;
      const startTime = performance.now();

      metricNumbers.forEach((item) => {
        item.el.textContent = '0';
      });

      function tickCountUp(now) {
        const elapsed = now - startTime;
        metricNumbers.forEach((item) => {
          item.el.textContent = String(interpolateCountUp(item.target, elapsed, countDurationMs));
        });
        if (elapsed < countDurationMs) {
          requestAnimationFrame(tickCountUp);
        } else {
          metricNumbers.forEach((item) => {
            item.el.textContent = String(item.target);
          });
        }
      }

      requestAnimationFrame(tickCountUp);
    }

    // Footer Year
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
      footerYear.textContent = new Date().getFullYear().toString();
    }

    // Client-side Inspection & Asset-Drag Protections
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('dragstart', (e) => e.preventDefault());
    document.addEventListener('selectstart', (e) => e.preventDefault());
    document.addEventListener('copy', (e) => e.preventDefault());
    document.addEventListener('cut', (e) => e.preventDefault());

    window.addEventListener('keydown', (e) => {
      if (isBlockedInspectShortcut(e)) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    if ('serviceWorker' in navigator) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let swReloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || swReloading) return;
        swReloading = true;
        window.location.reload();
      });
      navigator.serviceWorker.getRegistrations()
        .then((regs) => regs.forEach((reg) => { reg.update().catch(() => {}); }))
        .catch(() => {});
    }
  });
})();
