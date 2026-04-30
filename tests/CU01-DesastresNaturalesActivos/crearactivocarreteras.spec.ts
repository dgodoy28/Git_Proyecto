import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login';
import { Seleccionarperfil } from '../../Pages/seleccionarperfil'
import {registraractivositcarreteras} from '../../Pages/RegistrarDesastresActivos/carreteras'
import {crear} from '../../test-data/crear-activos-danios/carreteras.json'
import {generarDatosCarreteras} from '../../utils/generardatoscarreteras';

  test.setTimeout(90000);
 test("Crear_Registro_Carreteras", async ({ page }, testInfo)  => {
  const nombre = `Carretera_${testInfo.repeatEachIndex}`;
     //Bloque para inicio de sesión 
   const inicarsesion = new Inicio_Sesion(page);
   const usuario = process.env.USER_SIT || "";
   const password = process.env.PASSW || "";
   await inicarsesion.login(usuario, password);

   //Bloque seleccionar perfil
   const seleccionarCarreteras = new Seleccionarperfil(page);
   await seleccionarCarreteras.Seleccionar_perfil_carreteras();

   //await page.pause();
  
   const datosCarreteras = generarDatosCarreteras();
   const registraractivo = new registraractivositcarreteras(page)
   await registraractivo.registraractivositcarreteras(
    crear.departamento,
    crear.municipio,
    datosCarreteras.fnombrecarretera,
    datosCarreteras.fidtramo,
    datosCarreteras.fnombretramo,
    crear.descripcion,
    crear.pavimentado,
    datosCarreteras.fnrocarriles,
    datosCarreteras.flargo,
    datosCarreteras.fancho,
    crear.tipodematerial,
    datosCarreteras.fvalormetros);
});

