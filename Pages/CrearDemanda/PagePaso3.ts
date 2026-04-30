import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from "../../utils/Screenshot";
import { Locators } from "../../Pages/localizadores";

export class datosgeneralespaso3{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
    async Crear_Demanda_paso3( //DATOS REQUERIDOS PARA LLENAR EL FORMULARIO DEL PASO 3
        colegiacionprocuradorauxiliar:string,
         nombreprocuradorauxiliar:string,
         colegiacionprocuradorjudicial:string,
         nombreprocuradorjudiacial:string, 
         instituciondefensa:string,
         observaciones:string,
         recomendaciones:string){
            
        await expect(this.page.getByRole('heading', { name: 'Datos generales de la demanda PASO 3' })).toBeVisible();

        await this.locators.L_Paso3_Nrocolegiacionauxiliar.click();
        await this.locators.L_Paso3_Nrocolegiacionauxiliar.fill(colegiacionprocuradorauxiliar)

        await this.locators.L_Paso3_Nombrecolegiacionauxiliar.click();
        await this.locators.L_Paso3_Nombrecolegiacionauxiliar.fill(nombreprocuradorauxiliar)

        await this.locators.L_Paso3_Nrocolegiacionjudicial.click();
        await this.locators.L_Paso3_Nrocolegiacionjudicial.fill(colegiacionprocuradorjudicial)

        await this.locators.L_Paso3_Nombrecolegiacionjudicial.click();
        await this.locators.L_Paso3_Nombrecolegiacionjudicial.fill(nombreprocuradorjudiacial)

        await TomarCaptura(this.page, 'Datos institucion defensora')

        await this.page.getByRole('combobox').click();
        await this.page.getByRole('option', { name: instituciondefensa }).click();

        await this.locators.L_Paso3_Observaciones.click();
        await this.locators.L_Paso3_Observaciones.fill(observaciones)

        await this.locators.L_Paso3_Recomendaciones.click();
        await this.locators.L_Paso3_Recomendaciones.fill(recomendaciones);

        await expect(this.locators.L_Paso1_BtnGuardar).toBeVisible();
        await this.locators.L_Paso1_BtnGuardar.click();
        await TomarCaptura(this.page, 'Botón Guardar')

    }
        
}