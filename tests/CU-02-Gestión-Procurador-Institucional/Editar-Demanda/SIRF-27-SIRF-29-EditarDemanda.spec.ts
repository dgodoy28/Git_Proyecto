import { test, expect } from '@playwright/test';
import  { paso1,paso2,paso4 } from '../../../test-data/editar-demanda/SIRF-27-SIRF-29-EditarDemanda.json'
import { editardatosgeneralespaso1 } from '../../../Pages/EditarDemanda/PagePasoE1';
import { editardatosgeneralespaso2 } from '../../../Pages/EditarDemanda/PagePasoE2';
import { editardatosgeneralespaso4 } from '../../../Pages/EditarDemanda/PagePasoE4';
import { Inicio_Sesion } from '../../../Pages/Login';
import { CambiarEstadoDemanda } from '../../../Pages/CambiarEstadoDemanda';
import  { buscardemanda } from '../../../test-data/editar-demanda/SIRF-27-SIRF-29-EditarDemanda.json'
import { TomarCaptura } from "../../../utils/Screenshot";
import dotenv from 'dotenv'
require('dotenv').config({ path: '.env' });

test('Editar Demanda', async ({ page }) => {

      //Bloque para inicio de sesión con usuario Procurador Institucional 
      const inicarsesion = new Inicio_Sesion(page);
      await inicarsesion.login;
      const usuario = process.env.USER_Procurador || "";
      const password = process.env.PASSW_Procurador || "";
      await inicarsesion.login(usuario, password); 
  
      await test.step('Buscar demanda para editar Consulta Demandas', async () => {
        await TomarCaptura(page, 'Login correcto')
        await expect(page.getByRole('textbox', { name: 'Buscar' })).toBeEditable();
        page.getByRole('button', { name: 'Filtros' }).click();
        page.getByRole('textbox', { name: 'Número de radicado' }).click();
        await page.getByRole('textbox', { name: 'Número de radicado' }).fill(buscardemanda.nroexpediente);
        page.getByRole('button', { name: 'Aplicar filtros' }).click();
        await page.waitForTimeout(5000);
        await page.getByRole('link', { name: 'Icon pencil' }).click();
       })

       const demandaPage1 = new editardatosgeneralespaso1(page);  // Editar instancia de la página de demanda
       await test.step('Editar datos del paso1', async ()  => {
         await demandaPage1.Editar_demanda_paso1(
            paso1.instanciaactual,
            paso1.estadodelproceso          
           );
         });  

               // Paso 2: Información básica
      const demandaPage2 = new editardatosgeneralespaso2(page);  // Editar instancia de la página de demanda
      await test.step('Editar datos del paso2', async ()  => {
        await demandaPage2.Editar_demanda_paso2(
          paso2.sentidopronunciamientoDF,
          paso2.fechapronunciamientodefensaprevia,
          paso2.tipoderecursoseinterpuso,
          paso2.fechapronunciamientootrorecurso,
          paso2.sentidopronunciamientoOR,
          paso1.instanciaactual,
          paso1.estadodelproceso,
          paso2.juzgadodeletras,
          paso2.fechapronunciamientoprimera,
          paso2.cortedeapelelacion,
          paso2.fechapronunciamientosegunda,
          paso2.salas,
          paso2.fechapronunciamientorecurso,
          paso2.tiempoestimadomeses
          );
        });

        await page.getByRole('button', { name: 'Guardar y Continuar' }).click()
       

      // Paso 4: Información básica
      const demandaPage4 = new editardatosgeneralespaso4(page);  // Editar instancia de la página de demanda
      await test.step('Editar datos del paso4', async ()  => {
        await demandaPage4.Editar_demanda_paso4(
          paso1.instanciaactual,
          paso1.estadodelproceso,
          paso4.falloprimera,
          paso4.fallosegunda,
          paso4.fallorecurso,
          paso4.fortalezaDefensa,
          paso4.fortalezaProbatoria,
          paso4.riesgoProcesal,
          paso4.nivelJurisprudencia,            
          );
        });          
         
});

  