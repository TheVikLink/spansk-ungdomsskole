import { test, expect } from '@playwright/test';
import { startSchoolFixture } from './helpers/school-server.js';

let school;
test.beforeAll(async () => {
  school = await startSchoolFixture();
});
test.afterAll(async () => {
  await school?.close();
});

test('lukket Feide-leksesløyfe fra undervisningstime til /school, Lag 1 på / med aktivt QR-fokus, skrivesvar med aksent og null råtekst', async ({ browser }) => {
  test.setTimeout(90_000);
  const teacherContext = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const studentContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const teacher = await teacherContext.newPage();
  const student = await studentContext.newPage();
  const teacherErrors = [];
  const studentErrors = [];
  teacher.on('pageerror', (err) => teacherErrors.push(err.message));
  teacher.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const loc = msg.location()?.url || '';
    if (loc.includes('/undervisning/')) return;
    if (msg.text().includes('401 (Unauthorized)')) return;
    teacherErrors.push(`console.error: ${msg.text()}`);
  });
  student.on('pageerror', (err) => studentErrors.push(err.message));
  student.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    if (msg.text().includes('401 (Unauthorized)')) return;
    studentErrors.push(`console.error: ${msg.text()}`);
  });

  const CANARY_RAW_TEXT = 'CANARY_RATEXT_SKAL_IKKE_LAGRES_91827';
  const className = 'Spansk 9B Sløyfe';

  try {
    // 1. Uinnlogget lærer starter fra undervisningstime (/undervisning/hilsener/index.html)
    await teacher.goto(`${school.origin}/undervisning/hilsener/index.html`);
    await teacher.locator('details summary', { hasText: 'For læreren: manus, fasit og forberedelse' }).click();
    await teacher.getByRole('link', { name: 'Gi temaet som digital skolelekse (Skolepakke med Feide)' }).click();

    // Logger inn via lokal OIDC-provider og beholder forhåndsvalgt tema + tittel
    await teacher.getByRole('link', { name: 'Åpne lokal testinnlogging' }).click();
    await teacher.getByRole('button', { name: 'Syntetisk lærer', exact: true }).click();
    await expect(teacher.getByRole('heading', { name: 'Læreroversikt', exact: true })).toBeVisible();
    await expect(teacher.getByText('Forhåndsvalgt fra undervisningstimen: «Møt den nye naboen»')).toBeVisible();
    await expect(teacher.getByLabel('Øvingsområde og tema')).toHaveValue('vocabulary.hilsener.v1');
    await expect(teacher.getByLabel('Tittel på lekse', { exact: true })).toHaveValue('Møt den nye naboen');
    expect(await teacher.evaluate(() => Object.keys(localStorage))).toEqual([]);

    // 2. Opprett klasse, inviter og godkjenn elev
    await teacher.getByLabel('Klassenavn', { exact: true }).fill(className);
    await teacher.getByRole('button', { name: 'Opprett klasse', exact: true }).click();
    const classRow = teacher.locator('li').filter({ hasText: className }).first();
    await expect(classRow).toBeVisible();

    await classRow.getByRole('button', { name: 'Inviter elev', exact: true }).click();
    const inviteStatus = teacher.getByRole('status').filter({ hasText: 'Invitasjonskode:' });
    await expect(inviteStatus).toBeVisible();
    const inviteText = await inviteStatus.innerText();
    const inviteCode = inviteText.match(/Invitasjonskode:\s*([A-Za-z0-9_-]+)/u)?.[1];
    expect(inviteCode).toBeTruthy();

    // Eleven har allerede et aktivt lokalt QR-fokus på mobilen før Feide-innlogging
    await student.goto(`${school.origin}/`);
    await student.evaluate(() => {
      localStorage.clear();
      localStorage.setItem('spansk123_studentName', 'QR og Feide Elev');
      const now = Date.now();
      localStorage.setItem('spansk123_teacherFocus_v1', JSON.stringify({
        title: 'Lokal QR: Ukas fokus',
        level: 'ungdomsskole',
        grammarTopicId: 'articles',
        setAt: new Date(now).toISOString(),
        expiresAt: new Date(now + 7 * 24 * 60 * 60 * 1000).toISOString(),
      }));
    });

    // Eleven logger inn via Feide (lokal OIDC), lander på /?school=start og åpner Mine lekser for å bli med i klassen
    await student.goto(`${school.origin}/school`);
    await student.getByRole('link', { name: 'Åpne lokal testinnlogging' }).click();
    await student.getByRole('button', { name: 'Syntetisk elev A', exact: true }).click();
    await expect(student).toHaveURL(`${school.origin}/?school=start`);
    await student.getByRole('link', { name: 'Mine lekser', exact: true }).click();
    await expect(student.getByRole('heading', { name: 'Mine lekser', exact: true })).toBeVisible();
    await student.getByLabel('Engangskode fra spansklæreren', { exact: true }).fill(inviteCode);
    await student.getByRole('button', { name: 'Bli med i klassen', exact: true }).click();
    await expect(student.getByText(/Forespørselen er sendt/u)).toBeVisible();

    // Lærer godkjenner eleven
    await teacher.reload();
    await classRow.getByRole('button', { name: /Forespørsler/u }).click();
    await teacher.getByRole('button', { name: 'Godkjenn elev', exact: true }).click();
    await expect(teacher.getByText('Ingen ventende elevforespørsler.')).toBeVisible();

    // 3. Innlogget lærer klikker «Gi temaet som digital skolelekse» fra timen, publiserer og fester i Lag 1
    await teacher.goto(`${school.origin}/undervisning/hilsener/index.html`);
    await teacher.locator('details summary', { hasText: 'For læreren: manus, fasit og forberedelse' }).click();
    await teacher.getByRole('link', { name: 'Gi temaet som digital skolelekse (Skolepakke med Feide)' }).click();
    await expect(teacher.getByRole('heading', { name: 'Læreroversikt', exact: true })).toBeVisible();
    await expect(teacher.getByLabel('Øvingsområde og tema')).toHaveValue('vocabulary.hilsener.v1');
    await expect(teacher.getByLabel('Tittel på lekse', { exact: true })).toHaveValue('Møt den nye naboen');

    await teacher.getByLabel('Antall oppgaver', { exact: true }).fill('3');
    await teacher.getByRole('button', { name: 'Publiser lekse', exact: true }).click();
    await expect(teacher.getByRole('status').filter({ hasText: 'Leksen «Møt den nye naboen» er publisert til 1 elever.' })).toBeVisible();

    const pinRow = teacher.locator('li').filter({ hasText: 'Møt den nye naboen' }).first();
    await pinRow.getByRole('button', { name: 'Vis øverst i timen', exact: true }).click();
    await expect(pinRow.getByRole('button', { name: 'Opphev prioritering', exact: true })).toBeVisible();

    // 4. Overvåk DOM på / for å bevise at QR-fokus aldri blinker som stort hero-kort før Feide tar Lag 1
    await student.addInitScript(() => {
      window.__teacherFocusHeroSawVisible = false;
      const check = () => {
        const hero = document.querySelector('#homeTeacherFocus .home-primary-action');
        if (hero && !hero.closest('[hidden]')) {
          window.__teacherFocusHeroSawVisible = true;
        }
      };
      const observer = new MutationObserver(check);
      if (document.documentElement) {
        observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
      }
      window.addEventListener('DOMContentLoaded', check);
    });

    await student.goto(`${school.origin}/?school=start`);
    const priority = student.locator('#homeSchoolPriority');
    const teacherFocus = student.locator('#homeTeacherFocus');
    await expect(priority.getByRole('heading', { name: 'Møt den nye naboen', exact: true })).toBeVisible();
    await expect(priority).toContainText('Fra læreren');
    await expect(teacherFocus.locator('.home-teacher-focus-compact')).toBeVisible();
    await expect(teacherFocus.locator('.home-primary-action')).toHaveCount(0);
    expect(await student.evaluate(() => window.__teacherFocusHeroSawVisible)).toBe(false);
    expect(await student.locator('#homePrimaryContent .home-primary-action').filter({ hasText: 'Fra læreren' }).count()).toBe(1);
    expect(await student.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    // 5. Eleven åpner leksen fra Lag 1 og fullfører alle 3 oppgaver med skrivesvar + aksentknapp
    await priority.getByRole('link', { name: 'Start lekse', exact: true }).click();
    await expect(student.getByRole('heading', { name: 'Møt den nye naboen', exact: true })).toBeVisible();

    // Oppgave 1: hola
    await student.getByRole('button', { name: 'Skriv svaret selv', exact: true }).click();
    await student.getByLabel('Skriv svaret på spansk', { exact: true }).fill('hola');
    await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
    await expect(student.getByRole('status').filter({ hasText: /Riktig\..*Svar lagret\./u })).toBeVisible();
    await student.getByRole('button', { name: 'Neste oppgave', exact: true }).click();

    // Oppgave 2: gracias
    await student.getByRole('button', { name: 'Skriv svaret selv', exact: true }).click();
    await student.getByLabel('Skriv svaret på spansk', { exact: true }).fill('gracias');
    await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
    await expect(student.getByRole('status').filter({ hasText: /Riktig\..*Svar lagret\./u })).toBeVisible();
    await student.getByRole('button', { name: 'Neste oppgave', exact: true }).click();

    // Oppgave 3 (buenos días): send først feil råtekst-kanarifugl, deretter rett med aksentknapp í
    await student.getByRole('button', { name: 'Skriv svaret selv', exact: true }).click();
    const answerInput = student.getByLabel('Skriv svaret på spansk', { exact: true });
    await answerInput.fill(CANARY_RAW_TEXT);
    await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
    await expect(student.getByRole('status').filter({ hasText: /Ikke helt\..*Svar lagret\./u })).toBeVisible();

    await student.getByRole('button', { name: 'Prøv et nytt svar', exact: true }).click();
    await expect(answerInput).toBeVisible();
    await expect(answerInput).toBeFocused();
    await answerInput.fill('buenos d');
    await student.locator('.accent-row').getByRole('button', { name: 'í', exact: true }).click();
    await answerInput.type('as');
    await expect(answerInput).toHaveValue('buenos días');

    await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
    await expect(student.getByRole('status').filter({ hasText: /Riktig\..*Svar lagret\./u })).toBeVisible();
    await expect(student.locator('.accent-row').getByRole('button', { name: 'í', exact: true })).toBeDisabled();

    await student.getByRole('button', { name: 'Se resultat', exact: true }).click();
    await expect(student.getByRole('heading', { name: 'Leksen er gjennomført', exact: true })).toBeVisible();
    expect(await student.evaluate(() => Object.keys(localStorage))).not.toContain(CANARY_RAW_TEXT);

    // Tilbake til /: fullført Feide-lekse forlater Lag 1 og lokalt QR-fokus løftes tilbake
    await student.getByRole('link', { name: 'Fortsett med anbefalt øving', exact: true }).click();
    await expect(student.locator('#homeSchoolPriority').getByRole('link', { name: 'Mine lekser', exact: true })).toBeVisible();
    await expect(student.locator('#homeSchoolPriority').getByRole('heading', { name: 'Møt den nye naboen', exact: true })).toHaveCount(0);
    await expect(student.locator('#homeTeacherFocus .home-primary-action')).toBeVisible();
    await expect(student.locator('#homeTeacherFocus')).toContainText('Lokal QR: Ukas fokus');

    // 6. Lærer sjekker fremgang og verifiserer null råtekst i UI, API og database
    await teacher.goto(`${school.origin}/school`);
    const reloadedClassRow = teacher.locator('li').filter({ hasText: className }).first();
    await reloadedClassRow.getByRole('button', { name: 'Se fremgang', exact: true }).click();
    const progressCard = teacher.locator('[data-class-progress]');
    await expect(progressCard).toContainText('1 av 1');
    const progressRow = progressCard.locator('tbody tr').filter({ hasText: 'Møt den nye naboen' });
    await expect(progressRow).toContainText('Ordforråd');
    await expect(progressRow).toContainText('3/3');
    await expect(progressCard).not.toContainText(CANARY_RAW_TEXT);

    // Sjekk API-svar (progress + export) og rå SQL-tabeller i PGlite for kanarifugl og manglende fritekstkolonner
    const apiTexts = await teacher.evaluate(async () => {
      const classesRes = await fetch('/api/classes', { credentials: 'same-origin' });
      const classesJson = await classesRes.json();
      const target = classesJson.classes.find((c) => c.name === 'Spansk 9B Sløyfe');
      const csrfCookie = document.cookie.split(';').map((p) => p.trim()).find((p) => p.startsWith('spansk_csrf_dev='));
      const csrf = csrfCookie ? decodeURIComponent(csrfCookie.slice(csrfCookie.indexOf('=') + 1)) : '';
      const progressRes = await fetch(`/api/classes/${target.id}/progress?days=7`, { credentials: 'same-origin' });
      const exportRes = await fetch(`/api/classes/${target.id}/export`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'x-csrf-token': csrf, 'content-type': 'application/json' },
        body: '{}',
      });
      return {
        progressText: await progressRes.text(),
        exportText: await exportRes.text(),
      };
    });
    expect(apiTexts.progressText).not.toContain(CANARY_RAW_TEXT);
    expect(apiTexts.exportText).not.toContain(CANARY_RAW_TEXT);

    const learningColumns = await school.database.query(
      "SELECT column_name FROM information_schema.columns WHERE table_schema='public' AND table_name='learning_event' ORDER BY column_name"
    );
    expect(learningColumns.rows.map((r) => r.column_name)).toEqual([
      'area',
      'assignment_id',
      'attempt',
      'content_id',
      'content_version',
      'created_at',
      'hints_used',
      'id',
      'outcome',
      'practice_session',
      'question_id',
      'school_id',
      'student_id',
    ]);

    for (const table of ['learning_event', 'audit_event', 'assignment', 'assignment_recipient', 'app_session', 'app_user']) {
      const dump = await school.database.query(`SELECT row_to_json(t)::text AS row_json FROM ${table} t`);
      for (const row of dump.rows) {
        expect(row.row_json).not.toContain(CANARY_RAW_TEXT);
      }
    }

    const events = await school.database.query(
      'SELECT question_id, outcome, attempt FROM learning_event ORDER BY created_at, attempt'
    );
    expect(events.rows.length).toBe(4);
    expect(events.rows.filter((r) => r.outcome === 'incorrect').length).toBe(1);
    expect(events.rows.filter((r) => r.outcome === 'correct').length).toBe(3);

    expect(teacherErrors).toEqual([]);
    expect(studentErrors).toEqual([]);
  } finally {
    await studentContext.close();
    await teacherContext.close();
  }
});
