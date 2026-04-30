import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from "../../utils/Screenshot";
import { Locators } from "../localizadores";


export class editardatosgeneralespaso1{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async Editar_demanda_paso1(
         instanciaactual:string,
         estadodelproceso:string
         ){

          await TomarCaptura(this.page, '1')
          await this.locators.L_Paso1_Instanciaactual.click();
          await this.page.getByRole('option', { name: instanciaactual }).click();

          await this.locators.L_Paso1_Estadoproceso.click();
          await this.page.getByRole('option', { name: estadodelproceso }).click();
                            
          await TomarCaptura(this.page, 'Editar instancia')
          await this.locators.L_pagmodificar.click()
          await TomarCaptura(this.page, '2')
          await this.locators.L_pagp_btn_continuar.click()
          
      }
}