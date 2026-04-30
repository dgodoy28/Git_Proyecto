import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from "../../utils/Screenshot";
import { Locators } from "../localizadores";

export class editardatosgeneralespaso2{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);  
 }

 async Editar_demanda_paso2(
     sentidopronunciamientoDF:string,
     fechapronunciamientodefensaprevia:string,
     tipoderecursoseinterpuso:string,
     sentidopronunciamientoOR:string,
     fechapronunciamientootrorecurso:string,
     instanciaactual:string,
     estadodelproceso:string,
     juzgadodeletras:string,
     fechapronunciamientoprimera:string,
     cortedeapelelacion:string,
     fechapronunciamientosegunda:string,
     salas:string,
     fechapronunciamientorecurso:string,
     tiempoestimadomeses:string
   ){       

       if (tipoderecursoseinterpuso === 'Ninguno'){
         await this.locators.L_Paso2_Tipoderecurso.click()
         await this.page.getByRole('option', { name: tipoderecursoseinterpuso }).click();
          await TomarCaptura(this.page, 'Otro recurso 1')
       } else{
         await this.locators.L_Paso2_Tipoderecurso.click();
         await this.page.getByRole('option', { name: tipoderecursoseinterpuso }).click();
         await this.locators.L_Paso2_FechaPronunciamientoOR.click();
         await this.locators.L_Paso2_FechaPronunciamientoOR.fill(sentidopronunciamientoOR);         
         await this.page.locator(`input[id="sentidoPronunciamientoOtroRecurso_${fechapronunciamientootrorecurso}"]`).check();
         await TomarCaptura(this.page, 'Otro recurso')

            switch(true) {
              case instanciaactual ==='Primera' && estadodelproceso ==='En proceso':
                await this.locators.L_Paso2_Juzgadodeletras.click();
                await this.page.getByRole('option', { name: juzgadodeletras }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoP).toBeDisabled();
                await TomarCaptura(this.page, 'Primera')
                break;
              case instanciaactual ==='Primera' && estadodelproceso ==='Sentencia en firme':
                await this.locators.L_Paso2_Juzgadodeletras.click();
                await this.page.getByRole('option', { name: juzgadodeletras }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoP).toBeEnabled();
                await this.locators.L_Paso2_FechaPronunciamientoP.click();
                await this.locators.L_Paso2_FechaPronunciamientoP.fill(fechapronunciamientoprimera);
                await TomarCaptura(this.page, 'Primera')
                break;
              case instanciaactual ==='Primera' && estadodelproceso ==='Traslado por competencia':
                await this.locators.L_Paso2_Juzgadodeletras.click();
                await this.page.getByRole('option', { name: juzgadodeletras }).click();
                await TomarCaptura(this.page, 'Primera')
                break;
              case instanciaactual ==='Segunda O Apelación'&& estadodelproceso ==='En proceso':
                await this.locators.L_Paso2_Juzgadodeletras.click();
                await this.page.getByRole('option', { name: juzgadodeletras }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoP).toBeEnabled();
                await this.locators.L_Paso2_FechaPronunciamientoP.click();
                await this.locators.L_Paso2_FechaPronunciamientoP.fill(fechapronunciamientoprimera);
                await this.locators.L_Paso2_CorteApelacion.click()
                await this.page.getByRole('option', { name: cortedeapelelacion }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoS).toBeDisabled();
                await TomarCaptura(this.page, 'Segunda o apelación')
                break;
              case instanciaactual ==='Segunda O Apelación'&& estadodelproceso ==='Sentencia en firme':
                await this.locators.L_Paso2_Juzgadodeletras.click();
                await this.page.getByRole('option', { name: juzgadodeletras }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoP).toBeEnabled();
                await this.locators.L_Paso2_FechaPronunciamientoP.click();
                await this.locators.L_Paso2_FechaPronunciamientoP.fill(fechapronunciamientoprimera);
                await this.locators.L_Paso2_CorteApelacion.click()
                await this.page.getByRole('option', { name: cortedeapelelacion }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoS).toBeEnabled();
                await this.locators.L_Paso2_FechaPronunciamientoS.click();
                await this.locators.L_Paso2_FechaPronunciamientoS.fill(fechapronunciamientosegunda);
                await TomarCaptura(this.page, 'Segunda o apelación')
                break;
              case instanciaactual ==='Segunda O Apelación' && estadodelproceso ==='Traslado por competencia':
                await this.locators.L_Paso2_CorteApelacion.click()
                await this.page.getByRole('option', { name: cortedeapelelacion }).click();
                await TomarCaptura(this.page, 'Segunda o apelación')
                break;
              case instanciaactual ==='Recurso Extraordinario De Casación'&& estadodelproceso ==='En proceso':
                await this.locators.L_Paso2_Juzgadodeletras.click();
                await this.page.getByRole('option', { name: juzgadodeletras }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoP).toBeEnabled();
                await this.locators.L_Paso2_FechaPronunciamientoP.click();
                await this.locators.L_Paso2_FechaPronunciamientoP.fill(fechapronunciamientoprimera);
                await this.locators.L_Paso2_CorteApelacion.click()
                await this.page.getByRole('option', { name: cortedeapelelacion }).click();
                await this.locators.L_Paso2_FechaPronunciamientoS.click();
                await this.locators.L_Paso2_FechaPronunciamientoS.fill(fechapronunciamientosegunda);
                await this.locators.L_Paso2_RecursoCasacion.click()
                await this.page.getByRole('option', { name: salas }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoRC).toBeDisabled()
                await TomarCaptura(this.page, 'Recurso extraordinario de casación')
                break;                
              case instanciaactual ==='Recurso Extraordinario De Casación'&& estadodelproceso ==='Sentencia en firme':
                await this.locators.L_Paso2_Juzgadodeletras.click();
                await this.page.getByRole('option', { name: juzgadodeletras }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoP).toBeEnabled();
                await this.locators.L_Paso2_FechaPronunciamientoP.click();
                await this.locators.L_Paso2_FechaPronunciamientoP.fill(fechapronunciamientoprimera);
                await this.locators.L_Paso2_CorteApelacion.click()
                await this.page.getByRole('option', { name: cortedeapelelacion }).click();
                await this.locators.L_Paso2_FechaPronunciamientoS.click();
                await this.locators.L_Paso2_FechaPronunciamientoS.fill(fechapronunciamientosegunda);
                await this.locators.L_Paso2_RecursoCasacion.click()
                await this.page.getByRole('option', { name: salas }).click();
                await expect(this.locators.L_Paso2_FechaPronunciamientoRC).toBeEnabled()
                 await this.locators.L_Paso2_FechaPronunciamientoRC.click();
                await this.locators.L_Paso2_FechaPronunciamientoRC.fill(fechapronunciamientorecurso);
                await TomarCaptura(this.page, 'Recurso extraordinario de casación')
                break;
              case instanciaactual ==='Recurso Extraordinario De Casación'&& estadodelproceso ==='Traslado por competencia':
                await this.locators.L_Paso2_RecursoCasacion.click()
                await this.page.getByRole('option', { name: salas }).click();
                await TomarCaptura(this.page, 'Recurso extraordinario de casación')
                break;
              }    

         await this.locators.L_Paso2_Tiempoestimadomeses.click();         
         await this.locators.L_Paso2_Tiempoestimadomeses.fill(tiempoestimadomeses);

         await expect(this.locators.L_Paso1_BtnGuardar).toBeVisible();
         await this.locators.L_Paso1_BtnGuardar.click();
         await TomarCaptura(this.page, 'Botón Guardar')

       }
 }
}    
 