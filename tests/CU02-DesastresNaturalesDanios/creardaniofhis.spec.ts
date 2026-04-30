import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../../Pages/Login';
import { Seleccionarperfil } from '../../Pages/seleccionarperfil'
import {registrargastoemergenciafhis} from '../../Pages/RegistrarDesastresActivos/gastosdeemergenciafhis'
import {crear} from '../../test-data/crear-activos-danios/gtoemergenciafhis.json'
import { generarDatosDanio } from '../../utils/generaciondatosgestionriesgo';

 test("Crear_Gasto_FHIS", async ({ page })  => {
  test.setTimeout(90000);
     //Bloque para inicio de sesión 
   const inicarsesion = new Inicio_Sesion(page);
   const usuario = process.env.USER_FHIS || "";
   const password = process.env.PASSW || "";
   await inicarsesion.login(usuario, password);

   //Bloque seleccionar perfil

   const datosDanio = generarDatosDanio();
   const registrardanio = new registrargastoemergenciafhis(page)
   await registrardanio.registrardaniofhis(
    crear.departamento,
    crear.municipio,
    crear.fechaocurrencia,
    crear.nombreevento,
    crear.tipofenomeno,
    crear.sector,
    crear.conceptogasto,
    crear.fuenterecurso,
    datosDanio.fperdidaseco,
    datosDanio.fperdidaseco,
    datosDanio.fperdidaseco,
    crear.ctototal,
    crear.Especificar  
   );
});