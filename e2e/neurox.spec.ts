import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'iphone-se', width: 375, height: 667 },
  { name: 'iphone-14', width: 390, height: 844 },
  { name: 'iphone-16', width: 393, height: 852 },
  { name: 'ipad-mini', width: 768, height: 1024 },
  { name: 'ipad-a16-portrait', width: 820, height: 1180 },
  { name: 'ipad-a16-landscape', width: 1180, height: 820 },
  { name: 'ipad-pro', width: 1024, height: 1366 },
  { name: 'laptop-hd', width: 1366, height: 768 },
  { name: 'laptop-1440', width: 1440, height: 900 },
  { name: 'desktop-fhd', width: 1920, height: 1080 },
];

test('flujo integral, carga 3D real, búsqueda, persistencia, simulador, examen, caso y recarga', async ({ page }) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  const failedRequests: string[] = [];
  let brainLoadedHttp = false;
  let dracoWasmHttp = false;

  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
  });
  page.on('response', (res) => {
    const url = res.url();
    if (url.includes('models/brain.glb') && res.status() === 200) brainLoadedHttp = true;
    if (url.includes('draco_decoder.wasm') && res.status() === 200) dracoWasmHttp = true;
    if (res.status() >= 400 && !url.includes('favicon.ico')) {
      failedRequests.push(`${res.status()} ${url}`);
    }
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  const t0 = Date.now();
  await page.goto('/');
  await page.getByRole('heading', { name: 'NEURO X' }).waitFor({ timeout: 10_000 });
  const loadMs = Date.now() - t0;
  console.log(`Initial render ms: ${loadMs}`);

  // Esperar a que desaparezca el splash inicial
  await page.waitForTimeout(850);
  await page.screenshot({ path: 'e2e-shots/01-dashboard-desktop.png', fullPage: false });

  // Buscador universal (carga diferida)
  await page.getByRole('button', { name: /Buscar conceptos/ }).first().click();
  const searchInput = page.locator('input[placeholder*="Buscar"]').first();
  await searchInput.waitFor({ timeout: 5_000 });
  await searchInput.fill('hipocampo');
  await page.waitForTimeout(250);
  await expect(page.getByText(/Hipocampo/i).first()).toBeVisible();
  await page.keyboard.press('Escape');

  // Atlas 3D — esperar carga real de brain.glb + Draco WASM
  await page.goto('/#/atlas');
  await page.getByRole('heading', { name: 'Neuroanatomía macroscópica' }).waitFor();
  const t3d = Date.now();
  await page.getByText(/Cargando modelo anatómico 3D/).waitFor({ state: 'detached', timeout: 30_000 }).catch(() => {});
  const brainMs = Date.now() - t3d;
  console.log(`Atlas 3D load/decode wait ms: ${brainMs}, brainLoadedHttp=${brainLoadedHttp}, dracoWasmHttp=${dracoWasmHttp}`);
  await page.waitForTimeout(600);
  await page.locator('.nx-viewport').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'e2e-shots/02-atlas-3d.png', fullPage: false });
  expect(brainLoadedHttp, 'models/brain.glb debe responder HTTP 200').toBe(true);

  // Electrofisiología (manipular simulación)
  await page.goto('/#/electrophysiology');
  await page.getByRole('heading', { name: 'Electrofisiología avanzada' }).waitFor();
  await page.waitForTimeout(350);
  await page.screenshot({ path: 'e2e-shots/03-electrophysiology.png', fullPage: false });

  // Neurorradiología (imágenes reales)
  await page.goto('/#/neuroradiology');
  await page.getByRole('heading', { name: 'Neurorradiología' }).waitFor();
  await page.waitForTimeout(450);
  await page.locator('img[src*="imaging/"]').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'e2e-shots/04-neuroradiology.png', fullPage: false });

  // Módulos adicionales para auditoría visual
  await page.goto('/#/neuron-lab');
  await page.getByRole('heading', { name: 'Neuron Lab' }).waitFor();
  await page.waitForTimeout(700);
  await page.locator('.nx-viewport').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'e2e-shots/07-neuron-lab.png', fullPage: false });

  await page.goto('/#/eeg-master');
  await page.getByRole('heading', { name: 'EEG Master' }).waitFor();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'e2e-shots/08-eeg-master.png', fullPage: false });

  await page.goto('/#/mind-x');
  await page.getByRole('heading', { name: /Mind X/ }).waitFor();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'e2e-shots/09-mind-x.png', fullPage: false });

  await page.goto('/#/neuropathology');
  await page.getByRole('heading', { name: 'Neuropatología' }).waitFor();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'e2e-shots/11-neuropathology.png', fullPage: false });

  await page.goto('/#/cognition');
  await page.getByRole('heading', { name: 'Neurociencia cognitiva' }).waitFor();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'e2e-shots/12-cognition.png', fullPage: false });

  // Completar una lección y comprobar persistencia tras recarga (sin splash repetido)
  await page.goto('/#/academy');
  await page.getByRole('button', { name: 'Marcar completada', exact: true }).click();
  await page.getByRole('button', { name: 'Completada', exact: true }).waitFor();
  await page.waitForTimeout(350);
  await page.reload();
  await page.getByRole('button', { name: 'Completada', exact: true }).waitFor({ timeout: 10_000 });
  await expect(page.getByText('1 / 25')).toBeVisible();
  await page.screenshot({ path: 'e2e-shots/05-academy.png', fullPage: false });

  // Guardar una nota y comprobar tras recarga
  await page.goto('/#/progress');
  await page.getByLabel('Título de la nota').fill('Nota E2E');
  await page.getByLabel('Contenido de la nota').fill('Contenido persistido en IndexedDB.');
  await page.getByRole('button', { name: 'Guardar nota' }).click();
  await expect(page.getByText('Nota E2E')).toBeVisible();
  await page.waitForTimeout(350);
  await page.reload();
  await expect(page.getByText('Nota E2E')).toBeVisible({ timeout: 10_000 });

  // Realizar un examen corto
  await page.goto('/#/assessments');
  await page.getByLabel('Número de preguntas').selectOption('5');
  await page.getByRole('button', { name: /Iniciar/ }).click();
  await expect(page.getByText(/Pregunta 1 \/ 5/)).toBeVisible();

  // Hospital Virtual
  await page.goto('/#/neuro-clinic');
  await page.getByRole('heading', { name: /NEURO CLINIC/ }).waitFor();
  await page.getByRole('button', { name: 'Siguiente paso' }).click();
  await expect(page.getByText('Enfermedad actual')).toBeVisible();

  // Fuentes e inventario
  await page.goto('/#/sources');
  await expect(page.getByText('Inventario real vs. meta de versión completa')).toBeVisible();
  await page.screenshot({ path: 'e2e-shots/06-sources.png', fullPage: false });

  // Probar tema claro
  await page.goto('/#/');
  await page.getByRole('button', { name: /tema/i }).first().click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'e2e-shots/10-light-theme.png', fullPage: false });

  expect(failedRequests, `Peticiones HTTP fallidas: ${failedRequests.join(', ')}`).toEqual([]);
  const critical = errors.filter((e) => !e.includes('WebGL') && !e.includes('SwiftShader'));
  expect(critical).toEqual([]);
});

test('auditoría de 10 tamaños de pantalla sin desbordamiento horizontal', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(850);
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.waitForTimeout(280);
    const info = await page.evaluate(() => {
      const cw = document.documentElement.clientWidth;
      const sw = document.documentElement.scrollWidth;
      const culprits: string[] = [];
      if (sw > cw + 2) {
        for (const el of document.querySelectorAll('*')) {
          const r = el.getBoundingClientRect();
          if (r.right > cw + 2) {
            culprits.push(`${el.tagName}.${String(el.className).slice(0, 40)} right=${Math.round(r.right)}`);
            if (culprits.length >= 6) break;
          }
        }
      }
      return { overflow: sw - cw, culprits };
    });
    expect(info.overflow, `Overflow en ${vp.name} (${vp.width}x${vp.height}): ${info.culprits.join('; ')}`).toBeLessThanOrEqual(2);
    if (vp.name === 'ipad-a16-portrait' || vp.name === 'ipad-a16-landscape' || vp.name === 'iphone-16') {
      await page.screenshot({ path: `e2e-shots/vp-${vp.name}.png`, fullPage: false });
    }
  }
});

test('funcionamiento offline real con Service Worker y caché', async ({ page, context }) => {
  test.setTimeout(45_000);
  await page.goto('/#/downloads');
  await page.getByRole('heading', { name: /Centro de descargas/ }).waitFor();

  // Esperar a que el Service Worker esté activo
  const swReady = await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) return false;
    const reg = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<null>((r) => setTimeout(() => r(null), 10_000)),
    ]);
    return Boolean(reg?.active);
  });
  expect(swReady, 'El Service Worker PWA debe activarse en preview de producción').toBe(true);

  // Recargar una vez para que el SW controle la pestaña y pasar a modo offline
  await page.reload();
  await page.getByRole('heading', { name: /Centro de descargas/ }).waitFor();
  await page.waitForTimeout(400);

  await context.setOffline(true);
  await page.goto('/#/glossary');
  await page.getByRole('heading', { name: /Glosario/ }).waitFor({ timeout: 10_000 });
  await expect(page.getByText('500 resultados', { exact: true })).toBeVisible();
  await context.setOffline(false);
});
