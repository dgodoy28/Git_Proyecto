import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from "../utils/Screenshot";
import { Locators } from ".//localizadores";

export class buscardemanda{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }


    async Buscar_Expediente(
        expediente:string
    ){
        await expect(this.locators.L_pagp_Buscarexpediente).toBeEditable();
        await this.locators.L_pagp_Buscarexpediente.click();
        await TomarCaptura(this.page, 'Expediente')
        
        await this.locators.L_pagp_Buscarexpediente.click();
        await this.locators.L_pagp_Buscarexpediente.fill(expediente);

        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(3000);
        await this.locators.L_pagp_Editarexpediente.click();
        
        await TomarCaptura(this.page, 'Numero demanda')
    }
}
