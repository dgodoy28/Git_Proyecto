import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from "../utils/Screenshot";
import { Locators } from ".//localizadores";

export class CambiarEstadoDemanda{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }


    async Aprobar_o_Rechazar_Demanda(
        expediente:string,
        estadodemanda:string,
        motivorechazo:string
    ){

        await expect(this.page.getByRole('textbox', { name: 'Buscar' })).toBeEditable();
        await this.page.getByRole('button', { name: 'Filtros' }).click();
        await this.page.getByRole('textbox', { name: 'Número de radicado' }).click();
        await this.page.getByRole('textbox', { name: 'Número de radicado' }).fill(expediente);
        await this.page.getByRole('button', { name: 'Aplicar filtros' }).click();
        await this.page.waitForTimeout(2000);

        await this.locators.L_pagp_Btn_RevisarDemanda.click();
        await TomarCaptura(this.page, 'Revisar Demanda')
        await this.page.waitForTimeout(2000);
        await expect(this.locators.L_pagp_Btn_Siguiente).toBeVisible()
        await TomarCaptura(this.page, 'Boton paso 1')
        await this.locators.L_pagp_Btn_Siguiente.click()
        await this.page.waitForTimeout(2000);
        await expect(this.locators.L_pagp_Btn_Siguiente).toBeVisible()
        await TomarCaptura(this.page, 'Boton paso 2')
        await this.locators.L_pagp_Btn_Siguiente.click()
        await this.page.waitForTimeout(2000);
        await expect(this.locators.L_pagp_Btn_Siguiente).toBeVisible()
        await TomarCaptura(this.page, 'Boton paso 3')
        await this.locators.L_pagp_Btn_Siguiente.click()        
        await TomarCaptura(this.page, 'Numero demanda')

        switch (estadodemanda){
            case 'Aprobar':
                await expect(this.page.getByRole('button', { name: `${estadodemanda}` })).toBeVisible();
                await this.page.getByRole('button', { name: `${estadodemanda}` }).click();
                await expect(this.locators.L_pagp_Btn_Aprobar).toBeVisible();
                await this.locators.L_pagp_Btn_Aprobar.click();
                await expect(this.locators.L_Paso4_Demandaaprobada).toBeVisible();
                await TomarCaptura(this.page, 'Demanda guardada')
                break;
            case 'Rechazar':
                await expect(this.page.getByRole('button', { name: `${estadodemanda}` })).toBeVisible()
                await this.page.getByRole('button', { name: `${estadodemanda}` }).click();
                await this.locators.L_pagp_MotivoRechazo.click();
                await this.locators.L_pagp_MotivoRechazo.fill(motivorechazo);
                await TomarCaptura(this.page, 'Demanda rechazada')
                await expect(this.page.getByRole('button', { name: `${estadodemanda}` })).toBeVisible()
                await this.page.getByRole('button', { name: `${estadodemanda}` }).click();  
                await expect(this.locators.L_Paso4_Demandarechazada).toBeVisible();
                await TomarCaptura(this.page, 'Demanda rechazada')                              
                break;
        }
    }
}
