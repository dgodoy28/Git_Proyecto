import { Page } from '@playwright/test';
import { test, expect } from '@playwright/test';


//FUNCION PARA TOMAR SCREENSHOTS
export async function TomarCaptura(page, nombrecaptura: string) {
  await test.info().attach('screenshot', {
    body: await page.screenshot({ path: `screenshots/${nombrecaptura}.png`, fullPage: true }),
    contentType: 'image/png',
  });
}