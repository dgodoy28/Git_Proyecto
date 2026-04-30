import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login';
import { Seleccionarperfil } from '../../Pages/seleccionarperfil';
import { registraractivosalud } from '../../Pages/RegistrarDesastresActivos/salud';
import { crear } from '../../test-data/crear-activos-danios/salud.json';
import { generarDatossalud } from '../../utils/generaciondatossalud';

test.setTimeout(90000);

test("Crear_Registro_Salud", async ({ page }, testInfo) => {
  const nombre = `Salud_${testInfo.repeatEachIndex}`;

  // Bloque para inicio de sesión 
  const inicarsesion = new Inicio_Sesion(page);
  const usuario = process.env.USER_SESAL || "";
  const password = process.env.PASSW || "";
  await inicarsesion.login(usuario, password);

  // Bloque seleccionar perfil
  const seleccionarGestionRiesgo = new Seleccionarperfil(page);
  await seleccionarGestionRiesgo.Seleccionar_perfil_sesal();

  // Generación de datos y registro
  const datosSalud = generarDatossalud();
  const registraractivo = new registraractivosalud(page);

  await registraractivo.registraractivosesal(
    datosSalud.fidcentro,
    crear.departamento,
    crear.municipio,
    crear.tipocentrosalud,
    datosSalud.fnombrecentro,
    datosSalud.flatitud,
    datosSalud.flongitud,
    datosSalud.fnumerodepisos,
    crear.caracteristicasconstructivas,
    datosSalud.fvalorpormetro,
    datosSalud.fareatotal
  );
});