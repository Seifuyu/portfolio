/** Muted looping videos marked with `data-loop` (project hero + prose rows). */
export function bindLoopVideos() {
  const root = document.documentElement;
  if (root.dataset.loopsBound === 'true') return;
  root.dataset.loopsBound = 'true';

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const settle = () => {
    document.querySelectorAll('video[data-loop]').forEach((node) => {
      if (!(node instanceof HTMLVideoElement)) return;
      if (node.closest('[hidden]')) {
        node.pause();
        return;
      }
      if (motion.matches) {
        node.autoplay = false;
        node.controls = true;
        node.pause();
        return;
      }
      node.controls = false;
      node.play().catch(() => {});
    });
  };

  settle();
  motion.addEventListener('change', settle);
}