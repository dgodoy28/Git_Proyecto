import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login';
import { CambiarEstadoDemanda } from '../../Pages/CambiarEstadoDemanda';
import  { buscardemanda } from '../../test-data/aprobar-rechazar_demanda/SIRF-31-Aprobar-o-Rechazar.json'
import { TomarCaptura } from "../../utils/Screenshot";
import dotenv from 'dotenv'
dotenv.config({ path: '.env' });


test('Aprobar o Rechazar demanda', async ({ page }) => {

      //Bloque para inicio de sesión con usuario Jefe Procurador Institucional 
      const inicarsesion = new Inicio_Sesion(page);
      await inicarsesion.login;
      const usuario = process.env.USER_Jefe_Procurador || "";
      const password = process.env.PASSW_Jefe_Procurador || "";
      await inicarsesion.login(usuario, password); 

       const estadodemandaPage1 = new CambiarEstadoDemanda(page);  // Crear instancia de la página de demanda
       await test.step('Paso 4- Aprobar o Rechazar demanda', async ()  => {
         await estadodemandaPage1.Aprobar_o_Rechazar_Demanda(
            buscardemanda.nroexpediente,
            buscardemanda.estadodemanda,
            buscardemanda.motivorechazo
           );
         });          
});

  