import { test, expect, Page } from '@playwright/test';
import {Locators} from '../localizadores'
import { TomarCaptura } from '../../utils/captura';

export class registraractivositcarreteras{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async registraractivositcarreteras( //
         departamento:string,
         municipio:string,
         nombrecarretera:string,
         idtramo:string,
         nombreteramo:string,
         descripcion:string,
         pavimentado:string,
         numerocarriles:string,
         largo:string,
         ancho:string,
         tipodematerial:string,
         valorpormetros:string){

         await expect(this.locators.L_Login_btn_RegistrarDesastresActivos).toBeVisible();
         await this.locators.L_Login_btn_RegistrarDesastresActivos.scrollIntoViewIfNeeded();
         await this.page.waitForTimeout(2000)
         await TomarCaptura(this.page, 'grafico'); 
         await this.locators.L_Login_btn_RegistrarDesastresActivos.click();

 
         await this.locators.RP_departamento.click()
         await expect(this.page.getByText(departamento, { exact: true }),).toBeVisible();
         await this.page.getByText(departamento, { exact: true }).click();
      
         await this.locators.RP_municipio.click();
         await this.page.waitForSelector('[role="option"]');
         await this.page.getByRole('option', { name: municipio, exact: true }).click();

       
         await this.locators.RC_nombrecarretera.click();
         await this.locators.RC_nombrecarretera.fill(nombrecarretera);

         await this.locators.RC_idtramo.click();
         await this.locators.RC_idtramo.fill(idtramo); 
         
         await TomarCaptura(this.page, '2_S');
         
         await this.locators.RC_nombreteramo.click();
         await this.locators.RC_nombreteramo.fill(nombreteramo);   
         
         await this.locators.RC_descripcion.click();
         await this.locators.RC_descripcion.fill(descripcion);  

         await this.page.getByRole('radio', { name: `${pavimentado}` }).check();

         await this.locators.RC_numerocarriles.click();
         await this.locators.RC_numerocarriles.fill(numerocarriles);

         await this.locators.RC_largo.click();
         await this.locators.RC_largo.fill(largo);  

         await this.locators.RC_ancho.click();
         await this.locators.RC_ancho.fill(ancho);  
         
         await this.locators.RC_tipodematerial.click()
         await expect(this.page.getByText(tipodematerial, { exact: true }),).toBeVisible();
         await this.page.getByText(tipodematerial, { exact: true }).click();
         
         await this.locators.RC_valorpormetros.click();
         await this.locators.RC_valorpormetros.fill(valorpormetros);    

        await TomarCaptura(this.page, '3_S');

        await expect(this.locators.L_btn_agregar_registro).toBeVisible();
        await this.locators.L_btn_agregar_registro.click();

        await expect(this.locators.L_btn_enviar_registro).toBeVisible();
        await TomarCaptura(this.page, '4_S');
        await this.locators.L_btn_enviar_registro.click();
        await TomarCaptura(this.page, '5_S');
        await expect(this.locators.L_btn_confirma_envio).toBeVisible();
        await this.locators.L_btn_confirma_envio.click();
        await expect(this.locators.RC_mensajeenviado).toBeVisible({ timeout: 60000 });
        await TomarCaptura(this.page, '6_S');   

    }

    
}