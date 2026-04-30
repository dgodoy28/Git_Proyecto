import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login';
import { Seleccionarperfil } from '../../Pages/seleccionarperfil'
import {registraractivopuente} from '../../Pages/RegistrarDesastresActivos/puentes'
import {crear} from '../../test-data/crear-activos-danios/puentes.json'
import { generarDatospuentes } from '../../utils/generardatospuentes';

  test.setTimeout(90000);
test("Crear_Registro_Puentes", async ({ page }, testInfo) => {

   const nombre = `Puente_${testInfo.repeatEachIndex}`;
     //Bloque para inicio de sesión 
   const inicarsesion = new Inicio_Sesion(page);
   const usuario = process.env.USER_SIT || "";
   const password = process.env.PASSW || "";
   await inicarsesion.login(usuario, password);

   //Bloque seleccionar perfil
   const seleccionarperfilsit = new Seleccionarperfil(page);
   await seleccionarperfilsit.Seleccionar_perfil_puentes();
   
   const datosPuentes = generarDatospuentes();
   const registraractivopue = new registraractivopuente(page)
   await registraractivopue.registraractivositpuente(
    crear.departamento,
    crear.municipio,
    datosPuentes.fnombrepuente,
    datosPuentes.fnombretramo,
    datosPuentes.fidpuente,
    datosPuentes.flatitud,
    datosPuentes.flongitud,
    crear.tipodematerial,
    crear.tipoconstruccion,
    datosPuentes.farea,
    datosPuentes.fnrocarriles,
    datosPuentes.fnroapoyos,
    datosPuentes.flargo,
    datosPuentes.fareatotal)
});