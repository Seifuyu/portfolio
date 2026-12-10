/**
 * Words for the whole site. Change these first.
 * The README explains every field.
 */
export const site = {
  name: 'Philip Li Chun Hong',
  role: 'Undergraduate Student in Design; Neuroscience; and Philosophy',
  intro: 'Portfolio of Selected Works',
  /**
   * Leave this empty until a form service gives you an https address.
   * The contact forms send there once this is a real https URL.
   */
  formEndpoint: 'https://formspree.io/f/mrpkedvv',
} as const;

export function contactAction(endpoint: string = site.formEndpoint): string | null {
  const value = endpoint.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    return url.toString();
  } catch {
    return null;
  }
}
