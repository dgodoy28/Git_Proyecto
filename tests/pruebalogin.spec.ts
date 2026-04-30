import { test, expect } from '@playwright/test';
import { Inicio_Sesion } from '../Pages/Login';
import dotenv from 'dotenv'
dotenv.config({ path: '.env' });

test.describe("Prueba inicio de sesión", () => {
  test("Inicio de sesión usuario valido", async ({ page }) => {
    const inicarsesion = new Inicio_Sesion(page);
    const usuario = process.env.USER || "";
    const password = process.env.PASSW || "";

    await inicarsesion.login(usuario, password);
  });

  test("Inicio de sesión usuario invalido", async ({ page }) => {
    const inicarsesioninv = new Inicio_Sesion(page);
    const usuarioinv = process.env.USRINCORRECTO || "";
    const passwordinv = process.env.PASSINCORRECTO || "";

    await inicarsesioninv.login_invalido(usuarioinv, passwordinv);
  });
});



