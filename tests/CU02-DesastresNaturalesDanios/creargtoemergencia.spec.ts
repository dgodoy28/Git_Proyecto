import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login';
import { Seleccionarperfil } from '../../Pages/seleccionarperfil'
import {registrargastoemergencia} from '../../Pages/RegistrarDesastresActivos/gastosdeemergencia'
import {crear} from '../../test-data/crear-activos-danios/gtoemergencia.json'
import { generarDatosDanio } from '../../utils/generaciondatosgestionriesgo';


 test("Crear_Gasto_emergencia", async ({ page })  => {
  test.setTimeout(90000);
     //Bloque para inicio de sesión 
   const inicarsesion = new Inicio_Sesion(page);
   const usuario = process.env.USER_SEDUC || "";
   const password = process.env.PASSW || "";
   await inicarsesion.login(usuario, password);

   //Bloque seleccionar perfil

   const datosDanio = generarDatosDanio();
   const registrardanio = new registrargastoemergencia(page)
   await registrardanio.registrardanio(
    crear.departamento,
    crear.municipio,
    crear.fechaocurrencia,
    crear.nombreevento,
    crear.tipofenomeno,
    crear.conceptogasto,
    crear.fuenterecurso,
    datosDanio.fperdidaseco,
    crear.Especificar  
   );
});