import { test, Page} from '@playwright/test';


//FUNCION PARA TOMAR SCREENSHOTS
export async function TomarCaptura(Page:Page, nombrecaptura: string) {
  await test.info().attach('screenshot', {
    body: await Page.screenshot({ path: `screenshots/${nombrecaptura}.png`, fullPage: true }),
    contentType: 'image/png',
  });
}
