/** Scale a height-matched row so every item shares one height and the strip stays inside the page. */
export function bindFitImgRows() {
  const rows = document.querySelectorAll<HTMLElement>('.prose .img-row--height-match');
  rows.forEach(fitRowWhenReady);
}

function mediaOf(row: HTMLElement) {
  return Array.from(row.querySelectorAll<HTMLImageElement | HTMLVideoElement>(':scope > img, :scope > video'));
}

function mediaReady(el: HTMLImageElement | HTMLVideoElement): boolean {
  if (el instanceof HTMLImageElement) {
    return el.complete && el.naturalWidth > 0 && el.naturalHeight > 0;
  }
  return el.readyState >= 1 && el.videoWidth > 0 && el.videoHeight > 0;
}

function aspectOf(el: HTMLImageElement | HTMLVideoElement): number {
  if (el instanceof HTMLImageElement) return el.naturalWidth / el.naturalHeight;
  return el.videoWidth / el.videoHeight;
}

function preferredHeight(row: HTMLElement): number {
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;height:var(--img-row-h)';
  row.appendChild(probe);
  const height = probe.getBoundingClientRect().height;
  probe.remove();
  return height;
}

function fitRow(row: HTMLElement) {
  const media = mediaOf(row);
  if (!media.length || media.some((el) => !mediaReady(el))) return;

  const styles = getComputedStyle(row);
  const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
  const available = row.clientWidth;
  if (available <= 0) return;

  const preferred = preferredHeight(row);
  if (preferred <= 0) return;

  const aspects = media.map(aspectOf);
  const totalAtPreferred =
    aspects.reduce((sum, aspect) => sum + preferred * aspect, 0) + gap * Math.max(0, media.length - 1);
  const height = totalAtPreferred > available ? preferred * (available / totalAtPreferred) : preferred;

  row.style.setProperty('--img-row-fit-h', `${height}px`);
}

function fitRowWhenReady(row: HTMLElement) {
  const media = mediaOf(row);
  const retry = () => fitRow(row);

  media.forEach((el) => {
    if (mediaReady(el)) return;
    if (el instanceof HTMLImageElement) {
      el.addEventListener('load', retry, { once: true });
    } else {
      el.addEventListener('loadedmetadata', retry, { once: true });
    }
  });

  retry();

  if (row.dataset.fitBound === 'true') return;
  row.dataset.fitBound = 'true';
  const observer = new ResizeObserver(retry);
  observer.observe(row);
}
