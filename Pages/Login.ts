import { Page } from '@playwright/test';
import { test, expect } from '@playwright/test';
import dotenv from 'dotenv'
dotenv.config({ path: '.env' });
import { TomarCaptura } from '../utils/Screenshot';
import { Locators } from "./localizadores";

export class Inicio_Sesion {
  readonly page: Page;
  readonly locators: Locators;

  constructor(page: Page) {
    this.page = page;
    this.locators = new Locators(page);
  }

  private async completarFormularioLogin(usuario: string, password: string) {
    await this.locators.L_Login_usuario.click();
    await this.locators.L_Login_usuario.fill(usuario);
    await this.locators.L_Login_contrasenia.click();
    await this.locators.L_Login_contrasenia.fill(password);
    await TomarCaptura(this.page, 'Usuario y contraseña');
  }

  async login(usuario: string, password: string) {
    const url = process.env.URLSIRF;
    if (!url || !usuario || !password) {
      throw new Error('URL, Usuario o Password son requeridos');
    }

    await this.page.goto(url);
    await expect(this.locators.L_Login_Btn_iniciosesesion).toBeVisible();
    await TomarCaptura(this.page, 'Boton inicio sesion');
    await this.locators.L_Login_Btn_iniciosesesion.click();
    await this.completarFormularioLogin(usuario, password);
    await expect(this.locators.L_Login_btn_ingresar).toBeVisible();
    await this.locators.L_Login_btn_ingresar.click();
    await this.page.waitForTimeout(10000)
    //await expect(this.page.getByRole('heading', { name: 'Demandas judiciales' })).toBeVisible();
    await TomarCaptura(this.page, 'Pagina principal');
  }

  async login_invalido(usuarioinv: string, passwordinv: string) {
    const url = process.env.URLSIRF;
    if (!url || !usuarioinv || !passwordinv) {
      throw new Error('URL, Usuario o Password son requeridos');
    }

    await this.page.goto(url);
    await expect(this.locators.L_Login_Btn_iniciosesesion).toBeVisible();
    await TomarCaptura(this.page, 'Boton inicio sesion');
    await this.locators.L_Login_Btn_iniciosesesion.click();
 
    await this.completarFormularioLogin(usuarioinv, passwordinv);
    await expect(this.locators.L_Login_btn_ingresar).toBeVisible();
    await this.locators.L_Login_btn_ingresar.click();

    await expect(this.page.getByText('Error: User name or password')).toBeVisible();
    await TomarCaptura(this.page, 'Error en login');
  }
}
