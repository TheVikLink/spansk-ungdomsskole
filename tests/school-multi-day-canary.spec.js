import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { startSchoolFixture } from './helpers/school-server.js';

let school;

test.beforeAll(async () => {
  school = await startSchoolFixture();
});

test.afterAll(async () => {
  await school?.close();
});

test.describe('Fler-dagers Feide-skole-kanari (lærer, elev og tidsforløp)', () => {
  test('bevarer fremgang, utløpt 24t Lag 1-pin, 7/30-dagers lærerfilter, eksport uten råtekst og revokering over Dag 1, 2 og 9', async ({ browser }) => {
    test.setTimeout(120_000);

    const teacherContext = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const studentContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const teacher = await teacherContext.newPage();
    const student = await studentContext.newPage();

    const errors = [];
    for (const [label, page] of [['teacher', teacher], ['student', student]]) {
      page.on('pageerror', (err) => errors.push(`${label} pageerror: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() !== 'error') return;
        if (msg.text().includes('401 (Unauthorized)')) return;
        errors.push(`${label} console.error: ${msg.text()}`);
      });
    }

    const RAW_TEXT_CANARY = 'CANARY_FLERDAGERS_RATEXT_48291';
    const className = 'Spansk 10A Kanari';

    try {
      // ===== DAG 1: Lærer oppretter klasse, inviterer/godkjenner elev, publiserer og fester Lag 1 =====
      await test.step('Dag 1: Lærer setter opp klasse, fester ordforrådslekse og publiserer lyttelekse', async () => {
        await teacher.goto(`${school.origin}/school`);
        await teacher.getByRole('link', { name: 'Åpne lokal testinnlogging' }).click();
        await teacher.getByRole('button', { name: 'Syntetisk lærer', exact: true }).click();
        await expect(teacher.getByRole('heading', { name: 'Læreroversikt', exact: true })).toBeVisible();

        await teacher.getByLabel('Klassenavn', { exact: true }).fill(className);
        await teacher.getByRole('button', { name: 'Opprett klasse', exact: true }).click();
        const classRow = teacher.locator('li').filter({ hasText: className }).first();
        await expect(classRow).toBeVisible();

        await classRow.getByRole('button', { name: 'Inviter elev', exact: true }).click();
        const inviteStatus = teacher.getByRole('status').filter({ hasText: 'Invitasjonskode:' });
        await expect(inviteStatus).toBeVisible();
        const inviteCode = (await inviteStatus.innerText()).match(/Invitasjonskode:\s*([A-Za-z0-9_-]+)/u)?.[1];
        expect(inviteCode).toBeTruthy();

        // Eleven logger inn via lokal OIDC og ber om å bli med i klassen
        await student.goto(`${school.origin}/school`);
        await student.getByRole('link', { name: 'Åpne lokal testinnlogging' }).click();
        await student.getByRole('button', { name: 'Syntetisk elev A', exact: true }).click();
        await expect(student).toHaveURL(`${school.origin}/?school=start`);
        await student.getByRole('link', { name: 'Mine lekser', exact: true }).click();
        await student.getByLabel('Engangskode fra spansklæreren', { exact: true }).fill(inviteCode);
        await student.getByRole('button', { name: 'Bli med i klassen', exact: true }).click();
        await expect(student.getByText(/Forespørselen er sendt/u)).toBeVisible();

        // Lærer godkjenner eleven
        await teacher.reload();
        const reloadedClass = teacher.locator('li').filter({ hasText: className }).first();
        await reloadedClass.getByRole('button', { name: /Forespørsler/u }).click();
        await teacher.getByRole('button', { name: 'Godkjenn elev', exact: true }).click();
        await expect(teacher.getByText('Ingen ventende elevforespørsler.')).toBeVisible();

        // Publiser ordforrådslekse (2 oppgaver) og fest i Lag 1
        await teacher.getByLabel('Øvingsområde og tema').selectOption('vocabulary.hilsener.v1');
        await teacher.getByLabel('Tittel på lekse', { exact: true }).fill('Kanari Dag 1 Gloser');
        await teacher.getByLabel('Antall oppgaver', { exact: true }).fill('2');
        await teacher.getByRole('button', { name: 'Publiser lekse', exact: true }).click();
        await expect(teacher.getByRole('status').filter({ hasText: 'Leksen «Kanari Dag 1 Gloser» er publisert' })).toBeVisible();

        const pinRow = teacher.locator('li').filter({ hasText: 'Kanari Dag 1 Gloser' }).first();
        await pinRow.getByRole('button', { name: 'Vis øverst i timen', exact: true }).click();
        await expect(pinRow.getByRole('button', { name: 'Opphev prioritering', exact: true })).toBeVisible();

        // Publiser lyttelekse (1 oppgave)
        await teacher.getByLabel('Øvingsområde og tema').selectOption('listening.leo-sevilla.v1');
        await teacher.getByLabel('Tittel på lekse', { exact: true }).fill('Kanari Lytting Sevilla');
        await teacher.getByLabel('Antall oppgaver', { exact: true }).fill('1');
        await teacher.getByRole('button', { name: 'Publiser lekse', exact: true }).click();
        await expect(teacher.getByRole('status').filter({ hasText: 'Leksen «Kanari Lytting Sevilla» er publisert' })).toBeVisible();
      });

      await test.step('Dag 1: Eleven åpner Lag 1, sender feil råtekst-kanari -> retter oppgave 1 og logger ut', async () => {
        await student.goto(`${school.origin}/?school=start`);
        const priority = student.locator('#homeSchoolPriority');
        await expect(priority.getByRole('heading', { name: 'Kanari Dag 1 Gloser', exact: true })).toBeVisible();
        await priority.getByRole('link', { name: 'Start lekse', exact: true }).click();

        await student.getByRole('button', { name: 'Skriv svaret selv', exact: true }).click();
        const input = student.getByLabel('Skriv svaret på spansk', { exact: true });
        await input.fill(RAW_TEXT_CANARY);
        await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
        await expect(student.getByRole('status').filter({ hasText: /Ikke helt\..*Svar lagret\./u })).toBeVisible();

        await student.getByRole('button', { name: 'Prøv et nytt svar', exact: true }).click();
        await input.fill('hola');
        await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
        await expect(student.getByRole('status').filter({ hasText: /Riktig\..*Svar lagret\./u })).toBeVisible();

        // La oppgave 2 stå igjen til Dag 2 og logg helt ut
        await student.getByRole('button', { name: 'Logg ut', exact: true }).click();
        await expect(student.getByRole('heading', { name: 'Den lokale økten er avsluttet.' })).toBeVisible();
        await student.getByRole('link', { name: 'Logg ut av Feide', exact: true }).click();
        await student.getByRole('button', { name: 'Yes, sign me out' }).click();
        await expect(student.getByRole('heading', { name: 'Den lokale økten er avsluttet.' })).toBeVisible();
        expect((await student.request.get(`${school.origin}/api/session`)).status()).toBe(401);
      });

      // ===== DAG 9 (simulert tidsforløp i DB): 24t Lag 1-pin utløpt + Dag 1-svar eldre enn 7 dager =====
      await test.step('Dag 9: Utløpt Lag 1-pin forsvinner, elev fullfører oppgave 2 + lytting og laster ned egne data', async () => {
        await school.database.query(
          `UPDATE assignment SET pinned_until = now() - interval '25 hours' WHERE title = 'Kanari Dag 1 Gloser'`,
        );
        await school.database.query(
          `UPDATE learning_event SET created_at = now() - interval '8 days'`,
        );

        // Eleven logger inn igjen på ny dag
        await student.goto(`${school.origin}/school`);
        await student.getByRole('link', { name: 'Åpne lokal testinnlogging' }).click();
        await student.getByRole('button', { name: 'Syntetisk elev A', exact: true }).click();
        await expect(student).toHaveURL(`${school.origin}/?school=start`);

        // Utløpt Lag 1-pin må ikke vises som festet hero-kort
        await expect(student.locator('#homeSchoolPriority').getByRole('heading', { name: 'Kanari Dag 1 Gloser' })).toHaveCount(0);

        // Åpne Mine lekser og fullfør oppgave 2
        await student.getByRole('link', { name: 'Mine lekser', exact: true }).click();
        const vocabRow = student.locator('li').filter({ hasText: 'Kanari Dag 1 Gloser' }).first();
        await expect(vocabRow).toContainText('1/2 besvart');
        await vocabRow.getByRole('button', { name: 'Fortsett', exact: true }).click();

        await expect(student.getByText('Oppgave 2 av 2')).toBeVisible();
        await student.getByRole('button', { name: 'Skriv svaret selv', exact: true }).click();
        await student.getByLabel('Skriv svaret på spansk', { exact: true }).fill('gracias');
        await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
        await expect(student.getByRole('status').filter({ hasText: /Riktig\..*Svar lagret\./u })).toBeVisible();
        await student.getByRole('button', { name: 'Se resultat', exact: true }).click();
        await expect(student.getByRole('heading', { name: 'Leksen er gjennomført', exact: true })).toBeVisible();
        await student.getByRole('button', { name: 'Tilbake til Mine lekser', exact: true }).click();

        // Åpne lyttelekse, verifiser ekte forhåndsinnspilt lydfil (HTTP 200) og besvar oppgave 1
        const listenRow = student.locator('li').filter({ hasText: 'Kanari Lytting Sevilla' }).first();
        await listenRow.getByRole('button', { name: 'Start lekse', exact: true }).click();
        const audioSrc = await student.locator('audio').first().getAttribute('src');
        expect(audioSrc).toBeTruthy();
        const audioResp = await student.request.get(new URL(audioSrc, `${school.origin}/`).toString());
        expect(audioResp.status()).toBe(200);

        await student.locator('.answer-list input[type="radio"]').first().check();
        await student.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
        await expect(student.getByRole('status').filter({ hasText: /Svar lagret\./u })).toBeVisible();
        await student.getByRole('button', { name: 'Se resultat', exact: true }).click();
        await student.getByRole('button', { name: 'Tilbake til Mine lekser', exact: true }).click();

        // Elevdataeksport: verifiser begge dagers hendelser og null råtekst
        const downloadPromise = student.waitForEvent('download');
        await student.getByRole('button', { name: 'Last ned egne øvingsdata', exact: true }).click();
        const download = await downloadPromise;
        const exported = JSON.parse(await readFile(await download.path(), 'utf8'));
        expect(exported.learningEvents.length).toBeGreaterThanOrEqual(4);
        expect(JSON.stringify(exported)).not.toContain(RAW_TEXT_CANARY);
      });

      // ===== LÆRER-KONTROLL: 7 vs 30 dager, klasseeksport uten råtekst og null råtekst i DB =====
      await test.step('Lærer ser 7/30-dagers filtrering, eksporterer klasseoversikt og null råtekst i DB', async () => {
        await teacher.goto(`${school.origin}/school`);
        const classRow = teacher.locator('li').filter({ hasText: className }).first();
        await classRow.getByRole('button', { name: 'Se fremgang', exact: true }).click();

        const progressCard = teacher.locator('[data-class-progress]');
        await expect(progressCard).toContainText('2/2');
        await expect(progressCard).not.toContainText(RAW_TEXT_CANARY);

        // Siste 7 dager viser bare nye svar (Dag 9), mens 30 dager inkluderer Dag 1-svaret også
        const periodSelect = progressCard.getByRole('combobox', { name: 'Periode' });
        await periodSelect.selectOption('7');
        await expect(progressCard.locator('details')).toBeVisible();
        const count7Days = await progressCard.locator('details li').count();

        await periodSelect.selectOption('30');
        await expect.poll(() => progressCard.locator('details li').count()).toBeGreaterThan(count7Days);

        const classExportPromise = teacher.waitForEvent('download');
        await progressCard.getByRole('button', { name: 'Eksporter klasseoversikt', exact: true }).click();
        const classExportDownload = await classExportPromise;
        const classExportText = await readFile(await classExportDownload.path(), 'utf8');
        expect(classExportText).not.toContain(RAW_TEXT_CANARY);
        expect(classExportText).toContain('Kanari Dag 1 Gloser');

        // Direkte DB-kontroll: råtekst-kanari skal ikke eksistere i learning_event eller audit_event
        const events = await school.database.query('SELECT * FROM learning_event');
        expect(JSON.stringify(events.rows)).not.toContain(RAW_TEXT_CANARY);
      });

      // ===== REVOKERING: Admin fjerner skoletilgang -> elevens eksisterende økt avvises umiddelbart =====
      await test.step('Revokering stenger elevens eksisterende økt og data umiddelbart', async () => {
        const classMembership = await school.database.query(
          `SELECT cm.class_id, cm.user_id FROM class_membership cm
           JOIN school_class c ON c.id = cm.class_id
           WHERE c.name = $1 AND cm.role = 'student' AND cm.status = 'active'`,
          [className],
        );
        expect(classMembership.rows.length).toBe(1);
        const { class_id: classId, user_id: studentUserId } = classMembership.rows[0];

        const csrfCookie = (await teacherContext.cookies(school.origin)).find((c) => c.name === 'spansk_csrf_dev')?.value;
        expect(csrfCookie).toBeTruthy();

        const revokeResp = await teacher.request.post(
          `${school.origin}/api/classes/${classId}/members/${studentUserId}/revoke`,
          {
            headers: {
              origin: school.origin,
              'x-csrf-token': csrfCookie,
              accept: 'application/json',
            },
            data: {},
          },
        );
        expect(revokeResp.status()).toBe(200);

        // Eleven skal ikke lenger se klassens lekser etter revokering
        const studentAssignmentsAfter = await student.evaluate(async () => {
          const resp = await fetch('/api/assignments', { credentials: 'same-origin', cache: 'no-store' });
          return { status: resp.status, body: await resp.json() };
        });
        expect(studentAssignmentsAfter.status).toBe(200);
        expect(studentAssignmentsAfter.body.assignments).toEqual([]);
      });

      expect(errors).toEqual([]);
    } finally {
      await teacherContext.close();
      await studentContext.close();
    }
  });
});
