import { test, expect, Page } from '@playwright/test';
import {Locators} from '../localizadores'
import { TomarCaptura } from '../../utils/captura';

export class registrargestiondelriesgo{
    readonly page: Page;
    readonly locators: Locators;
  
    constructor(page: Page) {
      this.page = page;
      this.locators = new Locators(page);
    }
   
    async registrardanio( //
         tipodefenomeno:string,
         nombrefenomeno:string,
         departamento:string, 
         municipio:string, 
         aldea:string,
         ftarjetadedatos:string,
         ffallecidos:string,
         fheridos:string,
         fperdidos:string,
         fcasasdestruidas:string,
         fcasasdaniadas:string,
         fafectadosindirectos:string,
         fafectadosdirectos:string,
         freubicados:string,
         fevacuados:string,
         fperdidaseco:string,
         fcentroeducativo:string,
         fhospitales:string,
         fdanioscultivos:string,
         fganadoperdido:string,
         fdanioscarreteras:string){

         
         await expect(this.locators.L_Login_btn_RegistrarDesastresActivos).toBeVisible();
         await this.locators.L_Login_btn_RegistrarDesastresActivos.scrollIntoViewIfNeeded();
         await this.page.waitForTimeout(2000)
         await TomarCaptura(this.page, 'grafico'); 
         await this.locators.L_Login_btn_RegistrarDesastresActivos.click();

         await this.locators.GR_tipofenomeno.click()
         await this.page.getByRole('option', { name: tipodefenomeno, exact: true }).click();

       if (tipodefenomeno==="Tormenta" || tipodefenomeno==="Tormenta Tropical"|| tipodefenomeno==="Huracan"){
          await this.locators.GR_detalleevento.click();
          await this.locators.GR_detalleevento.fill(nombrefenomeno);
        }
    
        await this.locators.L_departamento.click()
        await expect(this.page.getByText(departamento, { exact: true }),).toBeVisible();
        await this.page.getByText(departamento, { exact: true }).click();
      
        await this.locators.L_municipio.click();
        await this.page.waitForSelector('[role="option"]');
        await this.page.getByRole('option', { name: municipio, exact: true }).click();

        await this.locators.L_aldea.click();
        await this.page.getByRole('option', { name: aldea, exact: true }).click();

        await this.locators.GR_tarjetadedatos.click();
        await this.locators.GR_tarjetadedatos.fill(ftarjetadedatos)

         await TomarCaptura(this.page, '1');

        await this.locators.GR_fallecidos.click()
        await this.locators.GR_fallecidos.fill(ffallecidos)

        await this.locators.GR_heridos.click()
        await this.locators.GR_heridos.fill(fheridos)

        await this.locators.GR_perdidos.click()
        await this.locators.GR_perdidos.fill(fperdidos)

        await this.locators.GR_casasdestruidas.click();
        await this.locators.GR_casasdestruidas.fill(fcasasdestruidas)

        await this.locators.GR_casasdaniadas.click();
        await this.locators.GR_casasdaniadas.fill(fcasasdaniadas)

        await TomarCaptura(this.page, '2');

        await this.locators.GR_afectadosindirectos.click();
        await this.locators.GR_afectadosindirectos.fill(fafectadosindirectos)

        await this.locators.GR_afectadosdirectos.click();
        await this.locators.GR_afectadosdirectos.fill(fafectadosdirectos)

        await this.locators.GR_reubicados.click();
        await this.locators.GR_reubicados.fill(freubicados)

        await this.locators.GR_evacuados.click();
        await this.locators.GR_evacuados.fill(fevacuados)

        await this.locators.GR_perdidaseco.click();
        await this.locators.GR_perdidaseco.fill(fperdidaseco)

        await this.locators.GR_centroeducativo.click();
        await this.locators.GR_centroeducativo.fill(fcentroeducativo)

        await this.locators.GR_hospitales.click();
        await this.locators.GR_hospitales.fill(fhospitales)

        await this.locators.GR_danioscultivos.click();
        await this.locators.GR_danioscultivos.fill(fdanioscultivos)

        await TomarCaptura(this.page, '3');        

        await this.locators.GR_ganadoperdido.click();
        await this.locators.GR_ganadoperdido.fill(fganadoperdido)

        await this.locators.GR_danioscarreteras.click();
        await this.locators.GR_danioscarreteras.fill(fdanioscarreteras)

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


    }

}