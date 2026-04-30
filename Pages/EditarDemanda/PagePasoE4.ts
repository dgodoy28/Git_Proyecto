import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from "../../utils/Screenshot";
import { Locators } from "../localizadores";

export class editardatosgeneralespaso4{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   

    async Editar_demanda_paso4(
        instanciaactual:string,
        estadodelproceso:string,
        falloprimera:string,
        fallosegunda:string,
        fallorecurso:string,
        fortalezaDefensa: number,
        fortalezaProbatoria: number,
        riesgoProcesal: number,
        nivelJurisprudencia: number,
    ){
        await expect(this.page.getByRole('heading', { name: 'Datos de los demandantes' })).toBeVisible();

        switch(true) {
            case instanciaactual==='Primera' && estadodelproceso==='Sentencia en firme':
              await expect(this.page.locator(`input[id="falloPrimeraInstancia-0_${falloprimera}"]`)).toBeEnabled();
              await this.page.locator(`input[id="falloPrimeraInstancia-0_${falloprimera}"]`).check();
              break;      
            case instanciaactual==='Segunda O Apelación' && estadodelproceso==='En proceso':
              await expect(this.page.locator(`input[id="falloPrimeraInstancia-0_${falloprimera}"]`)).toBeEnabled();
              await this.page.locator(`input[id="falloPrimeraInstancia-0_${falloprimera}"]`).check();
              break;             
            case instanciaactual==='Segunda O Apelación' && estadodelproceso==='Sentencia en firme':
              await expect(this.page.locator(`input[id="falloSegundaInstancia-0_${fallosegunda}"]`)).toBeEnabled();
              await this.page.locator(`input[id="falloSegundaInstancia-0_${fallosegunda}"]`).check(); 
              break;
            case instanciaactual==='Recurso Extraordinario De Casación'&& estadodelproceso==='En proceso': 
              await expect(this.page.locator(`input[id="falloPrimeraInstancia-0_${falloprimera}"]`)).toBeEnabled();
              await this.page.locator(`input[id="falloPrimeraInstancia-0_${falloprimera}"]`).check();  
              await expect(this.page.locator(`input[id="falloSegundaInstancia-0_${fallosegunda}"]`)).toBeEnabled();
              await this.page.locator(`input[id="falloSegundaInstancia-0_${fallosegunda}"]`).check();
              await expect(this.page.locator(`input[id="falloRecursoCasacion-0_${fallorecurso}"]`)).toBeDisabled();
              break;  
            case instanciaactual==='Recurso Extraordinario De Casación'&& estadodelproceso==='Sentencia en firme':   
              await expect(this.page.locator(`input[id="falloRecursoCasacion-0_${fallorecurso}"]`)).toBeEnabled();
              await this.page.locator(`input[id="falloRecursoCasacion-0_${fallorecurso}"]`).check();
              break;
        } 
        await TomarCaptura(this.page, 'Datos demandante 2')
        
        // Criterios cualitativos
        const radio1 = this.page.locator(`//tr[td//label[contains(text(), "Fortaleza de la defensa")]]/td[${fortalezaDefensa}]//input[@type="radio"]`);
        await expect(radio1).toBeVisible()

        if (!(await radio1.isChecked())) {
            await radio1.check();
        }
        
        const radio2 = this.page.locator(`//tr[td//label[contains(text(), "Fortaleza probatoria")]]/td[${fortalezaProbatoria}]//input[@type="radio"]`);
        await expect(radio2).toBeVisible()

        if (!(await radio2.isChecked())) {
            await radio2.check();
        }

        const radio3 = this.page.locator(`//tr[td//label[contains(text(), "Riesgo procesal")]]/td[${riesgoProcesal}]//input[@type="radio"]`);
        await expect(radio3).toBeVisible()

        if (!(await radio3.isChecked())) {
            await radio3.check();
        }
        
        const radio4 = this.page.locator(`//tr[td//label[contains(text(), "Nivel de jurisprudencia")]]/td[${nivelJurisprudencia}]//input[@type="radio"]`);
        await expect(radio4).toBeVisible()

        if (!(await radio4.isChecked())) {
            await radio4.check();
        }
                   
        await TomarCaptura(this.page, 'Criterios cualitativos')

        await expect(this.locators.L_Paso4_Solicitaraprobacion).toBeVisible();
        await this.locators.L_Paso4_Solicitaraprobacion.click();
        await TomarCaptura(this.page, 'Botón Guardar paso 4')
        await expect(this.locators.L_Paso4_Solicitarrevision).toBeVisible();
        await this.locators.L_Paso4_Solicitarrevision.click();
        await expect(this.locators.L_Paso4_Demandaguardada).toBeVisible();
        await TomarCaptura(this.page, 'Demanda guardada')
    }
}
