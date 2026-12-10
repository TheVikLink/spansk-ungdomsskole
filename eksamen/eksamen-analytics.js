// Privacy-hardened aggregate pageview counts for public spanskeksamen.no routes.
// Mirrors src/visitor-analytics.js: cookieless, zero query params, zero custom events, GPC/DNT opt-out.
(() => {
  try {
    const publicHosts = new Set(['www.spanskeksamen.no', 'spanskeksamen.no']);
    const publicPaths = new Set([
      '/',
      '/10-trinn',
      '/verbboyer',
      '/fsp6219',
      '/fsp6222',
      '/psp5830',
      '/skole',
      '/about',
      '/contact',
      '/privacy',
    ]);
    const normalizePath = (pathname) => {
      const cleaned = String(pathname || '/').replace(/\/index\.html$/u, '/').replace(/\/+$/u, '');
      return cleaned === '' ? '/' : cleaned;
    };
    const currentPath = normalizePath(location.pathname);
    if (location.protocol !== 'https:' || !publicHosts.has(location.hostname) || !publicPaths.has(currentPath)) return;
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.onLine === false) return;
    // Never attach a pre-existing Vercel identity to these aggregate counts.
    if (localStorage.getItem('__va_attribution')) return;
    if (document.referrer) {
      const referrer = new URL(document.referrer);
      if (!['https:', 'http:'].includes(referrer.protocol) || referrer.search || referrer.hash || referrer.username || referrer.password) return;
      const sameOrigin = referrer.origin === location.origin;
      const refPath = normalizePath(referrer.pathname);
      if (sameOrigin) {
        if (!publicPaths.has(refPath)) return;
      } else if (referrer.pathname !== '/') {
        // The vendor's hook cannot redact external document.referrer paths: fail closed instead.
        return;
      }
    }
    if (window.__spanskEksamenAnalytics || window.va || window.vaq || window.vai) return;
    window.__spanskEksamenAnalytics = true;
    let counted = false;
    window.va = (...args) => { (window.vaq = window.vaq || []).push(args); };
    window.va('beforeSend', (event) => {
      if (counted || !event || event.type !== 'pageview') return null;
      try {
        const url = new URL(event.url);
        const cleanPath = normalizePath(url.pathname);
        if (url.origin !== location.origin || !publicPaths.has(cleanPath)) return null;
        counted = true;
        return { type: 'pageview', url: `${location.origin}${cleanPath}` };
      } catch {
        return null;
      }
    });
    const script = document.createElement('script');
    script.defer = true;
    script.src = '/_vercel/insights/script.js';
    script.referrerPolicy = 'no-referrer';
    document.head.appendChild(script);
  } catch {
    // Blocked storage, missing analytics or an offline network must not stop exam practice.
  }
})();
