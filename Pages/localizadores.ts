import { expect, Locator, Page } from "@playwright/test";

//DEFINICION DE LOCALIZADORES EN EL DOM PARA EJECUTAR PRUEBAS 
export class Locators{
    readonly page:Page;

    //LOCALIZADORES DEMANDAS JUDICIALES
    readonly L_Login_Btn_iniciosesesion:Locator
    readonly L_Login_usuario:Locator
    readonly L_Login_contrasenia:Locator
    readonly L_Login_btn_ingresar:Locator

    readonly L_pagp_Buscarexpediente:Locator
    readonly L_pagp_Editarexpediente:Locator
    readonly L_pagp_Btn_RevisarDemanda:Locator
    readonly L_pagp_Btn_Siguiente:Locator
    readonly L_pagp_Btn_Aprobar:Locator
    readonly L_pagp_MotivoRechazo:Locator
    readonly L_pagmodificar:Locator
    readonly L_pagp_btn_continuar:Locator

    readonly L_Paso1_Btnnuevademanda:Locator;
    readonly L_Paso1_Departamento:Locator
    readonly L_Paso1_Municipio:Locator
    readonly L_Paso1_Jurisdiccion:Locator
    readonly L_Paso1_Expediente:Locator
    readonly L_Paso1_Fechapresentacion:Locator
    readonly L_Paso1_Instituciondemandada:Locator
    readonly L_Paso1_Nivelinstitucion:Locator
    readonly L_Paso1_Instanciaactual:Locator
    readonly L_Paso1_Estadoproceso:Locator
    readonly L_Paso1_Pretension:Locator
    readonly L_Paso1_BtnGuardar:Locator

    readonly L_Paso2_Tipocuantia:Locator
    readonly L_Paso2_Monedacuantia:Locator
    readonly L_Paso2_Valorcuantia:Locator
    readonly L_Paso2_Componentecuantia:Locator
    readonly L_Paso2_SentidopronunciamientoDP:Locator
    readonly L_Paso2_FechaPronunciamientoDP:Locator
    readonly L_Paso2_Tipoderecurso:Locator
    readonly L_Paso2_SentidopronunciamientoOR:Locator
    readonly L_Paso2_FechaPronunciamientoOR:Locator
    readonly L_Paso2_Tiempoestimadomeses:Locator
    readonly L_Paso2_Juzgadodeletras:Locator
    readonly L_Paso2_FechaPronunciamientoP:Locator
    readonly L_Paso2_CorteApelacion:Locator
    readonly L_Paso2_FechaPronunciamientoS:Locator
    readonly L_Paso2_RecursoCasacion:Locator
    readonly L_Paso2_FechaPronunciamientoRC:Locator

    readonly L_Paso3_Nrocolegiacionauxiliar:Locator
    readonly L_Paso3_Nombrecolegiacionauxiliar:Locator
    readonly L_Paso3_Nrocolegiacionjudicial:Locator
    readonly L_Paso3_Nombrecolegiacionjudicial:Locator
    readonly L_Paso3_Observaciones:Locator
    readonly L_Paso3_Recomendaciones:Locator

    readonly L_Paso4_Tipodepersona:Locator
    readonly L_Paso4_Nombredemandante:Locator
    readonly L_Paso4_Apellidodemandante:Locator
    readonly L_Paso4_Tipodeidentificacion:Locator
    readonly L_Paso4_Identificacion:Locator
    readonly L_Paso4_Ultimosalario:Locator
    readonly L_Paso4_Pretensionsalarial:Locator
    readonly L_Paso4_Fechaingreso:Locator
    readonly L_Paso4_Solicitaraprobacion:Locator
    readonly L_Paso4_Solicitarrevision:Locator
    readonly L_Paso4_Btnguardardd:Locator
    readonly L_Paso4_Demandaguardada:Locator
    readonly L_Paso4_Demandaaprobada:Locator
    readonly L_Paso4_Demandarechazada:Locator
 
      //LOCALIZADORES DESASTRES NATURALES

    readonly L_Login_btn_RegistrarDesastresActivos:Locator
    readonly L_Login_btn_crear_registro:Locator
    readonly L_btn_agregar_registro:Locator
    readonly L_btn_enviar_registro:Locator
    readonly L_btn_confirma_envio:Locator
    readonly L_departamento:Locator
    readonly L_municipio:Locator
    readonly L_aldea:Locator
    readonly L_latitud:Locator
    readonly L_Longitud:Locator
    readonly GR_tipofenomeno:Locator
    readonly GR_detalleevento:Locator
    readonly GR_tarjetadedatos:Locator
    readonly GR_fallecidos:Locator
    readonly GR_heridos:Locator
    readonly GR_perdidos:Locator
    readonly GR_casasdestruidas:Locator
    readonly GR_casasdaniadas:Locator
    readonly GR_afectadosindirectos:Locator
    readonly GR_afectadosdirectos:Locator
    readonly GR_reubicados:Locator
    readonly GR_evacuados:Locator
    readonly GR_perdidaseco:Locator
    readonly GR_centroeducativo:Locator
    readonly GR_hospitales:Locator
    readonly GR_danioscultivos:Locator
    readonly GR_ganadoperdido:Locator
    readonly GR_danioscarreteras:Locator
    readonly GR_mensajeenviado:Locator
    readonly RS_ID_centro:Locator
    readonly RS_tipocentrosalud:Locator
    readonly RS_nombredelcentro:Locator
    readonly RS_numeropisos:Locator
    readonly RS_caracteristicasconstructivas:Locator
    readonly RS_valorporemetro:Locator
    readonly RS_areatotal:Locator
    readonly RP_nombredelpuente:Locator
    readonly RP_departamento:Locator
    readonly RP_municipio:Locator
    readonly RP_Nombredeltramo:Locator
    readonly RP_IDdelpuente:Locator
    readonly RP_tipodematerial:Locator
    readonly RP_tipodeconstrucción:Locator
    readonly RP_area:Locator
    readonly RP_numerodecarriles:Locator
    readonly RP_numerodeapoyos:Locator
    readonly RP_largo:Locator
    readonly RP_valorpormetroslin:Locator
    readonly RC_nombrecarretera:Locator
    readonly RC_idtramo:Locator
    readonly RC_nombreteramo:Locator
    readonly RC_descripcion:Locator
    readonly RC_pavimentado:Locator
    readonly RC_numerocarriles:Locator
    readonly RC_largo:Locator
    readonly RC_ancho:Locator
    readonly RC_tipodematerial:Locator
    readonly RC_valorpormetros:Locator
    readonly RC_mensajeenviado:Locator
    readonly RE_aldea:Locator
    readonly RE_nombrecentro:Locator
    readonly RE_codigocentro:Locator
    readonly RE_nivelcentro:Locator
    readonly RE_plantel:Locator
    readonly RE_numerocentros:Locator
    readonly RE_numeroaulas:Locator
    readonly RE_numeropisos:Locator
    readonly RE_tipoestructura:Locator
    readonly RE_tipolosa:Locator
    readonly RE_tipocimentacion:Locator
    readonly RE_superficie:Locator
    readonly RE_valorpormetro:Locator  
    readonly RE_tituloeducacion:Locator   
    readonly RF_menu:Locator
    readonly RF_departamento:Locator
    readonly RF_municipio:Locator
    readonly RF_fechaocurrencia:Locator
    readonly RF_nombreevento:Locator
    readonly RF_tipofenomeno:Locator
    readonly RF_sector:Locator
    readonly RF_conceptogasto:Locator
    readonly RF_fuenterecurso:Locator
    readonly RF_ctoprevencion:Locator
    readonly RF_ctoinversion:Locator
    readonly RF_ctosupervision:Locator
    readonly RF_ctototal:Locator
    readonly RF_especificar:Locator
    readonly RF_gastoenviado:Locator
    readonly RF_gastoenviado2:Locator    
    readonly RGE_montolempiras:Locator
    readonly RGE_departamento:Locator      
         
    constructor(page: Page){
        this.page = page;
        //LOCALIZADORES DEMANDAS JUDICIALES
        this.L_Login_Btn_iniciosesesion = page.getByRole('button', { name: 'Iniciar sesión' }) 
        this.L_Login_usuario = page.getByRole('textbox', { name: 'Username' }) 
        this.L_Login_contrasenia = page.getByRole('textbox', { name: 'Password' }) 
        this.L_Login_btn_ingresar = page.getByRole('button', { name: 'Ingresar' }) 
        this.L_Login_btn_crear_registro = page.getByRole('link', { name: 'Crear' }) 

        this.L_pagp_Buscarexpediente = page.getByRole('textbox', { name: 'Buscar' })
        this.L_pagmodificar  = page.getByRole('button', { name: 'Modificar y guardar como borra' })
        this.L_pagp_Editarexpediente = page.getByRole('link', { name: 'Icon pencil' })
        this.L_pagp_Btn_RevisarDemanda = page.locator('a').filter({ hasText: 'fact_check' })
        this.L_pagp_Btn_Siguiente = page.getByRole('button', { name: 'Siguiente' })
        this.L_pagp_Btn_Aprobar = page.getByRole('button', { name: 'Aprobar' })
        this.L_pagp_MotivoRechazo = page.getByRole('textbox', { name: '¿Cuál es el motivo del rechazo? ' })
        this.L_pagp_btn_continuar = page.getByRole('button', { name: 'Continuar' }) 
        
        this.L_Paso1_Btnnuevademanda = page.getByRole('button', { name: 'Nueva demanda' })
        this.L_Paso1_Departamento= page.locator('ng-select').filter({ hasText: 'Seleccione el departamento' }).getByRole('combobox');
        this.L_Paso1_Municipio = page.locator('app-select').filter({ hasText: 'Municipio *Seleccione el' }).getByRole('combobox')
        this.L_Paso1_Jurisdiccion = page.locator('div').filter({ hasText: /^Seleccione la jurisdicción$/ }).nth(1)
        this.L_Paso1_Expediente = page.getByRole('textbox', { name: 'No. de expediente en el juzgado' })
        this.L_Paso1_Fechapresentacion = page.locator('input[name="sefin-custom-date-input-fechaPresentacion"]')
        this.L_Paso1_Nivelinstitucion = page.locator('ng-select').filter({ hasText: 'Seleccione el nivel de' })
        this.L_Paso1_Instituciondemandada = page.locator('app-select').filter({ hasText: 'Institución demandada *' }).locator('span').nth(1)
        this.L_Paso1_Instanciaactual = page.locator('ng-select').filter({ hasText: 'Seleccione la instancia' }).getByRole('combobox')
        this.L_Paso1_Estadoproceso = page.locator('[formcontrolname="idEstadoFk"]')
        this.L_Paso1_Pretension = page.getByRole('textbox', { name: 'Pretensión' })
        this.L_Paso1_BtnGuardar = page.getByRole('button', { name: 'Guardar y Continuar' })

        this.L_Paso2_Tipocuantia = page.getByText('Tipo de cuantía *')
        this.L_Paso2_Monedacuantia = page.locator('app-select').filter({ hasText: 'Moneda de la cuantía *' }).getByRole('combobox')
        this.L_Paso2_Valorcuantia = page.locator('#sefin-custom-input-montoTotalCuantia').getByPlaceholder('Digite el valor')
        this.L_Paso2_Componentecuantia = page.getByRole('textbox', { name: 'Componente indeterminado de la cuantía' })
        this.L_Paso2_SentidopronunciamientoDP = page.locator(`input[id="falloPrimeraInstancia-0_yes}"]`)
        this.L_Paso2_Tipoderecurso = page.locator('app-select').filter({ hasText: 'Tipo de recurso que se' }).getByRole('combobox')
        this.L_Paso2_FechaPronunciamientoDP = page.locator('input[name="sefin-custom-date-input-fechaPronunciamientoDefensaPrevia"]')
        this.L_Paso2_SentidopronunciamientoOR = page.locator(`input[id="sentidoPronunciamientoOtroRecurso_yes}"]`)
        this.L_Paso2_FechaPronunciamientoOR = page.locator('input[name="sefin-custom-date-input-fechaPronunciamientoOtroRecurso"]')
        this.L_Paso2_Juzgadodeletras = page.locator('ng-select').filter({ hasText: 'Seleccione el juzgado' }).getByRole('combobox')
        this.L_Paso2_FechaPronunciamientoP = page.locator('input[name="sefin-custom-date-input-fechaPronunciamientoPrimeraInstancia"]')
        this.L_Paso2_CorteApelacion = page.locator('ng-select').filter({ hasText: 'Seleccione la corte' }).getByRole('combobox')
        this.L_Paso2_FechaPronunciamientoS = page.locator('input[name="sefin-custom-date-input-fechaFalloSegundaInstancia"]')
        this.L_Paso2_RecursoCasacion = page.locator('app-select').filter({ hasText: 'Salas Seleccione el recurso' }).getByRole('combobox')
        this.L_Paso2_FechaPronunciamientoRC = page.locator('input[name="sefin-custom-date-input-fechaFalloRecursoCasacion"]')
        this.L_Paso2_Tiempoestimadomeses = page.getByRole('textbox', { name: '¿Cuál es el tiempo estimado para obtener el fallo en firme (meses)?' })    
        
        this.L_Paso3_Nrocolegiacionauxiliar = page.getByLabel('Número de colegiación del procurador auxiliar');
        this.L_Paso3_Nombrecolegiacionauxiliar = page.getByLabel('Nombre del procurador auxiliar');
        this.L_Paso3_Nrocolegiacionjudicial = page.getByLabel('Número de colegiación del procurador judicial');
        this.L_Paso3_Nombrecolegiacionjudicial = page.getByLabel('Nombre del procurador judicial');
        this.L_Paso3_Observaciones = page.getByLabel('Observaciones');
        this.L_Paso3_Recomendaciones = page.getByLabel('Recomendaciones');  

        this.L_Paso4_Tipodepersona = page.locator('app-select').filter({ hasText: 'Tipo de persona *Seleccione' }).getByRole('combobox')
        this.L_Paso4_Nombredemandante = page.getByLabel('Nombres');
        this.L_Paso4_Apellidodemandante = page.getByLabel('Apellidos');
        this.L_Paso4_Tipodeidentificacion = page.locator('app-select').filter({ hasText: 'Tipo de identificación *' }).getByRole('combobox')
        this.L_Paso4_Identificacion = page.getByRole('textbox', { name: 'Número de identificación ' });
        this.L_Paso4_Ultimosalario = page.locator('#sefin-custom-input-ultimoSalarioMensual').getByPlaceholder('Digite el valor')
        this.L_Paso4_Pretensionsalarial = page.locator('#sefin-custom-input-pretensionSalarioMensual').getByPlaceholder('Digite el valor')
        this.L_Paso4_Fechaingreso = page.locator('input[name="sefin-custom-date-input-fechaIngresoEmpleado-0"]');
        this.L_Paso4_Solicitaraprobacion = page.getByRole('button', { name: 'Solicitar aprobación' })
        this.L_Paso4_Solicitarrevision= page.getByRole('button', { name: 'Solicitar revisión'})
        this.L_Paso4_Btnguardardd = page.getByRole('button', { name: 'Guardar' })
        this.L_Paso4_Demandaguardada = page.getByText('Demanda enviada')
        this.L_Paso4_Demandaaprobada = page.getByText('Demanda aprobada')
        this.L_Paso4_Demandarechazada = page.getByText('Demanda rechazada')

        //LOCALIZADORES DESASTRES NATURALES

        this.L_Login_Btn_iniciosesesion = page.getByRole('button', { name: 'Iniciar sesión' }) 
        this.L_Login_usuario = page.getByRole('textbox', { name: 'Username' }) 
        this.L_Login_contrasenia = page.getByRole('textbox', { name: 'Password' }) 
        this.L_Login_btn_ingresar = page.getByRole('button', { name: 'Ingresar' }) 
        this.L_Login_btn_RegistrarDesastresActivos = page.getByRole('link', { name: 'Crear' }) 
        this.L_btn_agregar_registro = page.getByRole('button', { name: 'Agregar' })
        this.L_btn_enviar_registro = page.getByRole('button', { name: 'Enviar a aprobación' })
        this.L_btn_confirma_envio = page.getByRole('button', { name: 'Enviar' }) 
        this.L_departamento = page.locator('ng-select').filter({ hasText: 'Seleccione el departamento' }).getByRole('combobox');
        this.L_municipio = page.locator('ng-select').filter({ hasText: 'Seleccione el municipio' }).getByRole('combobox')
        this.L_latitud = page.getByRole('spinbutton',{name: 'Latitud'})
        this.L_Longitud = page.getByRole('spinbutton',{name: 'Longitud'})
        this.L_aldea = page.locator('ng-select').filter({ hasText: 'Seleccione aldea' }).getByRole('combobox') 
        
        // Localizadores Registro daños gestion del riesgo
        this.GR_tipofenomeno = page.locator('ng-select').filter({ hasText: 'Seleccione el evento' }).getByRole('combobox'); 
        this.GR_detalleevento = page.getByRole('textbox',{name: 'Nombre del evento'})
        this.GR_tarjetadedatos = page.getByRole('spinbutton',{name: 'Tarjeta de datos'})
        this.GR_fallecidos = page.getByRole('spinbutton',{name: 'Fallecidos'})
        this.GR_heridos = page.getByRole('spinbutton',{name: 'Heridos'})
        this.GR_perdidos = page.getByRole('spinbutton',{name: 'Perdidos'})
        this.GR_casasdestruidas = page.getByRole('spinbutton',{name: 'Casas destruidas'})
        this.GR_casasdaniadas = page.getByRole('spinbutton',{name: 'Casas dañadas'})
        this.GR_afectadosindirectos = page.getByRole('spinbutton',{name: 'Afectados indirectamente'})
        this.GR_afectadosdirectos = page.getByRole('spinbutton',{name: 'Directamente afectados'})
        this.GR_reubicados = page.getByRole('spinbutton',{name: 'Reubicados'})
        this.GR_evacuados = page.getByRole('spinbutton',{name: 'Evacuados'})
        this.GR_perdidaseco = page.getByRole('textbox',{name: 'ingrese pérdidas'})
        this.GR_centroeducativo = page.getByRole('spinbutton',{name: 'Centros educativos'})
        this.GR_hospitales = page.getByRole('spinbutton',{name: 'Hospitales'})
        this.GR_danioscultivos = page.getByRole('textbox',{name: ' Daños en cultivos (ha) '})
        this.GR_ganadoperdido = page.getByRole('spinbutton',{name: 'Ganado perdido'})
        this.GR_danioscarreteras = page.getByRole('textbox',{name: 'Daños en carreteras (m²)'})
        this.GR_mensajeenviado = page.getByText('Formulario enviado') 
        // Localizadores Registro activos Salud
        this.RS_ID_centro = page.getByRole('textbox',{name: 'ID centro'})
        this.RS_tipocentrosalud = page.locator('ng-select').filter({ hasText: 'Seleccione tipo de centro' }).getByRole('combobox');
        this.RS_nombredelcentro = page.getByRole('textbox',{name: 'Nombre del centro'})
        this.RS_numeropisos  = page.getByRole('textbox',{name: 'Número de pisos'})
        this.RS_caracteristicasconstructivas  = page.locator('ng-select').filter({ hasText: 'Seleccione las características' }).getByRole('combobox');
        this.RS_valorporemetro  = page.getByRole('textbox',{name: 'Ingrese valor por metro cuadrado'})
        this.RS_areatotal  = page.getByRole('textbox',{name: 'Área total (m²)'})
        // Localizadores Registro activos Puentes
        this.RP_nombredelpuente = page.getByRole('textbox',{name: 'Nombre del puente'})
        this.RP_Nombredeltramo = page.getByRole('textbox',{name: 'Nombre del tramo'})
        this.RP_IDdelpuente = page.getByRole('textbox',{name: 'ID del puente'})
        this.RP_tipodematerial = page.locator('ng-select').filter({ hasText: 'Seleccione el material' }).getByRole('combobox');
        this.RP_tipodeconstrucción = page.locator('ng-select').filter({ hasText: 'Seleccione el tipo de construcción' }).getByRole('combobox');
        this.RP_area = page.getByRole('spinbutton',{name: 'Área'})
        this.RP_numerodecarriles = page.getByRole('spinbutton',{name: 'Número de carriles'})
        this.RP_numerodeapoyos = page.getByRole('spinbutton',{name: 'Número de apoyos'})
        this.RP_largo = page.getByRole('spinbutton',{name: 'Largo'})
        this.RP_departamento = page.locator('app-select').filter({ hasText: 'Departamento *Seleccione' }).getByRole('combobox')
        this.RP_municipio = page.locator('app-select').filter({ hasText: 'Municipio *Seleccione' }).getByRole('combobox')
        this.RP_valorpormetroslin = page.getByRole('textbox',{name: 'Ingrese valor por mts lineales'})
        // Localizadores Registro activos Carreteras
        this.RC_nombrecarretera = page.getByRole('textbox',{name: 'Nombre de la carretera'})
        this.RC_idtramo = page.getByRole('spinbutton',{name: 'ID del tramo'})
        this.RC_nombreteramo = page.getByRole('textbox',{name: 'Nombre del tramo'})
        this.RC_descripcion = page.getByRole('textbox',{name: 'Descripción'})
        this.RC_pavimentado = page.getByRole('radio',{name: 'Sí'})
        this.RC_numerocarriles = page.getByRole('spinbutton',{name: 'Número de carriles'})
        this.RC_largo = page.getByRole('spinbutton',{name: 'Largo'})
        this.RC_ancho = page.getByRole('spinbutton',{name: 'Ancho'})
        this.RC_tipodematerial = page.locator('ng-select').filter({ hasText: 'Seleccione material' }).getByRole('combobox');
        this.RC_valorpormetros = page.getByRole('textbox',{name: 'Ingrese valor por mts lineales'})
        this.RC_mensajeenviado = page.getByText('Registros enviados')
        // Localizadores Registro activos Educación
        this.RE_tituloeducacion = page.getByRole('heading',{name: 'Educación'}).first()
        this.RE_aldea = page.locator('ng-select').filter({ hasText: 'Seleccione la aldea' }).getByRole('combobox');
        this.RE_nombrecentro = page.getByRole('textbox',{name: 'Nombre centro'})
        this.RE_codigocentro = page.getByRole('textbox',{name: ' Código identifica al centro '})
        this.RE_nivelcentro = page.locator('ng-select').filter({ hasText: 'Seleccione el nivel' }).getByRole('combobox');
        this.RE_plantel= page.getByRole('spinbutton',{name: 'Plantel'})
        this.RE_numerocentros = page.getByRole('spinbutton',{name: 'Número centros'})
        this.RE_numeroaulas = page.getByRole('spinbutton',{name: 'Número de aulas'})
        this.RE_numeropisos = page.getByRole('spinbutton',{name: 'Número de pisos'})
        this.RE_tipoestructura = page.locator('app-select').filter({ hasText: 'Tipo estructura (muros) *' }).getByRole('combobox')
        this.RE_tipolosa = page.locator('app-select').filter({ hasText: 'Tipo de losa *' }).getByRole('combobox')
        this.RE_tipocimentacion = page.locator('app-select').filter({ hasText: 'Tipo de cimentación *' }).getByRole('combobox')
        this.RE_superficie = page.getByRole('textbox',{name: ' Superficie construida total en mt'})
        this.RE_valorpormetro = page.getByRole('textbox',{name: 'Digite el valor'})
        // Localizadores Registro activos Gastos de emergencia FHIS
        this.RF_menu = page.getByRole('link',{name: 'Desastres naturales'})
        this.RF_departamento  = page.locator('app-select').filter({ hasText: 'Seleccione departamento' }).getByRole('combobox')
        this.RF_municipio  = page.locator('app-select').filter({ hasText: 'Seleccione municipio' }).getByRole('combobox')
        this.RF_fechaocurrencia  = page.locator('input[name="sefin-custom-date-input-fecha-ocurrencia"]')
        this.RF_nombreevento  = page.getByRole('textbox',{name: 'Nombre del evento'})
        this.RF_tipofenomeno  = page.locator('app-select').filter({ hasText: 'Seleccione fenómeno' }).getByRole('combobox')
        this.RF_sector  = page.locator('app-select').filter({ hasText: 'Seleccione el sector' }).getByRole('combobox')
        this.RF_conceptogasto  = page.getByRole('textbox',{name: 'Concepto del gasto'})
        this.RF_fuenterecurso  = page.locator('app-select').filter({ hasText: 'Seleccione fuente' }).getByRole('combobox')
        this.RF_ctoprevencion  = page.getByRole('textbox',{name: 'Ingrese costo de prevención'})
        this.RF_ctoinversion  = page.getByRole('textbox',{name: 'Ingrese costo de inversion'})
        this.RF_ctosupervision  = page.getByRole('textbox',{name: 'Ingrese costo de supervisión'})
        this.RF_ctototal  = page.getByRole('textbox',{name: 'Ingrese costo total'})
        this.RF_especificar = page.getByRole('textbox',{name: 'Especificar'})
        this.RF_gastoenviado = page.getByText('Gasto enviado')
        this.RF_gastoenviado2 = page.getByText('Registros enviados')
        // Localizadores Registro activos Gastos de emergencia diferente e FHIS
        this.RGE_montolempiras  = page.getByRole('textbox',{name: 'Ingrese monto (Lempiras)'})
        this.RGE_departamento  = page.locator('app-select').filter({ hasText: 'Departamento Seleccione' }).getByRole('combobox')        
    }

}