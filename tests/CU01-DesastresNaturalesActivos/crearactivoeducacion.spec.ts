import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login';
import { Seleccionarperfil } from '../../Pages/seleccionarperfil';
import { registraractivoeducacion } from '../../Pages/RegistrarDesastresActivos/educacion';
import { crear } from '../../test-data/crear-activos-danios/educacion.json';
import { generarDatoseducacion } from '../../utils/generaciondatoseducacion';

test.setTimeout(90000);

test("Crear_Registro_Educación", async ({ page }) => {
  // Bloque para inicio de sesión 
  const inicarsesion = new Inicio_Sesion(page);
  const usuario = process.env.USER_SEDUC || "";
  const password = process.env.PASSW || "";
  await inicarsesion.login(usuario, password);

  // Bloque seleccionar perfil
  const seleccionarCarreteras = new Seleccionarperfil(page);
  await seleccionarCarreteras.Seleccionar_perfil_educacion();

  // Generación de datos y registro
  const datosEducacion = generarDatoseducacion();
  const registraractivo = new registraractivoeducacion(page);

  await registraractivo.registraractivoseducacion(
    crear.departamento,
    crear.municipio,
    crear.aldea,
    crear.areageografica,
    datosEducacion.flatitud,
    datosEducacion.flongitud,
    datosEducacion.fnombrecentro,
    datosEducacion.fcodigocentro,
    crear.nivelcentro,
    datosEducacion.fidplantel,
    datosEducacion.fnrocentros,
    datosEducacion.fnroaulas,
    datosEducacion.fnropisos,
    crear.tipoestructura,
    crear.tipolosa,
    crear.tipocimentacion,
    datosEducacion.fsuperficie,
    datosEducacion.fvalorpormetro
  );
});