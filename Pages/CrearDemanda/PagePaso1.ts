import { expect, Locator, Page } from "@playwright/test"; //LIBRERIAS DE PLAYWRIGHT
import { TomarCaptura } from "../../utils/Screenshot"; //IMPORTAR FUNCION PARA TOMAR CAPTURAS
import { Locators } from "../localizadores"; //IMPORTAR LOCALIZADORES


export class datosgeneralespaso1{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async Crear_Demanda_paso1( //DATOS REQUERIDOS PARA LLENAR EL FORMULARIO DEL PASO 1 prueba
         departamento:string,
         municipio:string, 
         anio:string,
         jurisdiccion:string, 
         expediente:string, 
         fechapresentaciondemanda:string, 
         instituciondemandada:string, 
         organismodederechoprivado:string,
         defensaprevia:number, 
         instanciaactual:string, 
         estadodelproceso:string, 
         pretension:string){

         
        const nivelinst = await this.locators.L_Paso1_Nivelinstitucion
           
        await this.locators.L_Paso1_Btnnuevademanda.click();
        
        await this.locators.L_Paso1_Departamento.click()
        await expect(this.page.getByText(departamento, { exact: true }),).toBeVisible();
        await this.page.getByText(departamento).click();

        await this.locators.L_Paso1_Municipio.click();
        await this.page.getByRole('option', { name: municipio, exact: true }).click();

        await this.page.locator('select').selectOption(anio);

        await this.locators.L_Paso1_Expediente.click();
        await this.locators.L_Paso1_Expediente.fill(expediente);

        await this.locators.L_Paso1_Jurisdiccion.click();
        await expect(this.page.getByText(jurisdiccion, { exact: true }),).toBeVisible();
        await this.page.getByText(jurisdiccion).click();
        await TomarCaptura(this.page, 'Item_1')

        await this.locators.L_Paso1_Fechapresentacion.click();
        await this.locators.L_Paso1_Fechapresentacion.fill(fechapresentaciondemanda);

        await this.locators.L_Paso1_Instituciondemandada.click();
        await expect(this.page.getByText(instituciondemandada, { exact: true }),).toBeVisible();
        await this.page.getByText(instituciondemandada).click();

        await this.locators.L_Paso1_Nivelinstitucion.innerText
        console.log(`Nivel Institucion ${this.locators.L_Paso1_Nivelinstitucion}`);
        await TomarCaptura(this.page, 'Item_2') 
         
        await this.page.getByLabel(organismodederechoprivado, { exact: true }).check();
        await TomarCaptura(this.page, 'Item_3')

        if (jurisdiccion==="Contencioso administrativo"){
          await this.page.locator('#sefin-custom-radio-switchinterpusoDefensaPrevia div').nth(defensaprevia).click();
        }else {
          console.warn(`Defensa Previa solo aplica cuando la jurisdiccion es: ${jurisdiccion}`);
        }
    
        await this.locators.L_Paso1_Instanciaactual.click();
        await this.page.getByRole('option', { name: instanciaactual }).click();

        await this.locators.L_Paso1_Estadoproceso.click();
        await this.page.getByText(estadodelproceso).click();

        await this.locators.L_Paso1_Pretension.click();
        await this.locators.L_Paso1_Pretension.fill(pretension);

        await expect(this.locators.L_Paso1_BtnGuardar).toBeVisible();
        await this.locators.L_Paso1_BtnGuardar.click();
        await TomarCaptura(this.page, 'Item_4')
    }

}