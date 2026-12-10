export function bindPreviewFlows(root: ParentNode = document) {
  root.querySelectorAll('[data-preview-flow]').forEach((node) => {
    if (!(node instanceof HTMLElement) || node.dataset.flowBound === 'true') return;
    const scroller = node;
    const track = scroller.querySelector('[data-preview-track]');
    const set = track?.querySelector('[data-preview-set]');
    if (!(track instanceof HTMLElement) || !(set instanceof HTMLElement)) return;

    scroller.dataset.flowBound = 'true';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let paused = motion.matches;
    let scriptScrolls = 0;
    let rafId = 0;
    let resumeTimer = 0;
    let setWidth = 0;
    const pace = 27;
    let lastTick = 0;

    const visible = () =>
      !scroller.closest('[hidden]') && scroller.getBoundingClientRect().width > 0;

    const settleScroll = (value: number) => {
      scriptScrolls += 1;
      scroller.scrollLeft = value;
      requestAnimationFrame(() => {
        scriptScrolls = Math.max(0, scriptScrolls - 1);
      });
    };

    const layout = () => {
      track.querySelectorAll('[data-clone]').forEach((clone) => clone.remove());
      setWidth = set.getBoundingClientRect().width;
      let guard = 0;
      while (setWidth > 0 && track.scrollWidth < scroller.clientWidth + setWidth && guard < 12) {
        const clone = set.cloneNode(true);
        if (!(clone instanceof HTMLElement)) break;
        clone.removeAttribute('data-preview-set');
        clone.setAttribute('data-clone', '');
        clone.setAttribute('aria-hidden', 'true');
        track.append(clone);
        guard += 1;
      }
    };

    const wrap = () => {
      if (setWidth <= 0) return;
      if (scroller.scrollLeft >= setWidth) settleScroll(scroller.scrollLeft - setWidth);
      else if (scroller.scrollLeft < 0) settleScroll(scroller.scrollLeft + setWidth);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible() || paused) return;
      if (lastTick === 0) lastTick = now;
      const step = Math.min(now - lastTick, 48);
      lastTick = now;
      settleScroll(scroller.scrollLeft + (pace * step) / 1000);
      wrap();
      if (!visible() || paused) return;
      rafId = requestAnimationFrame(tick);
    };

    const pause = () => {
      paused = true;
      lastTick = 0;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const start = () => {
      if (motion.matches) return;
      paused = false;
      if (rafId) return;
      lastTick = 0;
      rafId = requestAnimationFrame(tick);
    };

    const resumeSoon = (delay: number) => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        resumeTimer = 0;
        start();
      }, delay);
    };

    const ready = () => {
      layout();
      start();
    };

    scroller.addEventListener('pointerdown', () => pause());
    window.addEventListener('pointerup', () => resumeSoon(180), { passive: true });
    window.addEventListener('pointercancel', () => resumeSoon(180), { passive: true });
    scroller.addEventListener(
      'wheel',
      (event) => {
        pause();
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || event.deltaX === 0) {
          resumeSoon(180);
          return;
        }
        settleScroll(scroller.scrollLeft + event.deltaX);
        wrap();
        event.preventDefault();
        resumeSoon(180);
      },
      { passive: false },
    );
    scroller.addEventListener(
      'scroll',
      () => {
        if (scriptScrolls > 0) return;
        wrap();
        pause();
        resumeSoon(180);
      },
      { passive: true },
    );

    const images = [...set.querySelectorAll('img')].filter(
      (img): img is HTMLImageElement => img instanceof HTMLImageElement,
    );
    const waiting = images.filter((img) => !img.complete);
    if (waiting.length === 0) ready();
    else {
      let pending = waiting.length;
      const done = () => {
        pending -= 1;
        if (pending <= 0) ready();
      };
      waiting.forEach((img) => {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    }

    window.addEventListener('resize', () => {
      const left = scroller.scrollLeft;
      layout();
      settleScroll(left);
      wrap();
    });

    motion.addEventListener('change', () => {
      if (motion.matches) pause();
      else start();
    });

    const panel = scroller.closest('[data-panel]');
    if (panel instanceof HTMLElement) {
      const syncPanel = () => {
        if (panel.hidden) {
          pause();
          return;
        }
        layout();
        wrap();
        start();
      };
      syncPanel();
      const observer = new MutationObserver(syncPanel);
      observer.observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    }
  });
}