import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login'
import { Seleccionarperfil } from '../../Pages/seleccionarperfil'
import {registrargestiondelriesgo} from '../../Pages/RegistrarDesastresActivos/gestiondelriesgo'
import {crear} from '../../test-data/crear-activos-danios/gestiondelriesgo.json'
import { generarDatosDanio } from '../../utils/generaciondatosgestionriesgo';

 test("Crear_Gasto_Riesgo", async ({ page }, testInfo)  => {
  test.setTimeout(90000);
  const nombre = `GestiondelRiesgo_${testInfo.repeatEachIndex}`;
     //Bloque para inicio de sesión 
   const inicarsesion = new Inicio_Sesion(page);
   const usuario = process.env.USER_COPECO || "";
   const password = process.env.PASSW || "";
   await inicarsesion.login(usuario, password);

   //Bloque seleccionar perfil
   const seleccionarGestionRiesgo = new Seleccionarperfil(page);
   await seleccionarGestionRiesgo.Seleccionar_perfil_gr();

   const datosDanio = generarDatosDanio();
   const registrarriesgo = new registrargestiondelriesgo(page)
   await registrarriesgo.registrardanio(
    crear.tipofenomeno,
    crear.detalleevento,
    crear.departamento,
    crear.municipio,
    crear.aldea,
    datosDanio.ftarjetadedatos,
    datosDanio.ffallecidos,
    datosDanio.fheridos,
    datosDanio.fperdidos,
    datosDanio.fcasasdestruidas,
    datosDanio.fcasasdaniadas,
    datosDanio.fafectadosindirectos,
    datosDanio.fafectadosdirectos,
    datosDanio.freubicados,
    datosDanio.fevacuados,
    datosDanio.fperdidaseco,
    datosDanio.fcentroeducativo,
    datosDanio.fhospitales,
    datosDanio.fdanioscultivos,
    datosDanio.fganadoperdido,
    datosDanio.fdanioscarreteras
   );
});