import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from "../../utils/Screenshot";
import { Locators } from "../localizadores";

export class datosgeneralespaso4{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   

    async Crear_Demanda_paso4( //DATOS REQUERIDOS PARA LLENAR EL FORMULARIO DEL PASO 4
        tipodepersona:string,
        nombres:string,
        apellidos:string ,
        tipoidentificacion:string,
        nroidentificacion:string ,
        jurisdiccion:string,
        ultimosalariomensual:string,
        pretesionsalarialmensual:string,
        fechaingresoempleado:string,
        Solicitainteres:boolean,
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

        await this.locators.L_Paso4_Tipodepersona.click();
        await this.page.getByRole('option', { name: tipodepersona }).click();

        if (tipodepersona==="Natural"){
          await this.locators.L_Paso4_Nombredemandante.click();
          await this.locators.L_Paso4_Nombredemandante.fill(nombres);  

          await this.locators.L_Paso4_Apellidodemandante.click();
          await this.locators.L_Paso4_Apellidodemandante.fill(apellidos);
        }else {
          await this.locators.L_Paso4_Nombredemandante.click();
          await this.locators.L_Paso4_Nombredemandante.fill(nombres); 
        }
    
        await this.locators.L_Paso4_Tipodeidentificacion.click();
        await this.page.getByRole('option', { name: tipoidentificacion }).click();

        await this.locators.L_Paso4_Identificacion.click();
        await this.locators.L_Paso4_Identificacion.fill(nroidentificacion);

        if (jurisdiccion==="Laboral"){
        await this.locators.L_Paso4_Ultimosalario.click();
        await this.locators.L_Paso4_Ultimosalario.fill(ultimosalariomensual);
        await this.locators.L_Paso4_Pretensionsalarial.click();
        await this.locators.L_Paso4_Pretensionsalarial.fill(pretesionsalarialmensual);          
        }else {
          console.warn(`Ultimo salario y pretensión salarial aplica cuando la jurisdiccion es: ${jurisdiccion}`);
        }   

        await TomarCaptura(this.page, 'Datos demandante')

        await this.locators.L_Paso4_Fechaingreso.click();
        await this.locators.L_Paso4_Fechaingreso.fill(fechaingresoempleado);

        if (Solicitainteres) {
            await this.page.locator('#sefin-custom-radio-switchsolicitaIntereses-0 div').nth(1).click();
        }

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
        // Alta parámetro first(), Media-Alta parámetro nth(1), Media-Baja parámetro nth(2), Baja parámetro nth(3)
        await this.page.getByRole('row', { name: 'Fortaleza de la defensa *' }).getByRole('radio').nth(fortalezaDefensa).check();
        await this.page.getByRole('row', { name: 'Fortaleza probatoria *' }).getByRole('radio').nth(fortalezaProbatoria).check();
        await this.page.getByRole('row', { name: 'Riesgo procesal *' }).getByRole('radio').nth(riesgoProcesal).check();
        await this.page.getByRole('row', { name: 'Nivel de jurisprudencia *' }).getByRole('radio').nth(nivelJurisprudencia).check();
        await TomarCaptura(this.page, 'Criterios cualitativos')
        
        await expect(this.locators.L_Paso4_Solicitaraprobacion).toBeVisible({ timeout: 30000 });
        await this.locators.L_Paso4_Solicitaraprobacion.click();
        await TomarCaptura(this.page, 'Botón Guardar paso 4')
        await expect(this.locators.L_Paso4_Solicitarrevision).toBeVisible();
        await this.locators.L_Paso4_Solicitarrevision.click();
        await expect(this.locators.L_Paso4_Demandaguardada).toBeVisible({ timeout: 60000 });
        await TomarCaptura(this.page, 'Demanda guardada')
    }
        
}
