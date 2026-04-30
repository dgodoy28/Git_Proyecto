import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from '../utils/Screenshot';

export class seleccionarperfil{
    private page:Page;
    private Btnseleccionarperfil:Locator;
    private SeleccionarPerfil_procurador:Locator;
    private SeleccionarPerfil_jefe:Locator;
    private SeleccionarPerfil_directorUCF:Locator;
    private SeleccionarPerfil_gerenteadministrativo:Locator;
    private SeleccionarPerfil_C_Institucional:Locator;
    private SeleccionarPerfil_C_Todo:Locator;
    private Btnnuevademanda:Locator;
    private Btndemandas:Locator
   
    constructor(page: Page){
        this.page = page;
        this.Btnseleccionarperfil = page.getByRole('button', { name: 'Analista' });
        this.SeleccionarPerfil_procurador = page.getByText('person_outline  Procurador Institucional', { exact: true });
        this.SeleccionarPerfil_jefe = page.getByText('person_outline  Jefe Procurador Institucional', { exact: true });
        this.SeleccionarPerfil_directorUCF = page.getByText('person_outline  Director UCF', { exact: true });
        this.SeleccionarPerfil_gerenteadministrativo = page.getByText('person_outline  Gerente Administrativo', { exact: true });
        this.SeleccionarPerfil_C_Institucional = page.getByText('person_outline  Consulta Institucional', { exact: true });
        this.SeleccionarPerfil_C_Todo = page.getByText('person_outline  Consulta Todo', { exact: true });
        this.Btnnuevademanda = page.getByRole('button', { name: 'Nueva demanda' })
        this.Btndemandas = page.getByRole('link', { name: 'Demandas' })
    }

    async Seleccionar_perfil_jefe_procurador(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_jefe.click();
        await this.page.getByText('policy Demandasexpand_more').click();
        //await this.Btndemandas.click();
        //await expect(this.Btnnuevademanda).toBeVisible();
        await TomarCaptura(this.page, 'Perfil')
    }

    async Seleccionar_perfil_procurador(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_procurador.click();
        await expect(this.Btnnuevademanda).toBeVisible();
        await TomarCaptura(this.page, 'Perfil')
    }

    async Seleccionar_perfil_Director_UCF(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_directorUCF.click();
        await TomarCaptura(this.page, 'Perfil')
    }

    async Seleccionar_perfil_GerenteAdministrativo(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_gerenteadministrativo.click();
        await TomarCaptura(this.page, 'Perfil')
    }

    async Seleccionar_perfil_ConsultaInstitucional(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_C_Institucional.click();
        await TomarCaptura(this.page, 'Perfil')
    }

    async Seleccionar_perfil_ConsultaTodo(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_C_Todo.click();
        await TomarCaptura(this.page, 'Perfil')
    }
}

