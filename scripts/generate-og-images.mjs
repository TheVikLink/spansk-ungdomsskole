import { chromium } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('../', import.meta.url));

const FLAG_SVG = `<svg width="28" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="28" height="20" rx="4" fill="#C81E1E"/>
  <rect y="5" width="28" height="10" fill="#FACC15"/>
</svg>`;

function renderCardHtml({
  bgGradient,
  topStripeLeft,
  topStripeRight,
  domain,
  pillBorder,
  pillColor,
  headlineMain,
  headlineAccent,
  headlineMainColor,
  headlineAccentColor,
  subtitle,
  subtitleColor,
  chips = [],
  chipBg,
  chipBorder,
  chipColor,
  footerItems,
  footerDividerColor,
  footerColor,
}) {
  const chipsHtml = chips.length
    ? `<div class="chips">${chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>`
    : '';
  return `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
    background: ${bgGradient};
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }
  .stripe {
    display: flex;
    width: 100%;
    height: 14px;
    flex-shrink: 0;
  }
  .stripe-left { flex: 7; background: ${topStripeLeft}; }
  .stripe-right { flex: 3; background: ${topStripeRight}; }
  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 58px 72px 54px;
  }
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    padding: 12px 24px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    border: 2px solid ${pillBorder};
    color: ${pillColor};
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.01em;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
  }
  .org {
    font-size: 23px;
    font-weight: 700;
    color: #475569;
    letter-spacing: -0.01em;
  }
  .hero {
    display: flex;
    flex-direction: column;
    gap: 18px;
    margin-top: 8px;
  }
  h1 {
    font-size: 86px;
    line-height: 1.04;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: ${headlineMainColor};
  }
  h1 .accent {
    color: ${headlineAccentColor};
  }
  .subtitle {
    font-size: 32px;
    line-height: 1.32;
    font-weight: 600;
    color: ${subtitleColor};
    max-width: 1056px;
    letter-spacing: -0.015em;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    padding: 9px 18px;
    border-radius: 10px;
    background: ${chipBg};
    border: 1.5px solid ${chipBorder};
    color: ${chipColor};
    font-size: 21px;
    font-weight: 700;
  }
  .footer {
    border-top: 2px solid ${footerDividerColor};
    padding-top: 26px;
    display: flex;
    align-items: center;
    gap: 24px;
    font-size: 24px;
    font-weight: 700;
    color: ${footerColor};
  }
  .sep {
    color: ${headlineAccentColor};
    font-weight: 800;
    opacity: 0.7;
  }
</style>
</head>
<body>
  <div class="stripe"><div class="stripe-left"></div><div class="stripe-right"></div></div>
  <div class="content">
    <div class="topbar">
      <div class="pill">${FLAG_SVG}<span>${domain}</span></div>
      <div class="org">Oversikt AS</div>
    </div>
    <div class="hero">
      <h1>${headlineMain}<span class="accent">${headlineAccent}</span></h1>
      <p class="subtitle">${subtitle}</p>
      ${chipsHtml}
    </div>
    <div class="footer">
      ${footerItems.map((item, idx) => `${idx > 0 ? '<span class="sep">|</span>' : ''}<span>${item}</span>`).join('')}
    </div>
  </div>
</body>
</html>`;
}

const specs = [
  {
    output: path.join(rootDir, 'images', 'og-eksamen.png'),
    html: renderCardHtml({
      bgGradient: 'linear-gradient(135deg, #fffdf7 0%, #f7f3e7 58%, #efe7d2 100%)',
      topStripeLeft: '#173a32',
      topStripeRight: '#9b401f',
      domain: 'www.spanskeksamen.no',
      pillBorder: 'rgba(23, 58, 50, 0.22)',
      pillColor: '#173a32',
      headlineMain: 'Spanskeksamen',
      headlineAccent: '.no',
      headlineMainColor: '#173a32',
      headlineAccentColor: '#9b401f',
      subtitle: 'Eksamensverksted i spansk for 10. trinn og VGS I, II og III',
      subtitleColor: '#36544d',
      chips: ['10. trinn muntlig', 'VGS Spansk I–III', 'Svarløft og luketekster', 'Utvidede tider'],
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: '#b8c2b6',
      chipColor: '#173a32',
      footerItems: ['Ekte spanske lydopptak', 'Reklamefri uten innlogging', 'Null elevdata på server'],
      footerDividerColor: 'rgba(23, 58, 50, 0.16)',
      footerColor: '#274941',
    }),
  },
  {
    output: path.join(rootDir, 'images', 'og-image.png'),
    html: renderCardHtml({
      bgGradient: 'linear-gradient(135deg, #fffaf8 0%, #fff7f0 55%, #fef3c7 100%)',
      topStripeLeft: '#dc2626',
      topStripeRight: '#facc15',
      domain: 'www.spansk123.no',
      pillBorder: 'rgba(220, 38, 38, 0.22)',
      pillColor: '#b91c1c',
      headlineMain: 'Spansk på ',
      headlineAccent: '1-2-3',
      headlineMainColor: '#0f172a',
      headlineAccentColor: '#dc2626',
      subtitle: 'Enkel spanskøving med smart repetisjon og 46 ferdige timer',
      subtitleColor: '#334155',
      chips: ['Gloser med spansk lyd', '3 kjernetider i verb', 'Preposisjonsjakt', 'Kapittel-QR'],
      chipBg: 'rgba(255, 255, 255, 0.88)',
      chipBorder: '#fecaca',
      chipColor: '#7f1d1d',
      footerItems: ['Ungdomsskolen (8.–10. trinn)', '1-klikks Drive og OneDrive', 'Ingen elevkonto'],
      footerDividerColor: 'rgba(15, 23, 42, 0.12)',
      footerColor: '#334155',
    }),
  },
];

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const spec of specs) {
    await page.setContent(spec.html, { waitUntil: 'load' });
    await page.screenshot({ path: spec.output, type: 'png' });
    console.log(`Generated ${path.relative(rootDir, spec.output)}`);
  }
} finally {
  await browser.close();
}
