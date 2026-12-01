/**
 * Optional privacy-conscious analytics hook.
 * Remains completely inactive unless VITE_ANALYTICS_ID is configured in .env.
 */
export function initAnalytics(): void {
  const analyticsId = import.meta.env.VITE_ANALYTICS_ID?.trim();
  if (!analyticsId || typeof document === 'undefined') return;

  if (document.getElementById('portfolio-analytics')) return;
  const script = document.createElement('script');
  script.id = 'portfolio-analytics';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsId)}`;
  document.head.appendChild(script);
}
