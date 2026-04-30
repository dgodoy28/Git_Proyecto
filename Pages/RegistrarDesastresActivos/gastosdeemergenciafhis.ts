import { test, expect, Page } from '@playwright/test';
import {Locators} from '../../Pages/localizadores'
import { TomarCaptura } from '../../utils/captura';

export class registrargastoemergenciafhis{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async registrardaniofhis( //
        departamento:string,
        municipio:string,
        fechaocurrencia:string,
        nombreevento:string,
        tipofenomeno:string,
        sector:string,
        conceptogasto:string,
        fuenterecurso:string,
        ctoprevencion:string,
        ctoinversion:string,
        ctosupervision:string,
        ctototal:string,
        Especificar:string){

        await expect(this.locators.RF_menu).toBeVisible();    
        await this.locators.RF_menu.click();
        await this.locators.L_Login_btn_crear_registro.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(2000)
        await TomarCaptura(this.page, 'grafico'); 
        await this.locators.L_Login_btn_crear_registro.click();    
     
        await this.locators.RP_departamento.click()
        await expect(this.page.getByText(departamento, { exact: true }),).toBeVisible();
        await this.page.getByText(departamento, { exact: true }).click();
      
        await this.locators.RF_municipio.click();
        await this.page.waitForSelector('[role="option"]');
        await this.page.getByRole('option', { name: municipio, exact: true }).click();   
        
        await this.locators.RF_fechaocurrencia.click();
        await this.locators.RF_fechaocurrencia.fill(fechaocurrencia);

        await TomarCaptura(this.page, '1');
       
        await this.locators.RF_nombreevento.click();
        await this.locators.RF_nombreevento.fill(nombreevento);

        await this.locators.RF_tipofenomeno.click();
        await this.page.waitForSelector('[role="option"]');
        await this.page.getByRole('option', { name: tipofenomeno, exact: true }).click(); 

        await this.locators.RF_sector.click();
        await this.page.waitForSelector('[role="option"]');
        await this.page.getByRole('option', { name: sector, exact: true }).click(); 

        await this.locators.RF_conceptogasto.click();
        await this.locators.RF_conceptogasto.fill(conceptogasto);     
        
        
        await TomarCaptura(this.page, '2');

        if (fuenterecurso==="Otro"){
        await this.locators.RF_fuenterecurso.click();
        await this.page.waitForSelector('[role="option"]');
        await this.page.getByRole('option', { name: fuenterecurso, exact: true }).click();             
        await this.locators.RF_especificar.click();
        await this.locators.RF_especificar.fill(Especificar);
        }else {
        await this.locators.RF_fuenterecurso.click();
        await this.page.waitForSelector('[role="option"]');
        await this.page.getByRole('option', { name: fuenterecurso, exact: true }).click();  
        }

        await this.locators.RF_ctoprevencion.click();
        await this.locators.RF_ctoprevencion.fill(ctoprevencion);  
        
        await this.locators.RF_ctoinversion.click();
        await this.locators.RF_ctoinversion.fill(ctoinversion);   
        
        await this.locators.RF_ctosupervision.click();
        await this.locators.RF_ctosupervision.fill(ctosupervision);   

        if (fuenterecurso === "Otro"){        
        await this.locators.RF_especificar.click();
        await this.locators.RF_especificar.fill(Especificar);
        }
        
        await TomarCaptura(this.page, '3');        

        await expect(this.locators.L_btn_agregar_registro).toBeVisible();
        await this.locators.L_btn_agregar_registro.click();

        await expect(this.locators.L_btn_enviar_registro).toBeVisible();
        await TomarCaptura(this.page, '4');
        await this.locators.L_btn_enviar_registro.click();
        await TomarCaptura(this.page, '5');
        await expect(this.locators.L_btn_confirma_envio).toBeVisible();
        await this.locators.L_btn_confirma_envio.click();
        await expect(this.locators.RF_gastoenviado2).toBeVisible({ timeout: 60000 });
        await TomarCaptura(this.page, '6');
    }

}