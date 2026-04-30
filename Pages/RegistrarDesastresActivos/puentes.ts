import { test, expect, Page } from '@playwright/test';
import {Locators} from '../localizadores'
import { TomarCaptura } from '../../utils/captura';

export class registraractivopuente{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async registraractivositpuente( //
         departamento:string,
         municipio:string,
         nombredelpuente:string,
         nombredeltramo:string,
         idpuente:string,
         latitud:string,
         longitud:string,
         tipodematerial:string,
         tipoconstruccion:string,
         area:string,
         numerocarrriles:string,
         numerodeapoyos:string,
         largo:string,
         valormetroslineales:string){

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

        await this.locators.RP_nombredelpuente.click()
        await this.locators.RP_nombredelpuente.fill(nombredelpuente)    
        
        await this.locators.RP_Nombredeltramo.click()
        await this.locators.RP_Nombredeltramo.fill(nombredeltramo)     
        
        await this.locators.RP_IDdelpuente.click()
        await this.locators.RP_IDdelpuente.fill(idpuente)         

        await TomarCaptura(this.page, '1_S');

        await this.locators.L_latitud.click()
        await this.locators.L_latitud.fill(latitud)

        await this.locators.L_Longitud.click()
        await this.locators.L_Longitud.fill(longitud)
          
         await this.locators.RP_tipodematerial.click()
         await expect(this.page.getByText(tipodematerial, { exact: true }),).toBeVisible();
         await this.page.getByText(tipodematerial, { exact: true }).click();

         await this.locators.RP_tipodeconstrucción.click()
         await expect(this.page.getByText(tipoconstruccion, { exact: true }),).toBeVisible();
         await this.page.getByText(tipoconstruccion, { exact: true }).click();        

        await TomarCaptura(this.page, '2_S');

        await this.locators.RP_area.click()
        await this.locators.RP_area.fill(area)     
        
        await this.locators.RP_numerodecarriles.click()
        await this.locators.RP_numerodecarriles.fill(numerocarrriles)             

        await this.locators.RP_numerodeapoyos.click()
        await this.locators.RP_numerodeapoyos.fill(numerodeapoyos)     
        
        await this.locators.RP_largo.click()
        await this.locators.RP_largo.fill(largo)      
        
        await this.locators.RP_valorpormetroslin.click()
        await this.locators.RP_valorpormetroslin.fill(valormetroslineales)          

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