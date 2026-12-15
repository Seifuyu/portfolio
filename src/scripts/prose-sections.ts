/** Turn each h2 and its following block into an open <details> (project prose only). */
export function enhanceProseSections(container: HTMLElement): void {
  const headings = Array.from(container.querySelectorAll<HTMLHeadingElement>('h2')).filter(
    (h2) => !h2.closest('details.prose-section'),
  );

  const byParent = new Map<HTMLElement, HTMLHeadingElement[]>();
  for (const h2 of headings) {
    const parent = h2.parentElement;
    if (!parent) continue;
    const list = byParent.get(parent) ?? [];
    list.push(h2);
    byParent.set(parent, list);
  }

  for (const list of byParent.values()) {
    for (let i = list.length - 1; i >= 0; i--) {
      wrapHeadingSection(list[i]!);
    }
  }
}

function isSectionBoundary(node: Node): boolean {
  if (node instanceof HTMLHeadingElement && node.tagName === 'H2') return true;
  return node instanceof HTMLDetailsElement && node.classList.contains('prose-section');
}

function besideForSectionHeading(h2: HTMLHeadingElement): HTMLElement | null {
  const textCol = h2.parentElement;
  if (!textCol) return null;
  const beside = textCol.parentElement;
  if (!beside?.classList.contains('beside')) return null;
  return beside;
}

function wrapHeadingSection(h2: HTMLHeadingElement): void {
  const beside = besideForSectionHeading(h2);
  const parent = h2.parentElement;
  if (!parent) return;

  const details = document.createElement('details');
  details.className = 'prose-section';
  details.open = true;

  const summary = document.createElement('summary');
  const body = document.createElement('div');
  body.className = 'prose-section__body';

  if (beside) {
    const prose = beside.parentElement;
    if (!prose) return;
    prose.insertBefore(details, beside);
    summary.appendChild(h2);
    body.appendChild(beside);
    details.append(summary, body);
    return;
  }

  parent.insertBefore(details, h2);
  summary.appendChild(h2);
  details.append(summary, body);

  let sibling = details.nextSibling;
  while (sibling) {
    if (isSectionBoundary(sibling)) break;
    const next = sibling.nextSibling;
    body.appendChild(sibling);
    sibling = next;
  }
}