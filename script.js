(function () {
  function isStatsGateLocked(state) {
    if (!state || state.bypassed) return false;
    const totalStages = state.totalStages || 0;
    if (totalStages <= 0) return false;
    if (!state.hasActivated) return true;
    if (state.activeIndex < totalStages - 1) return true;
    if (!state.isStageReady) return true;
    return false;
  }

  function clampScrollYForStats(params) {
    const scrollY = params.scrollY;
    const statsTop = params.statsTop;
    if (!params.gateLocked) return scrollY;
    if (scrollY > statsTop) return statsTop;
    return scrollY;
  }

  function resolveStatsWheelAction(params) {
    const deltaY = params.deltaY;
    if (Math.abs(deltaY) < 4) {
      return { action: 'none', preventDefault: false };
    }
    if (params.bypassed || (params.totalStages || 0) <= 0) {
      return { action: 'none', preventDefault: false };
    }

    const totalStages = params.totalStages;
    const vh = params.viewportHeight;
    const goingDown = deltaY > 0;
    const isInside = params.rectTop <= vh * 0.24 && params.rectBottom >= vh * 0.76;
    const nextScrollY = params.scrollY + deltaY;
    const isEnteringOrCrossingDown = goingDown && (
      (params.rectTop <= vh * 0.45 && params.rectBottom > 0) ||
      nextScrollY >= params.statsTop - 4
    );

    if (goingDown) {
      if (!params.hasActivated && isEnteringOrCrossingDown) {
        return { action: 'activate-first', targetIndex: 0, preventDefault: true };
      }
      if (params.hasActivated && (isInside || isEnteringOrCrossingDown)) {
        if (!params.isStageReady || params.now < params.cooldownUntil) {
          return { action: 'hold', preventDefault: true };
        }
        if (params.activeIndex < totalStages - 1) {
          return { action: 'advance', targetIndex: params.activeIndex + 1, preventDefault: true };
        }
        return { action: 'none', preventDefault: false };
      }
      return { action: 'none', preventDefault: false };
    }

    if (isInside) {
      if (!params.isStageReady || params.now < params.cooldownUntil) {
        return { action: 'hold', preventDefault: true };
      }
      if (params.activeIndex > 0) {
        return { action: 'retreat', targetIndex: params.activeIndex - 1, preventDefault: true };
      }
    }

    return { action: 'none', preventDefault: false };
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

  function computeCascadeSlot(cardIndex, activeIndex, totalCards) {
    if (totalCards <= 0) return 0;
    const normalizedActive = ((activeIndex % totalCards) + totalCards) % totalCards;
    return ((cardIndex - normalizedActive) % totalCards + totalCards) % totalCards;
  }

  function advanceGalleryIndex(activeIndex, totalCards) {
    if (totalCards <= 0) return 0;
    return (((activeIndex + 1) % totalCards) + totalCards) % totalCards;
  }

  function shouldSnapWithoutTransition(prevSlot, nextSlot, totalCards) {
    if (totalCards < 4) return false;
    return prevSlot === totalCards - 1 && nextSlot === totalCards - 2;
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

  if (typeof module === 'object' && module.exports) {
    module.exports = {
      isStatsGateLocked,
      clampScrollYForStats,
      resolveStatsWheelAction,
      normalizeWheelDelta,
      clampTarget,
      stepSmoothScroll,
      computeCascadeSlot,
      advanceGalleryIndex,
      shouldSnapWithoutTransition,
      isBlockedInspectShortcut,
    };
  }

  if (typeof document === 'undefined') return;

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const siteBg = document.querySelector('.site-background');

  const heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    if (heroImage.complete) {
      heroImage.style.opacity = '1';
    } else {
      heroImage.addEventListener('load', () => {
        heroImage.style.opacity = '1';
      });
    }
  }

  // Navigation Pill Smooth Sliding Indicator
  const indicator = document.querySelector('.nav-pill-indicator');
  const navButtons = document.querySelectorAll('.nav-pill-btn');

  function updateIndicator(targetBtn, animate = true) {
    if (!indicator || !targetBtn) return;
    if (!animate) {
      indicator.style.transition = 'none';
    } else {
      indicator.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), width 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';
    }

    const parent = indicator.offsetParent;
    let left = targetBtn.offsetLeft;
    let width = targetBtn.offsetWidth;
    if (parent) {
      const parentRect = parent.getBoundingClientRect();
      const btnRect = targetBtn.getBoundingClientRect();
      left = btnRect.left - parentRect.left;
      width = btnRect.width;
    }

    indicator.style.transform = `translateX(${left}px)`;
    indicator.style.width = `${width}px`;
    indicator.style.opacity = '1';

    if (!animate) {
      void indicator.offsetWidth; // Force reflow
      indicator.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), width 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';
    }
  }

  // Initialize indicator only if a button starts active
  const initialActive = document.querySelector('.nav-pill-btn.active');
  if (initialActive) {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        updateIndicator(initialActive, false);
      });
    } else {
      setTimeout(() => updateIndicator(initialActive, false), 50);
    }
  } else if (indicator) {
    indicator.style.opacity = '0';
  }

  let viewportSyncRaf = null;
  function handleViewportOrZoomChange() {
    if (viewportSyncRaf) return;
    viewportSyncRaf = requestAnimationFrame(() => {
      viewportSyncRaf = null;
      const currentActive = document.querySelector('.nav-pill-btn.active');
      if (currentActive) {
        updateIndicator(currentActive, false);
      }
      refreshCachedStatsTop();
      updateScrollFocus();
    });
  }

  window.addEventListener('resize', handleViewportOrZoomChange, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', handleViewportOrZoomChange, { passive: true });
  }
  if (typeof ResizeObserver === 'function') {
    const layoutObserver = new ResizeObserver(handleViewportOrZoomChange);
    const heroContainerEl = document.querySelector('.hero-container');
    const navLinksEl = document.querySelector('.nav-pill-links');
    if (heroContainerEl) layoutObserver.observe(heroContainerEl);
    if (navLinksEl) layoutObserver.observe(navLinksEl);
  }

  // Frosted-glass bottom toast notification helper
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('nav-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'nav-toast';
      toast.className = 'nav-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  const workBtn = document.getElementById('work-btn');
  const craftBtn = document.getElementById('craft-btn');
  const homeBtn = document.getElementById('home-btn');
  const shopBtn = document.getElementById('shop-btn');
  const hireBtn = document.getElementById('hire-btn');
  const heroExploreBtn = document.getElementById('hero-explore-btn');
  const contactCard = document.getElementById('contact-card');
  const contactDiscordBtn = document.getElementById('contact-discord-btn');
  let highlightTimer = null;

  function setActiveNavButton(targetBtn) {
    if (!targetBtn) {
      navButtons.forEach(btn => btn.classList.remove('active'));
      if (indicator) {
        indicator.style.opacity = '0';
      }
      return;
    }
    if (!targetBtn.classList.contains('active')) {
      navButtons.forEach(btn => btn.classList.remove('active'));
      targetBtn.classList.add('active');
      updateIndicator(targetBtn, true);
    }
  }

  function scrollToSection(id, block = 'center', options = {}) {
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = rect.top + window.scrollY;
    let targetY = docTop;
    if (block === 'center') {
      targetY = docTop - Math.max(0, (window.innerHeight - rect.height) * 0.5);
    } else if (block === 'end') {
      targetY = docTop - (window.innerHeight - rect.height);
    }
    smoothScrollTo(targetY, options);
  }

  if (workBtn) {
    workBtn.addEventListener('click', () => {
      setActiveNavButton(workBtn);
      scrollToSection('gallery', 'center');
    });
  }

  if (heroExploreBtn) {
    heroExploreBtn.addEventListener('click', () => {
      setActiveNavButton(workBtn);
      scrollToSection('gallery', 'center');
    });
  }

  if (craftBtn) {
    craftBtn.addEventListener('click', () => {
      setActiveNavButton(craftBtn);
      scrollToSection('services', 'center');
    });
  }

  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      navScrollingToContact = false;
      clearTimeout(navBypassTimer);
      setActiveNavButton(null);
      smoothScrollTo(0, { damping: 7.2 });
    });
  }

  if (hireBtn) {
    hireBtn.addEventListener('click', () => {
      bypassStatsGate = true;
      navScrollingToContact = true;
      clearTimeout(navBypassTimer);
      navBypassTimer = setTimeout(() => {
        navScrollingToContact = false;
      }, 1400);

      navButtons.forEach(btn => btn.classList.remove('active'));
      hireBtn.classList.add('active');
      updateIndicator(hireBtn, true);
      scrollToSection('contact', 'center', { damping: 7.0 });
      if (contactCard && !prefersReducedMotion) {
        contactCard.classList.add('is-highlighted');
        clearTimeout(highlightTimer);
        highlightTimer = setTimeout(() => {
          contactCard.classList.remove('is-highlighted');
        }, 700);
      }
      if (contactDiscordBtn) {
        setTimeout(() => {
          contactDiscordBtn.focus({ preventScroll: true });
        }, prefersReducedMotion ? 0 : 480);
      }
    });
  }

  // Contact card cursor sheen (Apple frosted depth)
  if (contactCard && !prefersReducedMotion) {
    let sheenRaf = null;
    let cardRect = null;
    let lastX = 0;
    let lastY = 0;

    contactCard.addEventListener('pointerenter', () => {
      cardRect = contactCard.getBoundingClientRect();
    }, { passive: true });

    contactCard.addEventListener('pointermove', (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (sheenRaf) return;
      sheenRaf = requestAnimationFrame(() => {
        sheenRaf = null;
        if (!cardRect) cardRect = contactCard.getBoundingClientRect();
        contactCard.style.setProperty('--mx', `${lastX - cardRect.left}px`);
        contactCard.style.setProperty('--my', `${lastY - cardRect.top}px`);
      });
    }, { passive: true });

    contactCard.addEventListener('pointerleave', () => {
      cardRect = null;
    });
  }

  // Contact Card Bottom-to-Top Payment Window Toggle
  const contactCardWrapper = document.getElementById('contact-card-wrapper');
  const paymentToggleBtn = document.getElementById('payment-toggle-btn');
  const paymentDrawer = document.getElementById('payment-drawer');

  function setPaymentWindowOpen(open) {
    if (!contactCardWrapper || !paymentToggleBtn || !paymentDrawer) return;
    contactCardWrapper.classList.toggle('is-payment-open', open);
    paymentToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    paymentToggleBtn.setAttribute('aria-label', open ? 'Hide payment methods' : 'Show payment methods');
    paymentDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  if (contactCardWrapper && paymentToggleBtn && paymentDrawer) {
    paymentToggleBtn.addEventListener('click', () => {
      const nextOpen = !contactCardWrapper.classList.contains('is-payment-open');
      setPaymentWindowOpen(nextOpen);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && contactCardWrapper.classList.contains('is-payment-open')) {
        setPaymentWindowOpen(false);
        paymentToggleBtn.focus({ preventScroll: true });
      }
    });
  }

  // Batch scroll background parallax, nav pill sync, corner aura & section focus in a single rAF
  const contactSec = document.getElementById('contact');
  const statsShowcase = document.getElementById('stats');
  const statCornerAura = document.getElementById('stat-corner-aura');
  const statStages = Array.from(document.querySelectorAll('.stat-stage'));
  const focusSections = Array.from(document.querySelectorAll('.scroll-focus-section'));
  const statsFocusIdx = focusSections.indexOf(statsShowcase);

  let activeStatIndex = 0;
  let isStageReady = false;
  let hasActivatedStats = false;
  let bypassStatsGate = false;
  let navScrollingToContact = false;
  let navBypassTimer = null;
  let countRafId = null;
  let stageUnlockTimer = null;
  let wheelCooldownUntil = 0;
  let lastPrimaryIdx = 0;

  const statsGate = {
    isStatsGateLocked,
    clampScrollYForStats,
    resolveStatsWheelAction,
  };

  const smoothScroll = {
    normalizeWheelDelta,
    clampTarget,
    stepSmoothScroll,
  };

  let cachedStatsTop = 0;
  function refreshCachedStatsTop() {
    if (!statsShowcase) {
      cachedStatsTop = 0;
      return 0;
    }
    cachedStatsTop = Math.round(statsShowcase.getBoundingClientRect().top + window.scrollY);
    return cachedStatsTop;
  }

  function getStatsTop() {
    return cachedStatsTop;
  }

  refreshCachedStatsTop();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshCachedStatsTop);
  }
  window.addEventListener('load', refreshCachedStatsTop);

  let smoothCurrentY = window.scrollY;
  let smoothTargetY = window.scrollY;
  let smoothDamping = 7.6;
  let smoothRafId = null;
  let smoothLastTime = 0;
  let isApplyingSmoothScroll = false;
  let lastAppliedScrollY = window.scrollY;

  function getMaxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function applyWindowScrollY(nextY) {
    isApplyingSmoothScroll = true;
    lastAppliedScrollY = nextY;
    window.scrollTo(0, nextY);
    isApplyingSmoothScroll = false;
  }

  function stopSmoothScroll(syncToWindow = true) {
    if (smoothRafId) {
      cancelAnimationFrame(smoothRafId);
      smoothRafId = null;
    }
    smoothLastTime = 0;
    if (syncToWindow) {
      smoothCurrentY = window.scrollY;
      smoothTargetY = window.scrollY;
      lastAppliedScrollY = window.scrollY;
    }
  }

  function stepSmoothFrame(now) {
    if (!smoothLastTime) {
      smoothLastTime = now;
    }
    const dtSeconds = Math.min(Math.max((now - smoothLastTime) / 1000, 0), 0.05);
    smoothLastTime = now;

    const gateLocked = statsShowcase && statStages.length > 0 && isGateCurrentlyLocked();
    const maxAllowedY = gateLocked ? Math.min(getMaxScrollY(), getStatsTop()) : getMaxScrollY();

    const step = smoothScroll.stepSmoothScroll({
      currentY: smoothCurrentY,
      targetY: smoothTargetY,
      minY: 0,
      maxY: maxAllowedY,
      damping: smoothDamping,
      snapThreshold: 0.35,
    }, dtSeconds);

    smoothCurrentY = step.nextY;
    smoothTargetY = step.targetY;
    applyWindowScrollY(smoothCurrentY);

    if (step.settled) {
      smoothRafId = null;
      smoothLastTime = 0;
      return;
    }

    smoothRafId = requestAnimationFrame(stepSmoothFrame);
  }

  function ensureSmoothRaf() {
    if (smoothRafId) return;
    smoothLastTime = 0;
    smoothRafId = requestAnimationFrame(stepSmoothFrame);
  }

  function smoothScrollTo(targetY, { damping = 7.4, immediate = false } = {}) {
    const gateLocked = statsShowcase && statStages.length > 0 && isGateCurrentlyLocked();
    const maxAllowedY = gateLocked ? Math.min(getMaxScrollY(), getStatsTop()) : getMaxScrollY();
    const clampedTarget = smoothScroll.clampTarget(targetY, 0, maxAllowedY);

    if (prefersReducedMotion || immediate) {
      stopSmoothScroll(false);
      smoothCurrentY = clampedTarget;
      smoothTargetY = clampedTarget;
      applyWindowScrollY(clampedTarget);
      return;
    }

    if (!smoothRafId) {
      smoothCurrentY = window.scrollY;
    }
    smoothTargetY = clampedTarget;
    smoothDamping = damping;
    ensureSmoothRaf();
  }

  function isGateCurrentlyLocked() {
    return statsGate.isStatsGateLocked({
      totalStages: statStages.length,
      activeIndex: activeStatIndex,
      isStageReady,
      hasActivated: hasActivatedStats,
      bypassed: bypassStatsGate,
    });
  }

  function syncCornerAura(isStatsActive) {
    if (!statCornerAura) return;
    if (isStatsActive && statStages[activeStatIndex]) {
      statCornerAura.dataset.activeAura = statStages[activeStatIndex].dataset.aura || '';
    } else {
      statCornerAura.dataset.activeAura = '';
    }
  }

  function activateStatStage(targetIdx, { replay = false } = {}) {
    if (statStages.length === 0) return;
    const clampedIdx = Math.max(0, Math.min(statStages.length - 1, targetIdx));
    activeStatIndex = clampedIdx;

    if (countRafId) {
      cancelAnimationFrame(countRafId);
      countRafId = null;
    }
    if (stageUnlockTimer) {
      clearTimeout(stageUnlockTimer);
      stageUnlockTimer = null;
    }

    statStages.forEach((stage, idx) => {
      stage.classList.toggle('is-active', idx === clampedIdx);
      stage.classList.toggle('is-before', idx < clampedIdx);
      if (idx === clampedIdx) {
        stage.removeAttribute('aria-hidden');
      } else {
        stage.setAttribute('aria-hidden', 'true');
      }
    });

    const activeStage = statStages[clampedIdx];
    const valEl = activeStage.querySelector('.stat-value');
    const target = valEl ? parseInt(valEl.getAttribute('data-target') || '0', 10) : 0;
    const suffix = valEl ? (valEl.getAttribute('data-suffix') || '') : '';

    if (hasActivatedStats) {
      syncCornerAura(true);
    }

    if (prefersReducedMotion) {
      if (valEl) valEl.textContent = `${target}${suffix}`;
      activeStage.dataset.completed = 'true';
      activeStage.classList.add('is-label-visible');
      isStageReady = true;
      if (statsShowcase) statsShowcase.classList.add('is-scroll-ready');
      return;
    }

    if (activeStage.dataset.completed === 'true' && !replay) {
      if (valEl) valEl.textContent = `${target}${suffix}`;
      activeStage.classList.add('is-label-visible');
      isStageReady = true;
      if (statsShowcase) statsShowcase.classList.add('is-scroll-ready');
      return;
    }

    isStageReady = false;
    if (statsShowcase) statsShowcase.classList.remove('is-scroll-ready');
    activeStage.classList.remove('is-label-visible');
    if (valEl) valEl.textContent = `0${suffix}`;

    const duration = 800;
    const startTime = performance.now();

    function stepCount(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.round(eased * target);
      if (valEl) valEl.textContent = `${currentVal}${suffix}`;

      if (progress < 1) {
        countRafId = requestAnimationFrame(stepCount);
      } else {
        countRafId = null;
        if (valEl) valEl.textContent = `${target}${suffix}`;
        activeStage.dataset.completed = 'true';
        activeStage.classList.add('is-label-visible');
        stageUnlockTimer = setTimeout(() => {
          stageUnlockTimer = null;
          isStageReady = true;
          if (statsShowcase) statsShowcase.classList.add('is-scroll-ready');
        }, 420);
      }
    }

    countRafId = requestAnimationFrame(stepCount);
  }

  if (prefersReducedMotion) {
    statStages.forEach(stage => {
      const valEl = stage.querySelector('.stat-value');
      if (valEl) {
        const target = valEl.getAttribute('data-target') || '0';
        const suffix = valEl.getAttribute('data-suffix') || '';
        valEl.textContent = `${target}${suffix}`;
      }
      stage.dataset.completed = 'true';
      stage.classList.add('is-label-visible');
    });
    isStageReady = true;
    if (statsShowcase) statsShowcase.classList.add('is-scroll-ready');
  }

  function updateScrollFocus() {
    if (focusSections.length === 0) return;

    const vh = window.innerHeight;
    const sy = window.scrollY;
    const docH = document.documentElement.scrollHeight;
    const atTop = sy <= 36;
    const atBottom = sy + vh >= docH - 48;
    const targetY = vh * 0.46;

    const metrics = focusSections.map(el => {
      const r = el.getBoundingClientRect();
      const wasPast = el.classList.contains('is-past');
      const wasUpcoming = el.classList.contains('is-upcoming');
      const top = r.top;
      const bottom = r.bottom;
      const mid = (top + bottom) * 0.5;
      return { el, top, bottom, mid, wasPast, wasUpcoming };
    });

    let primaryIdx = 0;
    if (!atTop) {
      let bestDist = Infinity;
      metrics.forEach((m, idx) => {
        if (m.bottom <= 0 || m.top >= vh) return;
        const dist = Math.abs(m.mid - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          primaryIdx = idx;
        }
      });
    }

    const primaryEl = focusSections[primaryIdx];
    const contactVisibleAtBottom = atBottom && contactSec && contactSec.getBoundingClientRect().top < vh * 0.72;
    const isStatsPrimary = !atTop && !contactVisibleAtBottom && primaryEl === statsShowcase;

    if (isStatsPrimary) {
      if (!hasActivatedStats) {
        hasActivatedStats = true;
        const enteredFromBelow = statsFocusIdx !== -1 && lastPrimaryIdx > statsFocusIdx;
        activateStatStage(enteredFromBelow ? statStages.length - 1 : 0);
      } else {
        syncCornerAura(true);
      }
    } else {
      syncCornerAura(false);
    }

    lastPrimaryIdx = primaryIdx;

    if (prefersReducedMotion) {
      focusSections.forEach(el => {
        el.classList.remove('is-past', 'is-upcoming');
      });
      return;
    }

    metrics.forEach((m, idx) => {
      const { el, top, bottom, mid, wasPast, wasUpcoming } = m;
      const isBottomPinned = atBottom && bottom > 0 && top < vh &&
        (el.id === 'contact' || el.classList.contains('site-footer'));

      if (idx === primaryIdx || isBottomPinned) {
        el.classList.remove('is-past', 'is-upcoming');
        return;
      }

      const pastEnter = mid < vh * 0.18 || (top < -12 && bottom < vh * 0.43);
      const pastExit = mid > vh * 0.23 && bottom > vh * 0.48;
      const isPast = wasPast ? !pastExit : pastEnter;

      const upcomingEnter = top > vh * 0.9;
      const upcomingExit = top < vh * 0.84;
      const isUpcoming = !isPast && (wasUpcoming ? !upcomingExit : upcomingEnter);

      el.classList.toggle('is-past', isPast);
      el.classList.toggle('is-upcoming', isUpcoming);
    });
  }

  updateScrollFocus();

  window.addEventListener('touchstart', () => {
    stopSmoothScroll(true);
  }, { passive: true });

  window.addEventListener('mousedown', (e) => {
    if (e.clientX >= document.documentElement.clientWidth) {
      stopSmoothScroll(true);
    }
  }, { passive: true });

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!isApplyingSmoothScroll &&
        Math.abs(window.scrollY - lastAppliedScrollY) > 2 &&
        Math.abs(window.scrollY - smoothCurrentY) > 2) {
      stopSmoothScroll(true);
    }

    if (statsShowcase && statStages.length > 0) {
      const statsTop = getStatsTop();
      if (!navScrollingToContact && bypassStatsGate && window.scrollY < statsTop - window.innerHeight * 0.6) {
        bypassStatsGate = false;
      }

      const locked = isGateCurrentlyLocked();
      const clampedY = statsGate.clampScrollYForStats({
        scrollY: window.scrollY,
        statsTop,
        gateLocked: locked,
      });
      if (clampedY !== window.scrollY) {
        applyWindowScrollY(clampedY);
        smoothCurrentY = clampedY;
        smoothTargetY = Math.min(smoothTargetY, clampedY);
        if (!hasActivatedStats) {
          hasActivatedStats = true;
          activateStatStage(0);
        }
      }
    }

    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      if (siteBg && !prefersReducedMotion) {
        const shift = Math.min(window.scrollY * 0.04, 120);
        siteBg.style.transform = `translate3d(0, -${shift}px, 0)`;
      }
      updateScrollFocus();
      const servicesSec = document.getElementById('services');
      if (contactSec && hireBtn && craftBtn && workBtn) {
        const contactTop = contactSec.getBoundingClientRect().top;
        const servicesTop = servicesSec ? servicesSec.getBoundingClientRect().top : Infinity;
        const threshold = window.innerHeight * 0.48;
        if (contactTop <= threshold) {
          navScrollingToContact = false;
          setActiveNavButton(hireBtn);
        } else if (servicesTop <= threshold) {
          setActiveNavButton(craftBtn);
        } else {
          setActiveNavButton(workBtn);
        }
      } else if (contactSec && hireBtn) {
        const contactTop = contactSec.getBoundingClientRect().top;
        const atContactBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 48;
        if (atContactBottom || contactTop <= window.innerHeight * 0.58) {
          navScrollingToContact = false;
          setActiveNavButton(hireBtn);
        } else if (!navScrollingToContact) {
          setActiveNavButton(null);
        }
      }
    });
  }, { passive: true });

  // Gallery Card Infinite Self-Playing Slideshow (Zero hover jitter)
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  const totalCards = galleryCards.length;
  let activeGalleryIndex = Math.max(0, galleryCards.findIndex(c => c.getAttribute('data-slot') === '0'));
  if (activeGalleryIndex === -1) activeGalleryIndex = Math.floor(totalCards / 2);

  let autoSlideTimer = null;

  function getSlotForIndex(cardIndex, activeIndex) {
    if (totalCards === 0) return 0;
    const half = Math.floor(totalCards / 2);
    let rel = ((cardIndex - activeIndex) % totalCards + totalCards) % totalCards;
    if (rel > half) rel -= totalCards;
    return rel;
  }

  let currentSlots = galleryCards.map((_, i) => getSlotForIndex(i, activeGalleryIndex));

  function applyCardSlots(targetIndex) {
    const half = Math.floor(totalCards / 2);
    galleryCards.forEach((card, i) => {
      const prevSlot = currentSlots[i];
      const nextSlot = getSlotForIndex(i, targetIndex);
      currentSlots[i] = nextSlot;

      if (Math.abs(nextSlot - prevSlot) > half) {
        // Wrap silently offstage behind the outer edge instead of crossing center
        const stagingSlot = nextSlot > 0 ? '3' : '-3';
        card.style.transition = 'none';
        card.setAttribute('data-slot', stagingSlot);
        void card.offsetWidth;
        requestAnimationFrame(() => {
          card.style.transition = '';
          card.setAttribute('data-slot', String(nextSlot));
        });
      } else {
        card.setAttribute('data-slot', String(nextSlot));
      }
    });
  }

  function setActiveGalleryIndex(index) {
    if (totalCards === 0) return;
    const wrappedIndex = ((index % totalCards) + totalCards) % totalCards;
    activeGalleryIndex = wrappedIndex;
    applyCardSlots(wrappedIndex);
  }

  function startAutoSlideshow() {
    if (prefersReducedMotion || totalCards < 2) return;
    stopAutoSlideshow();
    autoSlideTimer = setInterval(() => {
      if (!document.hidden) {
        setActiveGalleryIndex(activeGalleryIndex + 1);
      }
    }, 3200);
  }

  function stopAutoSlideshow() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  // Initialize infinite autoplay
  startAutoSlideshow();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoSlideshow();
    } else {
      startAutoSlideshow();
    }
  });

  // Footer Year
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear().toString();
  }

  function snapStatsIntoView() {
    if (!statsShowcase) return;
    const statsTop = getStatsTop();
    if (Math.abs(window.scrollY - statsTop) > 4) {
      smoothScrollTo(statsTop, { damping: 9.2 });
    }
  }

  // Unified Smooth Inertia Wheel & Stats Gate Coordinator
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey || e.deltaY === 0) return;

    const normalizedDelta = smoothScroll.normalizeWheelDelta(e.deltaY, e.deltaMode, window.innerHeight);

    if (statsShowcase && statStages.length > 0) {
      const rect = statsShowcase.getBoundingClientRect();
      const statsTop = getStatsTop();
      const now = performance.now();
      const decision = statsGate.resolveStatsWheelAction({
        deltaY: normalizedDelta,
        scrollY: smoothRafId ? smoothTargetY : window.scrollY,
        statsTop,
        rectTop: rect.top,
        rectBottom: rect.bottom,
        viewportHeight: window.innerHeight,
        hasActivated: hasActivatedStats,
        activeIndex: activeStatIndex,
        totalStages: statStages.length,
        isStageReady,
        now,
        cooldownUntil: wheelCooldownUntil,
        bypassed: bypassStatsGate,
      });

      if (decision.preventDefault) {
        e.preventDefault();
        if (decision.action === 'activate-first') {
          hasActivatedStats = true;
          wheelCooldownUntil = now + 680;
          snapStatsIntoView();
          activateStatStage(0);
        } else if (decision.action === 'advance' || decision.action === 'retreat') {
          wheelCooldownUntil = now + 680;
          snapStatsIntoView();
          activateStatStage(decision.targetIndex);
        } else if (decision.action === 'hold') {
          snapStatsIntoView();
        }
        return;
      }
    }

    if (prefersReducedMotion) return;

    e.preventDefault();
    if (!smoothRafId) {
      smoothCurrentY = window.scrollY;
      smoothTargetY = window.scrollY;
    }

    const gateLocked = statsShowcase && statStages.length > 0 && isGateCurrentlyLocked();
    const maxAllowedY = gateLocked ? Math.min(getMaxScrollY(), getStatsTop()) : getMaxScrollY();
    smoothTargetY = smoothScroll.clampTarget(smoothTargetY + normalizedDelta, 0, maxAllowedY);
    smoothDamping = 7.6;
    ensureSmoothRaf();
  }, { passive: false });

  // Single-Viewport Stats Scroll Stepper (Touch Swipe & Keyboard)
  if (statsShowcase && statStages.length > 0) {
    function isStatsFocusedForPaging() {
      const rect = statsShowcase.getBoundingClientRect();
      const vh = window.innerHeight;
      return rect.top <= vh * 0.24 && rect.bottom >= vh * 0.76;
    }

    let touchStartY = 0;
    let touchStepped = false;

    statsShowcase.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStepped = false;
    }, { passive: true });

    statsShowcase.addEventListener('touchmove', (e) => {
      if (e.touches.length !== 1 || !isStatsFocusedForPaging()) return;
      const deltaY = touchStartY - e.touches[0].clientY;
      const goingDown = deltaY > 0;
      const atBoundary = goingDown
        ? activeStatIndex >= statStages.length - 1
        : activeStatIndex <= 0;

      if (goingDown && !hasActivatedStats && Math.abs(deltaY) > 10) {
        if (e.cancelable) e.preventDefault();
        hasActivatedStats = true;
        touchStepped = true;
        snapStatsIntoView();
        activateStatStage(0);
        return;
      }

      if (!isStageReady || (!atBoundary && Math.abs(deltaY) > 10)) {
        if (e.cancelable) e.preventDefault();
      }

      if (isStageReady && !touchStepped && !atBoundary && Math.abs(deltaY) > 28) {
        touchStepped = true;
        snapStatsIntoView();
        activateStatStage(goingDown ? activeStatIndex + 1 : activeStatIndex - 1);
      }
    }, { passive: false });

    window.addEventListener('keydown', (e) => {
      const rect = statsShowcase.getBoundingClientRect();
      const vh = window.innerHeight;
      const isEnteringOrFocused = isStatsFocusedForPaging() || (rect.top <= vh * 0.45 && rect.bottom > 0);
      if (!isEnteringOrFocused) return;

      const isDownKey = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'End';
      const isUpKey = e.key === 'ArrowUp' || e.key === 'PageUp';

      if (isDownKey && isGateCurrentlyLocked()) {
        e.preventDefault();
        if (!hasActivatedStats) {
          hasActivatedStats = true;
          snapStatsIntoView();
          activateStatStage(0);
          return;
        }
        if (isStageReady && activeStatIndex < statStages.length - 1) {
          snapStatsIntoView();
          activateStatStage(activeStatIndex + 1);
        } else {
          snapStatsIntoView();
        }
        return;
      }

      if (isUpKey && isStatsFocusedForPaging()) {
        if (!isStageReady) {
          e.preventDefault();
          return;
        }
        if (activeStatIndex > 0) {
          e.preventDefault();
          snapStatsIntoView();
          activateStatStage(activeStatIndex - 1);
        }
      }
    });
  }

  // Client-side Inspection, Source-View & Asset-Drag Protections
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  document.addEventListener('selectstart', (e) => {
    e.preventDefault();
  });

  document.addEventListener('copy', (e) => {
    e.preventDefault();
  });

  document.addEventListener('cut', (e) => {
    e.preventDefault();
  });

  window.addEventListener('keydown', (e) => {
    if (isBlockedInspectShortcut(e)) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  // Self-heal if browser/SW served stale cached index.html & keep SW updated
  const staleInstallBtn = document.getElementById('pwa-install-btn');
  const staleInstallModal = document.getElementById('pwa-install-modal');
  if (staleInstallBtn || staleInstallModal) {
    if (staleInstallBtn) staleInstallBtn.remove();
    if (staleInstallModal) staleInstallModal.remove();
    if ('caches' in window) {
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).catch(() => {});
    }
  }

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

  // Offline Connectivity Status
  const offlineIndicator = document.getElementById('offline-indicator');

  function syncOnlineIndicator() {
    if (!offlineIndicator) return;
    offlineIndicator.hidden = navigator.onLine !== false;
  }

  syncOnlineIndicator();
  window.addEventListener('online', syncOnlineIndicator);
  window.addEventListener('offline', syncOnlineIndicator);
});
})();
