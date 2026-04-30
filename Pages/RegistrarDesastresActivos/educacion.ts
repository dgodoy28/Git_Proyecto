import { test, expect, Page } from '@playwright/test';
import {Locators} from '../localizadores'
import { TomarCaptura } from '../../utils/captura';

export class registraractivoeducacion{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async registraractivoseducacion( //
         departamento:string,
         municipio:string,
         aldea:string,
         areageografica:string,
         latitud:string,
         longitud:string,
         nombrecentro:string,
         codigocentro:string,
         nivelcentro:string,
         plantel:string,
         numerocentros:string,
         numeroaulas:string,
         numeropisos:string,
         tipoestructura:string,
         tipolosa:string,
         tipocimentacion:string,
         superficie:string,
         valorpormetro:string){


         await expect(this.locators.RE_tituloeducacion).toBeVisible();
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

         await this.locators.RE_aldea.click()
         await expect(this.page.getByText(aldea, { exact: true }),).toBeVisible();
         await this.page.getByText(aldea, { exact: true }).click();

         await this.page.getByRole('radio', { name: `${areageografica}` }).check();

         await this.locators.L_latitud.click()
         await this.locators.L_latitud.fill(latitud)

         await this.locators.L_Longitud.click()
         await this.locators.L_Longitud.fill(longitud)

         await TomarCaptura(this.page, '2');

         await this.locators.RE_nombrecentro.click()
         await this.locators.RE_nombrecentro.fill(nombrecentro)

         await this.locators.RE_codigocentro.click()
         await this.locators.RE_codigocentro.fill(codigocentro)

         await this.locators.RE_nivelcentro.click()
         await expect(this.page.getByText(nivelcentro, { exact: true }),).toBeVisible();
         await this.page.getByText(nivelcentro, { exact: true }).click();         

         await this.locators.RE_plantel.click()
         await this.locators.RE_plantel.fill(plantel)    
         
         await this.locators.RE_numerocentros.click()
         await this.locators.RE_numerocentros.fill(numerocentros)  

         await TomarCaptura(this.page, '3');

         await this.locators.RE_numeroaulas.click()
         await this.locators.RE_numeroaulas.fill(numeroaulas)    
         
         await this.locators.RE_numeropisos.click()
         await this.locators.RE_numeropisos.fill(numeropisos)  
         
         await this.locators.RE_tipoestructura.click()
         await expect(this.page.getByText(tipoestructura, { exact: true }),).toBeVisible();
         await this.page.getByText(tipoestructura, { exact: true }).click(); 

         await this.locators.RE_tipolosa.click()
         await expect(this.page.getByText(tipolosa, { exact: true }),).toBeVisible();
         await this.page.getByText(tipolosa, { exact: true }).click();          

         await this.locators.RE_tipocimentacion.click()
         await expect(this.page.getByText(tipocimentacion, { exact: true }),).toBeVisible();
         await this.page.getByText(tipocimentacion, { exact: true }).click();               

         await this.locators.RE_superficie.click()
         await this.locators.RE_superficie.fill(superficie)

         await this.locators.RE_valorpormetro.click()
         await this.locators.RE_valorpormetro.fill(valorpormetro)

         await TomarCaptura(this.page, '4');

        await expect(this.locators.L_btn_agregar_registro).toBeVisible();
        await this.locators.L_btn_agregar_registro.click();

        await expect(this.locators.L_btn_enviar_registro).toBeVisible();
        await TomarCaptura(this.page, '5');
        await this.locators.L_btn_enviar_registro.click();
        await TomarCaptura(this.page, '6');
        await expect(this.locators.L_btn_confirma_envio).toBeVisible();
        await this.locators.L_btn_confirma_envio.click();
        await expect(this.locators.GR_mensajeenviado).toBeVisible({ timeout: 60000 });
        await TomarCaptura(this.page, '7');

        await expect(this.locators.RE_tituloeducacion).toBeVisible();
        await this.locators.L_Login_btn_RegistrarDesastresActivos.scrollIntoViewIfNeeded();
        await TomarCaptura(this.page, '8');

    }

}