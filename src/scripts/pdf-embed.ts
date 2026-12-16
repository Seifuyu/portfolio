import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = workerSrc;

/** Draw PDFs with PDF.js so they show even when iframe/object viewers stay blank. */
export function bindPdfEmbeds() {
  document.querySelectorAll<HTMLElement>('[data-pdf]').forEach((root) => {
    if (root.dataset.pdfBound === 'true') return;
    const src = root.dataset.pdf?.trim();
    if (!src) return;
    root.dataset.pdfBound = 'true';
    void mount(root, src);
  });
}

async function mount(root: HTMLElement, src: string) {
  const toolbar = document.createElement('div');
  toolbar.className = 'pdf-toolbar';

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.textContent = 'Previous';

  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = 'Next';

  const label = document.createElement('span');
  label.className = 'pdf-page';
  label.textContent = 'Loading…';

  toolbar.append(prev, label, next);

  const stage = document.createElement('div');
  stage.className = 'pdf-stage';
  const canvas = document.createElement('canvas');
  stage.append(canvas);

  root.replaceChildren(toolbar, stage);

  try {
    const pdf = await getDocument({ url: src }).promise;
    let pageNumber = 1;
    let renderTask: { cancel: () => void } | null = null;

    const paint = async () => {
      renderTask?.cancel();
      const page = await pdf.getPage(pageNumber);
      const base = page.getViewport({ scale: 1 });
      const width = stage.clientWidth || root.clientWidth || 800;
      const scale = width / base.width;
      const viewport = page.getViewport({ scale });
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(viewport.width * ratio);
      canvas.height = Math.floor(viewport.height * ratio);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('No canvas context');
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const task = page.render({ canvas, canvasContext: context, viewport });
      renderTask = task;
      await task.promise;
      label.textContent = `${pageNumber} / ${pdf.numPages}`;
      prev.disabled = pageNumber <= 1;
      next.disabled = pageNumber >= pdf.numPages;
    };

    prev.addEventListener('click', () => {
      if (pageNumber <= 1) return;
      pageNumber -= 1;
      void paint();
    });
    next.addEventListener('click', () => {
      if (pageNumber >= pdf.numPages) return;
      pageNumber += 1;
      void paint();
    });
    window.addEventListener('resize', () => {
      void paint();
    });

    await paint();
  } catch (error) {
    console.error(error);
    label.textContent = 'Could not load the PDF.';
    const fallback = document.createElement('p');
    fallback.innerHTML = `<a href="${src}" target="_blank" rel="noopener">Open the CAADRIA paper (PDF)</a>`;
    root.append(fallback);
  }
}