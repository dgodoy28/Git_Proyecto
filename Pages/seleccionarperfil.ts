import { expect, Locator, Page } from "@playwright/test";
import { TomarCaptura } from '../utils/captura';

export class Seleccionarperfil{
    private page:Page;
    private Btnseleccionarperfil:Locator;
    private SeleccionarPerfil_gestiondelriesgo:Locator;
    private SeleccionarPerfil_salud:Locator;
    private SeleccionarPerfil_educacion:Locator;
    private SeleccionarPerfil_puentes:Locator;
    private SeleccionarPerfil_carretereas:Locator;
    private SeleccionarPerfil_caserios:Locator;
    private SeleccionarPerfil_gastosdeemergencia:Locator;

    constructor(page: Page){
        this.page = page;
        this.Btnseleccionarperfil = page.getByRole('button', { name:'Registrador Gastos De' });
        this.SeleccionarPerfil_gestiondelriesgo=page.getByText('person_outline Registrador Gestion De Riesgo');
        this.SeleccionarPerfil_salud=page.getByText('person_outline Registrador Salud'); 
        this.SeleccionarPerfil_educacion=page.getByText('person_outline Registrador Educacion'); 
        this.SeleccionarPerfil_puentes=page.getByText('person_outline Registrador Puentes'); 
        this.SeleccionarPerfil_carretereas=page.getByText('person_outline Registrador Carreteras'); 
        this.SeleccionarPerfil_caserios=page.getByText('Registrador Caserios Y Viviendas');  
        this.SeleccionarPerfil_gastosdeemergencia=page.getByText('Registrador Gastos De Emergencia');
        //this.Btndemandas = page.getByRole('link', { name: 'Demandas' })
    }

    async Seleccionar_perfil_gr(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_gestiondelriesgo.click();
        //await this.page.getByText('policy Demandasexpand_more').click();
        await this.page.waitForTimeout(5000);
        await TomarCaptura(this.page, 'Perfil')
    }

    async Seleccionar_perfil_sesal(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_salud.click();
        //await this.page.getByText('policy Demandasexpand_more').click();
        await this.page.waitForTimeout(5000);
        await TomarCaptura(this.page, 'Perfil')
    }

    async Seleccionar_perfil_puentes(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_puentes.click();
        //await this.page.getByText('policy Demandasexpand_more').click();
        await this.page.waitForTimeout(5000);
        await TomarCaptura(this.page, 'Perfil')
    }    

    async Seleccionar_perfil_carreteras(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_carretereas.click();
        //await this.page.getByText('policy Demandasexpand_more').click();
        await this.page.waitForTimeout(5000);
        await TomarCaptura(this.page, 'Perfil')
    }  
    
    async Seleccionar_perfil_educacion(){
        await this.Btnseleccionarperfil.click();
        await this.SeleccionarPerfil_educacion.click();
        //await this.page.getByText('policy Demandasexpand_more').click();
        await this.page.waitForTimeout(5000);
        await TomarCaptura(this.page, 'Perfil')
    }       

}

