import { test, expect, Page } from '@playwright/test';
import {Locators} from '../localizadores'
import { TomarCaptura } from '../../utils/captura';

export class registraractivosalud{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async registraractivosesal( //
         idcentro:string,
         departamento:string,
         municipio:string,
         tipocentro:string,
         nombrecentro:string,
         latitud:string,
         longitud:string,
         numerodepisos:string,
         caracteristicasconst:string,
         valorpormetro:string,
         areatotal:string){

         await expect(this.locators.L_Login_btn_RegistrarDesastresActivos).toBeVisible();
         await this.locators.L_Login_btn_RegistrarDesastresActivos.scrollIntoViewIfNeeded();
         await this.page.waitForTimeout(2000)
         await TomarCaptura(this.page, 'grafico'); 
         await this.locators.L_Login_btn_RegistrarDesastresActivos.click();

         await this.locators.RS_ID_centro.click();
         await this.locators.RS_ID_centro.fill(idcentro)
 
         await this.locators.L_departamento.click()
         await expect(this.page.getByText(departamento, { exact: true }),).toBeVisible();
         await this.page.getByText(departamento, { exact: true }).click();
      
         await this.locators.L_municipio.click();
         await this.page.waitForSelector('[role="option"]');
         await this.page.getByRole('option', { name: municipio, exact: true }).click();

         await this.locators.RS_tipocentrosalud.click()
         await this.page.getByText(tipocentro, { exact: true }).click();

        await this.locators.RS_nombredelcentro.click()
        await this.locators.RS_nombredelcentro.fill(nombrecentro)

        await TomarCaptura(this.page, '1_S');

        await this.locators.L_latitud.click()
        await this.locators.L_latitud.fill(latitud)

        await this.locators.L_Longitud.click()
        await this.locators.L_Longitud.fill(longitud)

        await TomarCaptura(this.page, '2_S');

        await this.locators.RS_numeropisos.click()
        await this.locators.RS_numeropisos.fill(numerodepisos)

         await this.locators.RS_caracteristicasconstructivas.click()
         await this.page.getByText(caracteristicasconst, { exact: true }).click(); 
         
        await this.locators.RS_valorporemetro.click()
        await this.locators.RS_valorporemetro.fill(valorpormetro)    
        
        await this.locators.RS_areatotal.click()
        await this.locators.RS_areatotal.fill(areatotal)           

        await TomarCaptura(this.page, '3_S');

        await expect(this.locators.L_btn_agregar_registro).toBeVisible();
        await this.locators.L_btn_agregar_registro.click();

        await expect(this.locators.L_btn_enviar_registro).toBeVisible();
        await TomarCaptura(this.page, '4_5');
        await this.locators.L_btn_enviar_registro.click();
        await TomarCaptura(this.page, '5_S');
        await expect(this.locators.L_btn_confirma_envio).toBeVisible();
        await this.locators.L_btn_confirma_envio.click();
        await expect(this.locators.GR_mensajeenviado).toBeVisible({ timeout: 60000 });
        await TomarCaptura(this.page, '6_S');
    }

    
}