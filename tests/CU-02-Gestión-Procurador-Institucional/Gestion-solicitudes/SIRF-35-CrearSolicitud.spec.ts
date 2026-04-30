import { test, expect } from '@playwright/test';

test('Crear nueva solicitud', async ({ page }) => {
    await test.step('Navegar a la pagina principal demandas judiciales', async () => {
        await page.goto('https://sirf.sinapsis.global/demandas/consultar-demandas');
      })

      await test.step('Seleccionar perfil PROCURADOR', async () => {
        await page.getByRole('button', { name: 'Analista' }).click();
        await page.getByText('person_outline  Procurador ').click(); //cambiar Procurador por otro perfil Gerencia Administrativa, si es procurador comentar esta linea de codigo
      })   
      
      await test.step('Ingresar a opción Solicitudes y nueva solicitud', async () => {
        await page.getByRole('link', { name: 'Solicitudes' }).click();
        await page.getByRole('link', { name: 'Nueva solicitud' }).click();
        await expect(page.getByText('Crea nueva solicitud ingresando la institución y el detalle que solicita.')).toBeVisible();
        await test.info().attach('screenshot', {
            body: await page.screenshot({ path: 'Screenshots_sirf/screenshot.png', fullPage: true }),
            contentType:'image/png', 
        })
      })

      await test.step('Llenar datos para nueva solicitud', async () => {
        await page.locator('app-select').filter({ hasText: 'Institución *Seleccione la' }).getByRole('combobox').click();
        await page.getByText('Administración Aduanera de Honduras').click(); //cambiar la institución para elegir una diferente.
        await page.locator('app-select').filter({ hasText: 'Procurador *Seleccione un' }).getByRole('combobox').click();
        await test.info().attach('screenshot', {
          body: await page.screenshot({ path: 'Screenshots_sirf/screenshot.png', fullPage: true }),
          contentType:'image/png', 
      })
        await expect(page.locator('app-select').filter({ hasText: 'Procurador *Seleccione un' }).getByRole('combobox')).toBeVisible();
        await expect(page.getByRole('textbox',{name: 'Qué información solicita'})).toBeEditable();
      })   
});
