import {test,expect} from '@playwright/test';
import path from 'node:path';
import {startStaticAppServer} from './helpers/static-app-server.js';
import {openNavItem} from './helpers/nav.js';
let server;
test.beforeAll(async()=>{server=await startStaticAppServer();});
test.afterAll(async()=>{await server.close();});
test('real download and file import in a clean profile preserve activity and verb evidence without sending pupil data',async({page,browser},testInfo)=>{
  const requests=[];page.on('request',req=>requests.push({url:req.url(),method:req.method()}));
  await page.goto(server.url);
  await page.locator('#studentNameInput').fill('Test «lokal»');await page.locator('.login-btn-primary').click();
  await page.evaluate(()=>{showPage('verbs');selectedVerbs=new Set(['hablar']);selectedTense='presente';startVerbSession();});
  const form=await page.locator('#verbInput').getAttribute('data-expected');
  await page.locator('#verbInput').fill(form);await page.getByRole('button',{name:'✓ Sjekk svar',exact:true}).click();
  await page.evaluate(()=>endVerbSession());
  await page.getByRole('button', { name: 'Innstillinger' }).click();
  const downloaded=page.waitForEvent('download');await page.getByRole('button',{name:'📥 Last ned JSON',exact:true}).click();
  const download=await downloaded;const file=await download.path();
  expect(download.suggestedFilename()).not.toContain('lokal');
  const expected=await page.evaluate(()=>({history:practiceHistory,progress:loadLearningProgress()}));
  const clean=await browser.newContext();const recovered=await clean.newPage();
  try {
    await recovered.addInitScript(() => {
      Object.defineProperty(window, 'showOpenFilePicker', { value: undefined, configurable: true });
    });
    await recovered.goto(server.url);
    expect(await recovered.evaluate(()=>localStorage.getItem('spansk123_studentName'))).toBeNull();
    const choosing=recovered.waitForEvent('filechooser');await recovered.locator('#welcomeCloudOpenBtn').click();
    await (await choosing).setFiles(file);
    await expect(recovered.locator('#mainApp')).toBeVisible();
    expect(await recovered.evaluate(()=>practiceHistory)).toEqual(expected.history);
    expect(await recovered.evaluate(()=>loadLearningProgress().skillProgress)).toEqual(expected.progress.skillProgress);
    await recovered.locator('#navHome').click();await expect(recovered.locator('#homeQuizWeeklyGoal')).toContainText('1 av 4 øvingsdager');
    await recovered.screenshot({path:testInfo.outputPath('final-home-desktop.png'),fullPage:true});
    await recovered.setViewportSize({width:390,height:844});
    await expect(recovered.locator('#homeLearningFeed')).toBeVisible();
    expect(await recovered.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await recovered.screenshot({path:testInfo.outputPath('final-home-mobile.png'),fullPage:true});
  } finally {await clean.close();}
  expect(requests.filter(req=>req.method!=='GET')).toEqual([]);
  expect(requests.filter(req=>!req.url.startsWith(new URL(server.url).origin))).toEqual([]);
});
