import { test, expect } from '@playwright/test';
import  { paso1,paso2,paso3,paso4 } from '../../../test-data/crear-demanda/SIRF-31-creardemanda.json'
import { datosgeneralespaso1 } from '../../../Pages/CrearDemanda/PagePaso1';
import { datosgeneralespaso2 } from '../../../Pages/CrearDemanda/PagePaso2';
import { datosgeneralespaso3 } from '../../../Pages/CrearDemanda/PagePaso3';
import { datosgeneralespaso4 } from '../../../Pages/CrearDemanda/PagePaso4';
import { Inicio_Sesion } from '../../../Pages/Login';
import {generarDatosDemandas} from '../../../utils/generardatosdemanda';
import dotenv from 'dotenv'
dotenv.config({ path: '.env' });

  test.setTimeout(60000);
 test("Crear demanda judicial", async ({ page }) => {
   //Bloque para inicio de sesión con usuario Procurador Institucional
   const inicarsesion = new Inicio_Sesion(page);
   const usuario = process.env.USER_Procurador || "";
   const password = process.env.PASSW_Procurador || "";
   await inicarsesion.login(usuario, password);

    const datosDemanda = generarDatosDemandas();

   // Paso 1: Información básica
   const demandaPage1 = new datosgeneralespaso1(page); // Crear instancia de la página de demanda
   await test.step("Llenar datos del paso1", async () => {
    console.log(`Demanda con instancia actual: ${paso1.instanciaactual} | En estado: ${paso1.estadodelproceso}`);
     await demandaPage1.Crear_Demanda_paso1(
       paso1.departamento,
       paso1.municipio,
       paso1.anio,
       paso1.jurisdiccion,
       datosDemanda.fnroexpediente,
       paso1.fechapresentaciondemanda,
       paso1.instituciondemandada,
       paso1.organismodederechoprivado,
       paso1.defensaprevia,
       paso1.instanciaactual,
       paso1.estadodelproceso,
       paso1.pretension
     );
   });

   // Paso 2: Información básica
   const demandaPage2 = new datosgeneralespaso2(page); // Crear instancia de la página de demanda
   await test.step("Llenar datos del paso2", async () => {
     await demandaPage2.Crear_Demanda_paso2(
       paso2.tipocuantia,
       paso2.monedadelacuantia,
       datosDemanda.fvalorcuantia,
       paso2.Componenteindeterminado,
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

   // Paso 3: Información básica
   const demandaPage3 = new datosgeneralespaso3(page); // Crear instancia de la página de demanda
   await test.step("Llenar datos del paso3", async () => {
     await demandaPage3.Crear_Demanda_paso3(
       datosDemanda.fnrocolegiacion,
       paso3.nombreprocuradorauxiliar,
       datosDemanda.fnrocolegiacion,
       paso3.nombreprocuradorjudiacial,
       paso3.instituciondefensa,
       datosDemanda.fobservacion,
       datosDemanda.frecomendacion
     );
   });
   // Paso 4: Información básica
   const demandaPage4 = new datosgeneralespaso4(page); // Crear instancia de la página de demanda
   await test.step("Llenar datos del paso4", async () => {
     await demandaPage4.Crear_Demanda_paso4(
       paso4.tipodepersona,
       datosDemanda.fnombre,
       datosDemanda.fapellido,
       paso4.tipoidentificacion,
       datosDemanda.fidentificaciondni,
       paso1.jurisdiccion,
       paso4.ultimosalariomensual,
       paso4.pretesionsalarialmensual,
       paso4.fechaingresoempleado,
       paso4.soliciaintereses,
       paso1.instanciaactual,
       paso1.estadodelproceso,
       paso4.falloprimera,
       paso4.fallosegunda,
       paso4.fallorecurso,
       datosDemanda.fcriterio,
       datosDemanda.fcriterio,
       datosDemanda.fcriterio,
       datosDemanda.fcriterio
     );
   });
 });

    
