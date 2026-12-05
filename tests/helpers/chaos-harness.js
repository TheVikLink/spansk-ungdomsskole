import express from 'express';
import { createServer } from 'node:http';
import { expect } from '@playwright/test';
import { attachLocalStaticAssets } from '../../server/local-static-assets.js';

export async function startAppHttpServer({
  paywall = false,
  secret = 'chaos-harness-signing-secret-32c',
} = {}) {
  const prevPaywall = process.env.UNDERVISNING_PAYWALL;
  const prevSecret = process.env.LICENSE_SIGNING_SECRET;
  process.env.UNDERVISNING_PAYWALL = paywall ? 'true' : 'false';
  process.env.LICENSE_SIGNING_SECRET = secret;

  const app = express();
  attachLocalStaticAssets(app);
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();

  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise((resolve, reject) => {
        if (prevPaywall === undefined) delete process.env.UNDERVISNING_PAYWALL;
        else process.env.UNDERVISNING_PAYWALL = prevPaywall;
        if (prevSecret === undefined) delete process.env.LICENSE_SIGNING_SECRET;
        else process.env.LICENSE_SIGNING_SECRET = prevSecret;
        server.closeAllConnections?.();
        server.close((err) => (err ? reject(err) : resolve()));
      }),
  };
}

export async function attachRuntimeGuards(
  page,
  {
    ignoreUrls = [/favicon\.ico$/],
    allowStatuses = [],
    checkTypography = true,
  } = {},
) {
  const pageErrors = [];
  const consoleErrors = [];
  const httpErrors = [];
  const allowedStatusSet = new Set(allowStatuses);

  await page.addInitScript(() => {
    window.__spanskTtsCalls = [];
    window.SpeechSynthesisUtterance = function (text) {
      window.__spanskTtsCalls.push(`utterance:${String(text || '')}`);
    };
    try {
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        value: {
          getVoices: () => [],
          cancel: () => {},
          speak: () => window.__spanskTtsCalls.push('speak'),
        },
      });
    } catch {
      // Ignore if host environment marks speechSynthesis non-configurable.
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err?.message || String(err));
  });

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (ignoreUrls.some((pattern) => pattern.test(text))) return;
    consoleErrors.push(text);
  });

  page.on('response', (res) => {
    const status = res.status();
    if (status < 400 || allowedStatusSet.has(status)) return;
    const url = res.url();
    if (ignoreUrls.some((pattern) => pattern.test(url))) return;
    httpErrors.push(`${status} ${url}`);
  });

  return {
    pageErrors,
    consoleErrors,
    httpErrors,
    async assertClean(contextLabel = 'runtime') {
      expect(pageErrors, `${contextLabel}: unexpected pageerror`).toEqual([]);
      expect(consoleErrors, `${contextLabel}: unexpected console.error`).toEqual([]);
      expect(httpErrors, `${contextLabel}: unexpected HTTP >= 400`).toEqual([]);

      const domCheck = await page.evaluate((verifyTypography) => {
        const ttsCalls = Array.isArray(window.__spanskTtsCalls) ? window.__spanskTtsCalls : [];
        const scrollWidth = document.documentElement?.scrollWidth || 0;
        const innerWidth = window.innerWidth || 0;
        const bodyText = document.body ? document.body.innerText : '';
        const hasMiddleDot = verifyTypography ? /\u00b7/.test(bodyText) : false;
        const hasInlineDotSeparator = verifyTypography
          ? /\S[^\S\r\n]+[\u2022\u2023\u2219\u22c5][^\S\r\n]+\S/.test(bodyText)
          : false;
        const levelNoticesWithSpaceBeforePunct = verifyTypography
          ? Array.from(document.querySelectorAll('.practice-level-notice'))
              .filter((el) => el.offsetParent !== null)
              .map((el) => (el.innerText || '').trim())
              .filter((text) => /\s+[.,!?;:]/.test(text))
          : [];
        return {
          ttsCalls,
          scrollWidth,
          innerWidth,
          overflow: scrollWidth > innerWidth + 1,
          hasMiddleDot,
          hasInlineDotSeparator,
          levelNoticesWithSpaceBeforePunct,
        };
      }, checkTypography);

      expect(domCheck.ttsCalls, `${contextLabel}: TTS is strictly forbidden`).toEqual([]);
      expect(
        domCheck.overflow,
        `${contextLabel}: horizontal overflow (${domCheck.scrollWidth} > ${domCheck.innerWidth})`,
      ).toBe(false);
      if (checkTypography) {
        expect(domCheck.hasMiddleDot, `${contextLabel}: U+00B7 middle dot found in UI`).toBe(false);
        expect(
          domCheck.hasInlineDotSeparator,
          `${contextLabel}: inline bullet separator found in UI`,
        ).toBe(false);
        expect(
          domCheck.levelNoticesWithSpaceBeforePunct,
          `${contextLabel}: .practice-level-notice has space before punctuation`,
        ).toEqual([]);
      }
    },
  };
}

export async function assertSingleVisibleMainView(page, contextLabel = 'mainContent') {
  const visibleIds = await page.evaluate(() => {
    const main = document.getElementById('mainContent');
    if (!main) return [];
    return Array.from(main.children)
      .filter((el) => {
        if (el.classList.contains('hidden') || el.hidden) return false;
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden' && el.getBoundingClientRect().height > 0;
      })
      .map((el) => el.id || el.tagName);
  });
  expect(
    visibleIds.length,
    `${contextLabel}: expected at most 1 visible top-level view in #mainContent, found: ${visibleIds.join(', ')}`,
  ).toBeLessThanOrEqual(1);
}

export async function dispatchRepeatKey(page, selector, key = 'Enter', count = 4) {
  await page.evaluate(
    ({ sel, keyName, repeatCount }) => {
      const target = sel ? document.querySelector(sel) : document.activeElement;
      if (!target) throw new Error(`dispatchRepeatKey: target not found (${sel || 'activeElement'})`);
      const code = keyName === ' ' ? 'Space' : keyName;
      for (let i = 0; i < repeatCount; i++) {
        target.dispatchEvent(
          new KeyboardEvent('keydown', {
            key: keyName,
            code,
            repeat: true,
            bubbles: true,
            cancelable: true,
          }),
        );
      }
      target.dispatchEvent(
        new KeyboardEvent('keyup', {
          key: keyName,
          code,
          repeat: false,
          bubbles: true,
          cancelable: true,
        }),
      );
    },
    { sel: selector, keyName: key, repeatCount: count },
  );
}

export async function injectHumanChaos(
  page,
  { tabSwitch = true, blurFocus = true, repeatKey = null } = {},
) {
  if (tabSwitch || blurFocus) {
    await page.evaluate(
      ({ doTabSwitch, doBlurFocus }) => {
        if (doBlurFocus) {
          window.dispatchEvent(new Event('blur'));
        }
        if (doTabSwitch) {
          const prevDesc = Object.getOwnPropertyDescriptor(document, 'hidden');
          Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
          document.dispatchEvent(new Event('visibilitychange'));
          if (prevDesc) Object.defineProperty(document, 'hidden', prevDesc);
          else Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
          document.dispatchEvent(new Event('visibilitychange'));
        }
        if (doBlurFocus) {
          window.dispatchEvent(new Event('focus'));
        }
      },
      { doTabSwitch: tabSwitch, doBlurFocus: blurFocus },
    );
  }

  if (repeatKey) {
    await dispatchRepeatKey(
      page,
      repeatKey.selector || null,
      repeatKey.key || 'Enter',
      repeatKey.count || 4,
    );
  }
}

export function createSeededRng(seedInput = process.env.SPANSK123_CHAOS_SEED || '20261205') {
  let seed;
  if (seedInput === 'random') {
    seed = ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0) || 1;
  } else if (typeof seedInput === 'number' && Number.isFinite(seedInput)) {
    seed = (seedInput >>> 0) || 1;
  } else {
    const str = String(seedInput || '20261205');
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    seed = (h >>> 0) || 1;
  }

  let state = seed;
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  return {
    seed,
    next,
    int(min, max) {
      return Math.floor(next() * (max - min + 1)) + min;
    },
    pick(arr) {
      if (!arr || arr.length === 0) return undefined;
      return arr[Math.floor(next() * arr.length)];
    },
    bool(p = 0.5) {
      return next() < p;
    },
  };
}

export const dirtyStoragePresets = {
  corruptedAndLegacy: {
    spansk123_studentName: 'Skitten Elev',
    spansk123_learningProgress_v1: '{broken-json',
    spansk123_diagnosis_v1: JSON.stringify({
      schemaVersion: 1,
      status: 'complete',
      startedAt: '2026-08-01T10:00:00.000Z',
      completedAt: '2026-08-01T10:05:00.000Z',
      questionIds: ['diag.vocab.greeting.hola.es_no'],
      answers: [],
      resultBand: 'A0+',
      recommendedSkillIds: ['a0.articles.definite_singular'],
    }),
    spansk123Data_v4: JSON.stringify([
      { id: 1, no: 'hei', es: 'hola', legacyExtraField: 'keep-calm' },
    ]),
    spansk123_starterBand: 'INVALID_BAND',
    spansk123_practiceLevel: 'legacy_level',
  },
};
