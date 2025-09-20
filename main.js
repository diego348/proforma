console.log("main.js cargado!");

document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM completamente cargado y procesado.");

    // --- REFERENCIAS A ELEMENTOS DEL DOM ---
        // *** DEFINIR OPCIONES Y FUNCIONES AUXILIARES PRIMERO ***

    function configurarSeccionCondicional(checkboxId, detailsDivId, inputIds) {
        // ... tu función, puede llamar a popularSelect y actualizarOpcionesColor indirectamente ...
        // ... a través de su propia función interna actualizarEstadoSeccion
    }
    // Cliente
    
    const razonSocialInput = document.getElementById('razon-social');
    const sugerenciasContainer = document.getElementById('razon-social-sugerencias');
    const nombreClienteInput = document.getElementById('nombre-cliente');
    const celularClienteInput = document.getElementById('celular-cliente');
    const rucClienteInput = document.getElementById('ruc-cliente');
    const PROFORMA_STORAGE_KEY = 'proximoNumeroProformaInkacarton'; // Almacena el *próximo* número a usar en la siguiente sesión
    const STARTING_PROFORMA_NUMBER = 3410;
    let numeroProformaParaEstaSesion; // Este número se usará para todas las proformas en la sesión actual de la página
    
    
    
    const lugarEntregaInput = document.getElementById('lugar-entrega');  // Input en index.html
    const fechaEmisionInput = document.getElementById('fecha-emision');   // Input en index.html
    const expiraEnInput = document.getElementById('expira-en');

    // Ítem Principal
    const cantidadGeneralItemInput = document.getElementById('item-cantidad');
    const itemModeloSelect = document.getElementById('item-modelo');
    const itemMaterialSelect = document.getElementById('item-material');
    const itemAnchoInput = document.getElementById('item-ancho');
    const itemLargoInput = document.getElementById('item-largo');
    const itemAltoInput = document.getElementById('item-alto');

    // Secciones Condicionales (Impresión)
    const toggleImpresionCheckbox = document.getElementById('toggle-impresion');
    const impresionDetailsDiv = document.getElementById('impresion-details');
    const impresionLadosSelect = document.getElementById('impresion-lados');
    const impresionCantidadInput = document.getElementById('impresion-cantidad');
    const impresionColorSelect = document.getElementById('impresion-color');
    

    // Secciones Condicionales (Separadores)
    const toggleSeparadoresCheckbox = document.getElementById('toggle-separadores');
    const separadoresDetailsDiv = document.getElementById('separadores-details');
    const separadoresUnidadesSelect = document.getElementById('separadores-unidades');
    const separadoresAlturaSelect = document.getElementById('separadores-altura');

    // Opciones Finales
    const tiempoEntregaInput = document.getElementById('tiempo-entrega');
    const lugarEntregaSelect = document.getElementById('lugar-entrega');
    

    // Botón Agregar Ítem y Tabla
    const addItemButton = document.getElementById('add-item-button');
    const proformaItemsBody = document.getElementById('proforma-items-body');
    const guardarClienteButton = document.getElementById('guardar-cliente-btn');
    const downloadProformaPdfButton = document.getElementById('download-proforma-pdf-button');
    

    // Costos Adicionales Checkboxes e Inputs
    const addBastidorCheckbox = document.getElementById('add-bastidor');
    const bastidorCantidadInput = document.getElementById('bastidor-cantidad');
    const bastidorPrecioInput = document.getElementById('bastidor-precio');

    const addClicheCheckbox = document.getElementById('add-cliche');
    const clicheCantidadInput = document.getElementById('cliche-cantidad');
    const clichePrecioInput = document.getElementById('cliche-precio');

    const addTroquelCheckbox = document.getElementById('add-troquel');
    const troquelCantidadInput = document.getElementById('troquel-cantidad');
    const troquelPrecioInput = document.getElementById('troquel-precio');

    const itemPrecioUnitarioInput = document.getElementById('item-precio-unitario'); // <<<--- ASEGÚRATE DE QUE ESTA LÍNEA ESTÉ AQUÍ Y SEA CORRECTA

    const addTrasladoCheckbox = document.getElementById('add-traslado');
    const trasladoPrecioInput = document.getElementById('traslado-precio');
    const itemDetalleAdicionalInput = document.getElementById('item-detalle-adicional');
     const proformaNumeroScreen = document.getElementById('proforma-number-screen');
     
     
    
    // ... (todas tus otras constantes de elementos DOM) ...
   
    const downloadAllFormatsButton = document.getElementById('download-all-formats-button');
    // ... (más constantes) ...


    // --- OPCIONES PARA EL SELECT DE UNIDADES DE SEPARADORES ---
    const opcionesUnidadesSeparadores = [
        { value: "", text: "Seleccione unidades..." }, // Opción por defecto
        { value: "4unds(2x2)", text: "4unds(2x2)" },
        { value: "6unds(2x3)", text: "6unds(2x3)" },
        { value: "12unds(3x4)", text: "12unds(3x4)" },
        { value: "12unds(2x6)", text: "12unds(2x6)" },
        { value: "15unds(3x5)", text: "15unds(3x5)" },
        { value: "20unds(4x5)", text: "20unds(4x5)" },
        { value: "24unds(4x6)", text: "24unds(4x6)" },
        { value: "24unds(3x8)", text: "24unds(3x8)" },
        { value: "30unds(5x6)", text: "30unds(5x6)" }
    ];

    let tipoDeMedidaGlobal = null;
    let primerItemAgregado = false;
    const headerMedidasTh = document.getElementById('header-medidas'); // Nueva referencia
    // Referencias a los radio buttons (ya las deberías tener)
    const medidasInternasRadio = document.getElementById('medidas-internas');
    const medidasExternasRadio = document.getElementById('medidas-externas');
     // *** Variables para opciones de color (PUNTO 10) ***
// *** Lógica para opciones de color dinámicas (PUNTO 9 y 10) ***

    const opcionesUnColor = [
        { value: "", text: "Seleccione color..." },
        { value: "negro", text: "NEGRO" },
        { value: "azul_basico", text: "AZUL BASICO" },
        { value: "rojo_basico", text: "ROJO BASICO" },
        { value: "verde_basico", text: "VERDE BASICO" },
        { value: "corporativo", text: "CORPORATIVO" }
    ];
    const opcionesMultiColorPorDefecto = [
        { value: "", text: "Seleccione..." }, // Opción por defecto
        { value: "cmyk", text: "CMYK" },
        { value: "pantone", text: "PANTONE" }
    ];

   function popularSelect(selectElement, opciones) {
        if (!selectElement) {
            console.warn("popularSelect: El elemento select no fue encontrado.");
            return;
        }
        selectElement.innerHTML = ''; // Limpiar opciones existentes
        opciones.forEach(opcionData => {
            const optionElement = document.createElement('option');
            if (typeof opcionData === 'object' && opcionData !== null && 'value' in opcionData && 'text' in opcionData) {
                optionElement.value = opcionData.value;
                optionElement.textContent = opcionData.text;
            } else { // Asumir que es un string simple si no es un objeto con value/text
                optionElement.value = opcionData.toString();
                optionElement.textContent = opcionData.toString();
            }
            selectElement.appendChild(optionElement);
        });
    }

    // --- POBLAR EL SELECT DE UNIDADES DE SEPARADORES ---
    if (separadoresUnidadesSelect) {
        popularSelect(separadoresUnidadesSelect, opcionesUnidadesSeparadores);
    } else {
        console.warn("El elemento select 'separadores-unidades' no fue encontrado en el DOM.");
    }

    async function buscarYCompletarDatosCliente(razonSocialSeleccionada) {
        if (!razonSocialSeleccionada || razonSocialSeleccionada.length < 3) { // O la validación que prefieras
            // Limpiar campos si la razón social es muy corta o se borra
            if(nombreClienteInput) nombreClienteInput.value = '';
            if(celularClienteInput) celularClienteInput.value = '';
            if(rucClienteInput) rucClienteInput.value = '';
            return;
        }
        console.log("Buscando datos completos para cliente:", razonSocialSeleccionada);
        // Esta URL debe apuntar a tu endpoint que busca un cliente por razón social exacta o casi exacta
        const fetchURL = `http://localhost:8080/api/v1/clientes/buscarPorRazonSocial?razonSocial=${encodeURIComponent(razonSocialSeleccionada)}`;
        try {
            const response = await fetch(fetchURL);
            if (response.ok) {
                const cliente = await response.json();
                console.log("Datos del cliente recibidos:", cliente);
                if(nombreClienteInput) nombreClienteInput.value = cliente.nombreContacto || '';
                if(celularClienteInput) celularClienteInput.value = cliente.celular || '';
                if(rucClienteInput) rucClienteInput.value = cliente.ruc || '';
            } else {
                console.log('Cliente no encontrado para datos completos (o error del servidor). Limpiando campos relacionados.');
                if(nombreClienteInput) nombreClienteInput.value = '';
                if(celularClienteInput) celularClienteInput.value = '';
                if(rucClienteInput) rucClienteInput.value = '';
            }
        } catch (error) {
            console.error('Error de red al buscar datos completos del cliente:', error);
            // Considera limpiar los campos aquí también si la red falla
        }
    }
     if (razonSocialInput && sugerenciasContainer) {
        let debounceTimerSugerencias;

        razonSocialInput.addEventListener('input', function() {
            const textoIngresado = this.value.trim();
            sugerenciasContainer.innerHTML = ''; // Limpiar sugerencias previas
            sugerenciasContainer.style.display = 'none'; // Ocultar por defecto

            if (textoIngresado.length === 0) { // Si no hay texto, no hacer nada
                return;
            }

            clearTimeout(debounceTimerSugerencias);
            debounceTimerSugerencias = setTimeout(async () => {
                console.log(`Buscando sugerencias para: "${textoIngresado}"`);
                try {
                    // *** IMPORTANTE: Necesitas un NUEVO endpoint en tu backend para esto ***
                    // Ejemplo: /api/v1/clientes/sugerencias?prefijo=textoIngresado
                    // Este endpoint debe devolver un JSON array de strings (razones sociales) o de objetos cliente.
                    const response = await fetch(`http://localhost:8080/api/v1/clientes/sugerenciasPorPrefijo?prefijo=${encodeURIComponent(textoIngresado)}`);
                    
                    if (!response.ok) {
                        console.error("Error al obtener sugerencias:", response.statusText);
                        return;
                    }
                    const sugerencias = await response.json(); // Asumimos que devuelve un array

                    if (sugerencias && sugerencias.length > 0) {
                        sugerencias.forEach(sugerencia => {
                            const divSugerencia = document.createElement('div');
                            // Si 'sugerencia' es un objeto {id: 1, razonSocial: "Nombre", ruc: "123"}, usa sugerencia.razonSocial
                            // Si es solo un string, usa 'sugerencia' directamente.
                            const textoMostrar = (typeof sugerencia === 'object' && sugerencia.razonSocial) ? sugerencia.razonSocial : sugerencia;
                            
                            divSugerencia.textContent = textoMostrar;
                            divSugerencia.addEventListener('click', function() {
                                razonSocialInput.value = textoMostrar; // Poner el valor seleccionado en el input
                                sugerenciasContainer.innerHTML = '';    // Limpiar y ocultar sugerencias
                                sugerenciasContainer.style.display = 'none';
                                
                                // Ahora, buscar y completar los demás datos del cliente
                                buscarYCompletarDatosCliente(textoMostrar);
                            });
                            sugerenciasContainer.appendChild(divSugerencia);
                        });
                        sugerenciasContainer.style.display = 'block'; // Mostrar el contenedor de sugerencias
                    } else {
                        sugerenciasContainer.style.display = 'none'; // No hay sugerencias, ocultar
                    }
                } catch (error) {
                    console.error('Error en la petición de sugerencias:', error);
                    sugerenciasContainer.style.display = 'none';
                }
            }, 300); // Espera 300ms después de que el usuario deja de teclear
        });

        // Ocultar sugerencias si se hace clic fuera del input o del contenedor de sugerencias
        document.addEventListener('click', function(event) {
            if (razonSocialInput && sugerenciasContainer) { // Verificar que existan
                 if (!razonSocialInput.contains(event.target) && !sugerenciasContainer.contains(event.target)) {
                    sugerenciasContainer.innerHTML = '';
                    sugerenciasContainer.style.display = 'none';
                }
            }
        });

        // 3. Modificar o reemplazar tu listener 'blur' existente para Razón Social
        // El listener 'blur' que tenías antes para buscar el cliente exacto.
        // Ahora, gran parte de su funcionalidad está en buscarYCompletarDatosCliente.
        // Podríamos querer que 'blur' también intente buscar si el usuario no seleccionó una sugerencia.
       /* razonSocialInput.addEventListener('blur', function() {
            const valorActual = this.value.trim();
            // Pequeño retraso para permitir que el evento 'click' en una sugerencia se procese primero
            setTimeout(() => {
                // Solo buscar en blur si el contenedor de sugerencias está oculto
                // (lo que significa que no se acaba de hacer clic en una sugerencia
                // o no se encontraron sugerencias)
                if (sugerenciasContainer.style.display === 'none') {
                    console.log("Evento blur en Razón Social, buscando datos para:", valorActual);
                    buscarYCompletarDatosCliente(valorActual);
                }
            }, 150); // Un pequeño retraso
        }); */

    } else {
        if (!razonSocialInput) console.error("Input 'razon-social' no encontrado.");
        if (!sugerenciasContainer) console.error("Contenedor 'razon-social-sugerencias' no encontrado.");
    }




    function actualizarDisplayNumeroProforma(numero) {
        if (proformaNumeroScreen) {
            proformaNumeroScreen.textContent = numero ? numero.toString() : 'N/A';
        }
        // Si tienes un input manual y quieres que refleje este número:
        // const proformaNumeroManualInput = document.getElementById('proforma-numero-manual-input');
        // if (proformaNumeroManualInput) {
        // proformaNumeroManualInput.value = numero ? numero.toString() : '';
        // }
    }
    function inicializarYReservarNumeroProforma() {
        console.log("DEBUG: Entrando a inicializarYReservarNumeroProforma...");
        let proximoNumeroAlmacenadoStr = localStorage.getItem(PROFORMA_STORAGE_KEY);
        console.log("DEBUG: Valor crudo de localStorage para PROFORMA_STORAGE_KEY:", proximoNumeroAlmacenadoStr);
        let proximoNumeroAlmacenadoInt = parseInt(proximoNumeroAlmacenadoStr);
        console.log("DEBUG: Valor parseado de localStorage:", proximoNumeroAlmacenadoInt);

        if (isNaN(proximoNumeroAlmacenadoInt) || proximoNumeroAlmacenadoInt < STARTING_PROFORMA_NUMBER) {
            console.log("DEBUG: Inicializando con STARTING_PROFORMA_NUMBER.");
            numeroProformaParaEstaSesion = STARTING_PROFORMA_NUMBER;
        } else {
            console.log("DEBUG: Usando número de localStorage.");
            numeroProformaParaEstaSesion = proximoNumeroAlmacenadoInt;
        }
        
        console.log("DEBUG: numeroProformaParaEstaSesion ANTES de actualizar display:", numeroProformaParaEstaSesion);

        // Validar antes de operar
        if (typeof numeroProformaParaEstaSesion !== 'number' || isNaN(numeroProformaParaEstaSesion)) {
            console.error("ERROR CRITICO: numeroProformaParaEstaSesion no es un número válido después de la lógica de inicialización. Se usará el valor por defecto.", numeroProformaParaEstaSesion);
            numeroProformaParaEstaSesion = STARTING_PROFORMA_NUMBER; // Fallback MUY importante
        }

        actualizarDisplayNumeroProforma(numeroProformaParaEstaSesion); 
        localStorage.setItem(PROFORMA_STORAGE_KEY, (numeroProformaParaEstaSesion + 1).toString());
        
        console.log(`Número de proforma establecido para ESTA SESIÓN: ${numeroProformaParaEstaSesion}.`);
        console.log(`Próximo número guardado en localStorage para SIGUIENTE SESIÓN: ${numeroProformaParaEstaSesion + 1}`);
     }

            if (typeof inicializarYReservarNumeroProforma === "function") {
    inicializarYReservarNumeroProforma();
    } else {
        console.error("ERROR CRÍTICO: La función inicializarYReservarNumeroProforma no está definida.");
        alert("Error crítico al inicializar la aplicación. Revise la consola.");
    }

    
 

    // --- EVENT LISTENER PARA IMPRIMIR PROFORMA ---
    console.log("Contenido actual de la tabla:", proformaItemsBody?.innerHTML);
console.log("Cantidad de filas:", proformaItemsBody?.querySelectorAll('tr').length);
   async function generarProformaHTML(numeroDeProformaActual) {
        console.log(`generarProformaHTML llamada con número: ${numeroDeProformaActual}`);
        if (typeof numeroDeProformaActual === 'undefined' || numeroDeProformaActual === null) {
            console.error("ERROR CRÍTICO: numeroDeProformaActual es undefined o null en generarProformaHTML.");
            throw new Error("Número de proforma no fue proporcionado a generarProformaHTML.");
        }
        

    const templateResponse = await fetch('proforma_template.html');
    if (!templateResponse.ok) {
        throw new Error(`Error al cargar proforma_template.html: ${templateResponse.statusText}`);
    }
    let templateHTML = await templateResponse.text();
    
        let tipoDeMedidaParaEstaImpresion;
        // Si ya se agregó un ítem y se fijó el tipo global Y LA TABLA NO ESTÁ VACÍA, usar ese.
        // La variable 'primerItemAgregado' se resetea si la tabla se vacía.
        if (primerItemAgregado && proformaItemsBody && proformaItemsBody.rows.length > 0) {
            tipoDeMedidaParaEstaImpresion = tipoDeMedidaGlobal;
            console.log("Usando tipoDeMedidaGlobal para impresión:", tipoDeMedidaGlobal);
        } else {
            // Si no hay un tipo global fijado (o la tabla está vacía, lo que implica que se reseteó),
            // leer el estado actual de los radio buttons (que deberían estar habilitados si la tabla está vacía).
            const radioSeleccionadoActual = document.querySelector('input[name="tipo-medida"]:checked');
            if (radioSeleccionadoActual) {
                tipoDeMedidaParaEstaImpresion = radioSeleccionadoActual.value;
            } else {
                // Fallback si por alguna razón ninguno está seleccionado (aunque uno tiene 'checked' en HTML)
                tipoDeMedidaParaEstaImpresion = 'internas'; 
            }
            console.log("Determinando tipo de medida desde los radios para impresión:", tipoDeMedidaParaEstaImpresion);
        }
 

    // 2. Cargar e incrustar print_styles.css
    try {
        /* const cssResponse = await fetch('print_styles.css');*/
        if (cssResponse.ok) {
            const cssText = await cssResponse.text();
            if (templateHTML.includes('</head>')) {
                templateHTML = templateHTML.replace('</head>', `<style type="text/css">${cssText}</style></head>`);
            }
        } else { console.warn(`Advertencia: No se pudo cargar print_styles.css (status: ${cssResponse.status})`); }
    } catch (cssError) { console.warn('Error cargando print_styles.css:', cssError); }

    const parser = new DOMParser();
    const printDoc = parser.parseFromString(templateHTML, 'text/html');
    

    const empresaNombre = "INKA CARTÓN";
    // --- INICIO: MODIFICACIÓN DEL TÍTULO PARA EL NOMBRE DEL ARCHIVO PDF ---
    const razonSocial = razonSocialInput?.value.trim() || "Cliente"; // Obtener razón social
    const nuevoTituloDocumento = `PROFORMA ${numeroDeProformaActual} .- ${razonSocial}`;

    let titleElement = printDoc.querySelector('title');
    if (!titleElement) {
        titleElement = printDoc.createElement('title');
        if (printDoc.head) {
            printDoc.head.appendChild(titleElement);
        } else { // Fallback si no hay <head> en la plantilla
            const headElement = printDoc.createElement('head');
            printDoc.documentElement.insertBefore(headElement, printDoc.body);
            headElement.appendChild(titleElement);
        }
    }
    titleElement.textContent = nuevoTituloDocumento;
    console.log("Título del documento para impresión/PDF establecido a:", nuevoTituloDocumento);
        const fechaActualParaImpresion = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const clienteRazonSocial = razonSocialInput ? razonSocialInput.value.trim() : 'N/A';
        const clienteContacto = nombreClienteInput ? nombreClienteInput.value.trim() : 'N/A';
        const clienteCelular = celularClienteInput ? celularClienteInput.value.trim() : 'N/A';
        const clienteRUC = rucClienteInput ? rucClienteInput.value.trim() : 'N/A';
        const textoTiempoEntregaPrint = obtenerTextoFormateadoTiempoEntrega(); // Llama a tu función auxiliar

        let valorLugarEntregaObtenido = "";
        if (lugarEntregaSelect && lugarEntregaSelect.tagName === 'SELECT') {
             valorLugarEntregaObtenido = lugarEntregaSelect.value;
        } else if (lugarEntregaInput && lugarEntregaInput.tagName === 'INPUT') { // Asumiendo que tienes lugarEntregaInput si no es select
             valorLugarEntregaObtenido = lugarEntregaInput.value.trim();
        } else if (lugarEntregaSelect) { // Fallback si la referencia existe pero no es lo esperado
            valorLugarEntregaObtenido = lugarEntregaSelect.value ? lugarEntregaSelect.value.trim() : "";
        }
        const numeroValElementPrint = printDoc.getElementById('print-proforma-numero-val');
        if (numeroValElementPrint) {
            numeroValElementPrint.textContent = numeroDeProformaActual.toString();
        }
        const textoLugarEntregaPrint = valorLugarEntregaObtenido || "No especificado";
        const valorFechaEmision = fechaEmisionInput ? fechaEmisionInput.value.trim() : "";
        const textoFechaEmisionPrint = valorFechaEmision || fechaActualParaImpresion;
        const valorExpiraEn = expiraEnInput ? expiraEnInput.value.trim() : "";
        const textoExpiraEnPrint = valorExpiraEn || "30 DÍAS CALENDARIO";
        

        // --- RECOLECTAR Y CALCULAR TOTALES PARA LA IMPRESIÓN ---
    let mostrarLosTotalesEfectivamente = !(eliminarTotalCheckbox && eliminarTotalCheckbox.checked); // Variable correcta
    let subtotalNumCalc = 0;
    let igvNumCalc = 0;
    let totalNumCalc = 0;

    if (proformaItemsBody) {
        proformaItemsBody.querySelectorAll('tr').forEach(fila => {
            subtotalNumCalc += parseFloat(fila.dataset.itemTotal) || 0;
        });
        const igvRate = 0.18;
        igvNumCalc = subtotalNumCalc * igvRate;
        totalNumCalc = subtotalNumCalc + igvNumCalc;
    }
        // ***** FIN: CÁLCULO DE TOTALES *****
    // --- LLENAR DATOS EN LA PLANTILLA (printDoc) ---
        // Empresa
        if(printDoc.getElementById('print-logo')) printDoc.getElementById('print-logo').alt = empresaNombre + " Logo";
        if(printDoc.getElementById('print-empacando-texto')) printDoc.getElementById('print-empacando-texto').textContent = "Empacando con resistencia";
        if(printDoc.getElementById('print-empresa-ruc')) printDoc.getElementById('print-empresa-ruc').textContent = "20601694091"; // Reemplaza con tu RUC
        if(printDoc.getElementById('print-empresa-direccion')) printDoc.getElementById('print-empresa-direccion').textContent = "AV. MEXICO NRO. 1960 URB. BALCONCILLO LIMA - LIMA - LA VICTORIA"; // Tu dirección
        if(printDoc.getElementById('print-empresa-telefono')) printDoc.getElementById('print-empresa-telefono').textContent = "960 707 121"; // Tu teléfono
        if(printDoc.getElementById('print-empresa-email')) printDoc.getElementById('print-empresa-email').textContent = "ventas@inkacarton.pe";
        if(printDoc.getElementById('print-empresa-web')) printDoc.getElementById('print-empresa-web').textContent = "www.inkacarton.pe";
        if(printDoc.getElementById('print-cliente-razonsocial') && razonSocialInput) printDoc.getElementById('print-cliente-razonsocial').textContent = razonSocialInput.value || 'N/A';
        // Usar el número de proforma pasado como argumento a generarProformaHTML
        if(printDoc.getElementById('print-proforma-numero-val')) {
             printDoc.getElementById('print-proforma-numero-val').textContent = numeroDeProformaActual.toString();
        }
        if(printDoc.getElementById('print-proforma-fecha-val')) printDoc.getElementById('print-proforma-fecha-val').textContent = textoFechaEmisionPrint;
        
        // Contacto de la empresa en el header
        if(printDoc.getElementById('print-empresa-horario')) printDoc.getElementById('print-empresa-horario').textContent = "Lunes a viernes de 8:00 a.m. a 4:30 p.m.";
        if(printDoc.getElementById('print-empresa-telefono-contacto')) printDoc.getElementById('print-empresa-telefono-contacto').textContent = "1:00 p.m. a 2:00 p.m.";
        if(printDoc.getElementById('print-empresa-email-contacto')) printDoc.getElementById('print-empresa-email-contacto').textContent = "ventas@inkacarton.pe";
        if(printDoc.getElementById('print-empresa-web-contacto')) printDoc.getElementById('print-empresa-web-contacto').textContent = "www.inkacarton.pe";
        if(printDoc.getElementById('print-empresa-direccion-contacto')) printDoc.getElementById('print-empresa-direccion-contacto').textContent = "Av. Mexico 1960 - La Victoria - Lima";

        // Cliente
        if(printDoc.getElementById('print-cliente-razonsocial')) printDoc.getElementById('print-cliente-razonsocial').textContent = clienteRazonSocial;
        if(printDoc.getElementById('print-cliente-contacto')) printDoc.getElementById('print-cliente-contacto').textContent = clienteContacto;
        if(printDoc.getElementById('print-cliente-celular')) printDoc.getElementById('print-cliente-celular').textContent = clienteCelular;
        if(printDoc.getElementById('print-cliente-ruc')) printDoc.getElementById('print-cliente-ruc').textContent = clienteRUC;

        // Condiciones de la Proforma
        if(printDoc.getElementById('print-condiciones-tiempo')) printDoc.getElementById('print-condiciones-tiempo').textContent = textoTiempoEntregaPrint;
        if(printDoc.getElementById('print-condiciones-lugar')) printDoc.getElementById('print-condiciones-lugar').textContent = textoLugarEntregaPrint;
        if(printDoc.getElementById('print-condiciones-fechaemision')) printDoc.getElementById('print-condiciones-fechaemision').textContent = textoFechaEmisionPrint;
        if(printDoc.getElementById('print-condiciones-expira')) printDoc.getElementById('print-condiciones-expira').textContent = textoExpiraEnPrint;
        if(printDoc.getElementById('print-subtotal')) printDoc.getElementById('print-subtotal').textContent = subtotalNumCalc.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if(printDoc.getElementById('print-igv')) printDoc.getElementById('print-igv').textContent = igvNumCalc.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if(printDoc.getElementById('print-total')) printDoc.getElementById('print-total').textContent = totalNumCalc.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

       //    - Encabezado de Medidas
 
console.log("Valor de tipoDeMedidaGlobal ANTES de aplicar a thMedidasPrint:", tipoDeMedidaGlobal);
const thMedidasPrint = printDoc.getElementById('print-header-medidas-tipo'); // ID de tu plantilla
        if (thMedidasPrint) {
            if (tipoDeMedidaParaEstaImpresion) {
                thMedidasPrint.textContent = `MEDIDAS ${tipoDeMedidaParaEstaImpresion.toUpperCase()} (CM)`;
                if (tipoDeMedidaParaEstaImpresion === 'externas') {
                    thMedidasPrint.classList.add('medida-externa-rojo-print-final');
                    thMedidasPrint.style.color = ''; // Limpiar estilo inline por si acaso
                } else { // Internas
                    thMedidasPrint.classList.remove('medida-externa-rojo-print-final');
                    thMedidasPrint.style.color = '#701510'; // Color para internas
                }
            } else { // Fallback si tipoDeMedidaParaEstaImpresion es null/undefined
                thMedidasPrint.textContent = 'MEDIDAS (CM)';
                thMedidasPrint.classList.remove('medida-externa-rojo-print-final');
                thMedidasPrint.style.color = ''; 
            }
        }

    // 8. POBLAR LA TABLA DE ÍTEMS (printTbody)
    const printTbody = printDoc.getElementById('print-items-tbody');
    if (printTbody && proformaItemsBody) {
        printTbody.innerHTML = '';
        const filasParaProcesar = proformaItemsBody.querySelectorAll('tr');
        console.log(`DEBUG: (Dentro de generarProformaHTML) Filas a procesar para la tabla: ${filasParaProcesar.length}`);

        if (filasParaProcesar.length === 0) {
            const filaVacia = printTbody.insertRow();
            const celdaVacia = filaVacia.insertCell();
            celdaVacia.colSpan = 7; 
            celdaVacia.textContent = "No hay ítems agregados.";
            celdaVacia.style.textAlign = "center";
        } else {
            filasParaProcesar.forEach((filaHtml, loopIndex) => { // Usar filasParaProcesar
                const esItemAdicional = filaHtml.classList.contains('item-adicional-row');
                const celdasOriginales = filaHtml.cells;
                const newPrintRow = printTbody.insertRow();

                console.log(`DEBUG: Llenando newPrintRow para fila original ${loopIndex}`);

                // Columna 0: Cantidad
                newPrintRow.insertCell().textContent = celdasOriginales[0]?.textContent.trim() || ' ';
                newPrintRow.cells[newPrintRow.cells.length - 1].className = 'num'; // Aplicar clase a la última celda creada

                // Columna 1: Descripción
                const descCell = newPrintRow.insertCell();
                descCell.className = 'desc-cell';
                let descripcionHtmlParaPrint = '';
                if (esItemAdicional) {
                    descripcionHtmlParaPrint = `<div>${celdasOriginales[1]?.textContent || ''}</div>`;
                } else {
                    const descBase = celdasOriginales[1]?.textContent || 'CAJAS DE CARTON';
                    const modeloPrint = celdasOriginales[2]?.textContent || '';
                    const materialPrint = celdasOriginales[3]?.textContent || '';
                    descripcionHtmlParaPrint = `<div>${descBase} ${modeloPrint} ${materialPrint}</div>`;

                    const detalleImpresion = celdasOriginales[7]?.dataset.printDetalle || 
                                           (celdasOriginales[7]?.textContent.toLowerCase() !== 'no' && 
                                            celdasOriginales[7]?.textContent.toLowerCase() !== 'sí (detalles incompletos)' ? 
                                            celdasOriginales[7]?.textContent : '');
                    if (detalleImpresion) {
                        descripcionHtmlParaPrint += `<div class="desc-line">${detalleImpresion}</div>`;
                    }
                    
                    let lineaCombinadaHtml = "";
                    const celdaSeparadoresOriginal = celdasOriginales[8];
                    let textoSeparadores = (celdaSeparadoresOriginal && celdaSeparadoresOriginal.dataset.printDetalleSeparadores && 
                                           celdaSeparadoresOriginal.textContent.toLowerCase() !== 'no' &&
                                           celdaSeparadoresOriginal.textContent.toLowerCase() !== 'sí (detalles incompletos)') ? 
                                           celdaSeparadoresOriginal.dataset.printDetalleSeparadores : "";
                    
                    const detalleAdicionalOriginal = celdasOriginales[9]?.textContent || '';
                    let textoDetalleAdicional = (detalleAdicionalOriginal && detalleAdicionalOriginal.trim() !== '' && 
                                                detalleAdicionalOriginal.trim().toLowerCase() !== 'n/a') ? 
                                                detalleAdicionalOriginal : "";

                    if (textoSeparadores || textoDetalleAdicional) {
                        let contenidoInternoHtml = "";
                        if (textoSeparadores) contenidoInternoHtml += `<span class="detalle-separadores-print">${textoSeparadores}</span>`;
                        if (textoSeparadores && textoDetalleAdicional) contenidoInternoHtml += " ";
                        if (textoDetalleAdicional) contenidoInternoHtml += `<span class="detalle-adicional-item-print">${textoDetalleAdicional}</span>`;
                        lineaCombinadaHtml = `<div class="desc-line desc-line-flex">${contenidoInternoHtml}</div>`;
                    }
                    if (lineaCombinadaHtml) descripcionHtmlParaPrint += lineaCombinadaHtml;
                }
                descCell.innerHTML = descripcionHtmlParaPrint;

                // Columnas 2, 3, 4: Ancho, Largo, Alto
                const anchoVal = esItemAdicional ? 'N/A' : (celdasOriginales[4]?.textContent.trim() || 'N/A');
                const largoVal = esItemAdicional ? 'N/A' : (celdasOriginales[5]?.textContent.trim() || 'N/A');
                const altoVal  = esItemAdicional ? 'N/A' : (celdasOriginales[6]?.textContent.trim() || 'N/A');
                
                const celdaAncho = newPrintRow.insertCell(); celdaAncho.textContent = anchoVal; celdaAncho.className = 'num';
                const celdaLargo = newPrintRow.insertCell(); celdaLargo.textContent = largoVal; celdaLargo.className = 'num';
                const celdaAlto  = newPrintRow.insertCell(); celdaAlto.textContent = altoVal;  celdaAlto.className = 'num';

                if (!esItemAdicional && tipoDeMedidaParaEstaImpresion === 'externas') {
                    celdaAncho.classList.add('medida-externa-rojo-print-final');
                    celdaLargo.classList.add('medida-externa-rojo-print-final');
                    celdaAlto.classList.add('medida-externa-rojo-print-final');
                }
                
                // Columna 5: P.U. (Índice 10 de celdasOriginales)
                const puTexto = celdasOriginales[10]?.textContent || '0.000';
                newPrintRow.insertCell().textContent = puTexto; 
                newPrintRow.cells[newPrintRow.cells.length -1].className = 'num';
                
                // Columna 6: Importe (Índice 11 de celdasOriginales)
                const importeTexto = celdasOriginales[11]?.textContent || '0.00';
                newPrintRow.insertCell().textContent = importeTexto; 
                newPrintRow.cells[newPrintRow.cells.length -1].className = 'num';
            });
        }
    } else {
        console.error("CRÍTICO: 'print-items-tbody' o 'proformaItemsBody' no encontrado al poblar ítems.");
    }
    // 9. Calcular y Poblar TOTALES en printDoc
 
    
    const localeParaFormato = 'en-US'; // Para formato 1,000.00 (o 'es-PE' para 1.000,00)
    const opcionesDeFormato = { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 };
    // const opcionesDeFormatoPU = { style: 'decimal', minimumFractionDigits: 3, maximumFractionDigits: 3 }; // Si lo necesitas para P.U. en totales

    const printSubtotalEl = printDoc.getElementById('print-subtotal');
    const printIgvEl = printDoc.getElementById('print-igv');
    const printTotalEl = printDoc.getElementById('print-total');
    const printSubtotalRow = printDoc.getElementById('print-subtotal-row'); // Para mostrar/ocultar filas
    const printIgvRow = printDoc.getElementById('print-igv-row');
    const printTotalGeneralRow = printDoc.getElementById('print-total-general-row');

    if (printSubtotalEl) {
        printSubtotalEl.textContent = subtotalNumCalc.toLocaleString(localeParaFormato, opcionesDeFormato);
    }
    if (printSubtotalRow) printSubtotalRow.style.display = ''; // Subtotal siempre visible

    if (eliminarTotalCheckbox && eliminarTotalCheckbox.checked) {
        if (printIgvEl) printIgvEl.textContent = ''; 
        if (printIgvRow) printIgvRow.style.display = 'none';
        if (printTotalEl) printTotalEl.textContent = '';
        if (printTotalGeneralRow) printTotalGeneralRow.style.display = 'none';
    } else {
        if (printIgvEl) printIgvEl.textContent = igvNumCalc.toLocaleString(localeParaFormato, opcionesDeFormato);
        if (printIgvRow) printIgvRow.style.display = '';
        if (printTotalEl) printTotalEl.textContent = totalNumCalc.toLocaleString(localeParaFormato, opcionesDeFormato);
        if (printTotalGeneralRow) printTotalGeneralRow.style.display = '';
    }

    // 10. Poblar OBSERVACIONES en printDoc

    
    // 11. return printDoc.documentElement.outerHTML;
    console.log("HTML para proforma generado completamente. Verificando printTbody:", printTbody ? printTbody.rows.length + " filas." : "printTbody no definido.");
    return printDoc.documentElement.outerHTML;

}
function obtenerYActualizarNumeroCorrelativo() {
    let numeroActual = parseInt(localStorage.getItem(PROFORMA_NUMBER_KEY)); // Usa tu constante PROFORMA_NUMBER_KEY

    // Si no hay número o es menor que el inicial, empezamos por el inicial.
    if (isNaN(numeroActual) || numeroActual < STARTING_PROFORMA_NUMBER) { // Usa tu constante STARTING_PROFORMA_NUMBER
        numeroActual = STARTING_PROFORMA_NUMBER;
    }

    const numeroParaEstaProforma = numeroActual; // Este es el número a usar ahora

    // Preparamos el SIGUIENTE número para la próxima vez
    localStorage.setItem(PROFORMA_NUMBER_KEY, (numeroActual + 1).toString());

    // Actualizamos la variable global y el display para mostrar el *próximo* número disponible
}
    // --- EVENT LISTENER PARA EL BOTÓN DE DESCARGAR PDF ---
    if (downloadProformaPdfButton) {
        downloadProformaPdfButton.addEventListener('click', async function() {
            console.log("Botón 'DESCARGAR PDF' presionado.");
            const originalButtonText = this.textContent;
            this.disabled = true; this.textContent = "Generando PDF...";

            try {
                // Verifica numeroProformaParaEstaSesion ANTES de usarlo
                if (typeof numeroProformaParaEstaSesion === 'undefined' || numeroProformaParaEstaSesion === null) {
                    alert("Error: Número de proforma para la sesión no está listo. Intente recargar la página.");
                    console.error("numeroProformaParaEstaSesion es undefined o null al intentar descargar PDF.");
                    this.disabled = false; this.textContent = originalButtonText;
                    return;
                }
                const numeroActualParaUsar = numeroProformaParaEstaSesion; // Usa el número de la sesión
                const razonSocial = razonSocialInput?.value.trim().toUpperCase() || "CLIENTE";
                const nombreArchivo = `PROFORMA ${numeroActualParaUsar} .- ${razonSocial.replace(/[^a-z0-9_ .-]/gi, '_')}.pdf`;
                
                // La siguiente línea es donde ocurre el error si numeroActualParaUsar es undefined
                const populatedHTMLString = await generarProformaHTML(numeroActualParaUsar.toString()); 
                
                if (!populatedHTMLString) throw new Error("El contenido HTML no se pudo generar.");

                
                const tempDoc = new DOMParser().parseFromString(populatedHTMLString, 'text/html');
                const proformaElementForPdf = tempDoc.querySelector('.container.page') || tempDoc.body;
                console.log("HTML string generado:", populatedHTMLString.slice(0, 500)); // muestra los primeros 500 caracteres
console.log("¿tempDoc existe?", !!tempDoc);
console.log("¿proformaElementForPdf existe?", !!proformaElementForPdf);
console.log("Contenido a imprimir (HTML):", proformaElementForPdf?.outerHTML);
                if (!proformaElementForPdf || !proformaElementForPdf.innerHTML.trim()) {
                    console.warn("El elemento para PDF está vacío. El PDF podría salir en blanco.");
                }
                
                const pdfOptions = { 
                      margin:       0,
  filename:     nombreArchivo,
  image:        { type: 'jpeg', quality: 0.98 },
  html2canvas:  { scale: 2 },
  jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
                };
                if (typeof html2pdf === 'undefined') throw new Error('Librería html2pdf no cargada.');
                
                await html2pdf().from(tempDoc.querySelector('header')).set(pdfOptions).save();
                console.log(`PDF "${nombreArchivo}" generado.`);

            } catch (error) {
                console.error("Error al generar PDF para descarga:", error); // Aquí se mostraría el error de la línea 391/392
                alert("Error al generar PDF: " + error.message);
            } finally {
                this.disabled = false; this.textContent = originalButtonText;
            }
            
        });

    }
 
    
 async function guardarActualizarClienteEnBackend() {
        // Leer valores directamente de las referencias a los inputs
        const razonSocial = razonSocialInput ? razonSocialInput.value.trim() : "";
        const nombreContacto = nombreClienteInput ? nombreClienteInput.value.trim() : "";
        const celular = celularClienteInput ? celularClienteInput.value.trim() : "";
        const ruc = rucClienteInput ? rucClienteInput.value.trim() : "";

        // Validación básica en frontend antes de enviar
        if (!razonSocial || !nombreContacto || !ruc) {
            alert('Para guardar el cliente, al menos Razón Social, Nombre y RUC son obligatorios.');
            return null; // No enviar si falta algo esencial
        }
        // Podrías añadir más validaciones aquí (ej. longitud de RUC, formato de celular)

        const clienteData = {
            razonSocial: razonSocial,
            nombreContacto: nombreContacto, // Asegúrate que este nombre de campo coincida con tu Entidad Java Cliente
            celular: celular,
            ruc: ruc
            // Si estás manejando actualizaciones, podrías necesitar un ID.
            // Por ahora, este endpoint POST se encargará de crear o actualizar basado en la lógica del backend.
        };

 try {
        console.log("Enviando datos de cliente al backend:", clienteData);
        const response = await fetch('http://localhost:8080/api/v1/clientes', { // Endpoint POST para crear/actualizar
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(clienteData)
        });

        if (response.ok || response.status === 201 || response.status === 200) { // 201 Creado, 200 OK (si actualiza)
            const clienteGuardado = await response.json();
            console.log("Cliente guardado/actualizado en backend con éxito:", clienteGuardado);
            alert(`Cliente "${clienteGuardado.razonSocial}" guardado/actualizado con éxito.`);
            return clienteGuardado;
        } else {
            // --- ESTE ES EL BLOQUE 'else' MODIFICADO ---
            let errorData;
            const contentType = response.headers.get("content-type");

            // Intentar leer el cuerpo del error basado en el Content-Type
            if (contentType && contentType.indexOf("application/json") !== -1) {
                try {
                    errorData = await response.json();
                } catch (jsonError) {
                    console.warn("Error al parsear respuesta de error como JSON, intentando como texto...", jsonError);
                    // Si falla el parseo JSON, intenta leer como texto (puede que el stream ya esté consumido si .json() lo intentó)
                    // Para evitar "body already read", necesitaríamos clonar la respuesta ANTES de cualquier intento de lectura
                    // o manejar esto con más cuidado. Por ahora, si response.json() falla, el siguiente .text() en un catch
                    // del response.json() es una forma.
                    // La forma que tenías antes: .catch(() => response.text()) es un buen intento,
                    // pero si response.json() ya leyó parcialmente, response.text() puede fallar.

                    // Una forma más segura si sospechas que .json() puede fallar y quieres .text() como fallback:
                    const responseCloneForText = response.clone(); // Clonar para leer el cuerpo de nuevo si .json() falla
                    try {
                        errorData = await response.json();
                    } catch (jsonErrorAgain) {
                        console.warn("Parseo JSON falló de nuevo, leyendo como texto desde clon.", jsonErrorAgain);
                        errorData = await responseCloneForText.text();
                    }
                }
            } else {
                errorData = await response.text(); // Si no es JSON, leer como texto
            }
            
            console.error('Error del backend al guardar cliente. Status:', response.status, "Datos del error:", errorData);
            
            let mensajeAlerta = 'Error al guardar datos del cliente.';
            if (typeof errorData === 'object' && errorData !== null && errorData.message) {
                mensajeAlerta += ` Mensaje: ${errorData.message}`;
            } else if (typeof errorData === 'string' && errorData.trim() !== '') {
                mensajeAlerta += ` Detalles: ${errorData}`;
            } else {
                mensajeAlerta += ` Código: ${response.status} (${response.statusText})`;
            }
            alert(mensajeAlerta);
            return null;
            // --- FIN DEL BLOQUE 'else' MODIFICADO ---
        }
    } catch (error) { // Este catch es para errores de red o si el fetch mismo falla (ej. servidor caído)
        console.error('Error de red o fetch al guardar cliente:', error);
        alert('No se pudo conectar con el servidor para guardar los datos del cliente. Verifique su conexión.');
        return null;
    }
    }
    if (guardarClienteButton) {
        guardarClienteButton.addEventListener('click', async function() { // Hacemos el listener async
            console.log("Botón 'Guardar/Actualizar Cliente' presionado.");
            // Validar campos antes de llamar a la función de guardado
            const rs = razonSocialInput ? razonSocialInput.value.trim() : "";
            const nom = nombreClienteInput ? nombreClienteInput.value.trim() : "";
            const r = rucClienteInput ? rucClienteInput.value.trim() : "";

            if (!rs || !nom || !r) {
                 alert('Razón Social, Nombre y RUC son obligatorios para guardar.');
                 return;
            }
            // Aquí podrías añadir las mismas validaciones de longitud/formato que tienes para los inputs
            // antes de intentar guardar, para una mejor UX.

            await guardarActualizarClienteEnBackend(); // Llamar a la función que hace el fetch
        });
    } else {
        console.warn("Botón 'guardar-cliente-btn' no encontrado.");
    }
function actualizarOpcionesColor() {
    console.log("--- INICIO actualizarOpcionesColor ---");
    if (!impresionCantidadInput || !impresionColorSelect) {
        console.log("actualizarOpcionesColor: Faltan elementos select.");
        console.log("--- FIN actualizarOpcionesColor (salida temprana) ---");
        return;
    }

    console.log(`Estado actual: impresionCantidadInput.disabled=<span class="math-inline">\{impresionCantidadInput\.disabled\}, impresionColorSelect\.disabled\=</span>{impresionColorSelect.disabled}`);
    console.log(`Valor de impresionCantidadInput: "${impresionCantidadInput.value}"`);

    // Si el input de cantidad está deshabilitado (porque la sección principal está deshabilitada)
    // no deberíamos modificar las opciones aquí, ya que configurarSeccionCondicional lo manejará al deshabilitar.
    // Simplemente nos aseguramos de que el select de color también esté deshabilitado.
    if (impresionCantidadInput.disabled) {
        impresionColorSelect.disabled = true;
        popularSelect(impresionColorSelect, [{ value: "", text: "Habilite 'CON IMPRESIÓN'" }]); // Mensaje claro
        console.log("actualizarOpcionesColor: impresionCantidadInput está deshabilitado. Se deshabilita impresionColorSelect.");
        console.log("--- FIN actualizarOpcionesColor ---");
        return;
    }

    const valorCantidadColores = impresionCantidadInput.value;
    const cantidadColoresNumerico = parseInt(valorCantidadColores, 10);
    console.log(`Cantidad Numérica: ${cantidadColoresNumerico}`);

    if (cantidadColoresNumerico === 1 || cantidadColoresNumerico === 2 || cantidadColoresNumerico === 3) {
        console.log("Poblando con opcionesUnColor");
        popularSelect(impresionColorSelect, opcionesUnColor);
        impresionColorSelect.disabled = false; // Habilitar
    } else {
        console.log("Poblando con placeholder/deshabilitando color select");
        popularSelect(impresionColorSelect, [{ value: "", text: "Seleccione cantidad de colores..." }]);
        impresionColorSelect.disabled = true; // Deshabilitar si cantidad no es 1, 2, o 3
    }
    console.log(`Estado final: impresionColorSelect.disabled=${impresionColorSelect.disabled}`);
    console.log("--- FIN actualizarOpcionesColor ---");
}


    function configurarSeccionCondicional(checkboxId, detailsDivId, inputIds) {
        const toggleCheckbox = document.getElementById(checkboxId);
        const detailsDiv = document.getElementById(detailsDivId);
        // ... (verificación de existencia de toggleCheckbox y detailsDiv) ...
        const inputs = inputIds.map(id => document.getElementById(id)).filter(input => input !== null);
        
        function actualizarEstadoSeccion() {
            const habilitar = toggleCheckbox.checked;
            if (detailsDiv) detailsDiv.style.display = habilitar ? 'block' : 'none';

            inputs.forEach(input => {
                if (input) {
                    input.disabled = !habilitar;
                    if (!habilitar) { // Si se está deshabilitando la sección
                        input.value = ''; 
                        if (input.tagName === 'SELECT') {
                            if (input.id === 'impresion-color') {
                                // Al deshabilitar la sección, resetear COLOR a las opciones por defecto (o un placeholder)
                                popularSelect(input, opcionesMultiColorPorDefecto); 
                                input.selectedIndex = 0;
                            } else if (input.id === 'impresion-cantidad') {
                                input.selectedIndex = 0; // A la opción "Seleccione cantidad..."
                            } else {
                               input.selectedIndex = 0; 
                            }
                        }
                    }
                }
            });

            // Si es el checkbox de impresión, llamar a actualizarOpcionesColor
            // para establecer el estado correcto del select de color (opciones y disabled)
            if (checkboxId === 'toggle-impresion') {
                console.log("Checkbox 'toggle-impresion' cambió. Llamando a actualizarOpcionesColor.");
                actualizarOpcionesColor(); 
            }
        }
        actualizarEstadoSeccion(); // Llamada inicial
        toggleCheckbox.addEventListener('change', actualizarEstadoSeccion);
    }
    
    // Tus llamadas a configurarSeccionCondicional
    if (toggleImpresionCheckbox && impresionDetailsDiv) {
        configurarSeccionCondicional('toggle-impresion', 'impresion-details', ['impresion-lados', 'impresion-cantidad', 'impresion-color']);
    }
    if (toggleSeparadoresCheckbox && separadoresDetailsDiv) {
        configurarSeccionCondicional('toggle-separadores', 'separadores-details', ['separadores-unidades', 'separadores-altura']);
    }

    // Listener para cambios en el *NUEVO SELECT* "CANTIDAD DE COLORES"
    if (impresionCantidadInput) {
        impresionCantidadInput.addEventListener('change', function() { // Usar 'change' para selects
            console.log("Select 'impresion-cantidad' cambió. Llamando a actualizarOpcionesColor.");
            actualizarOpcionesColor();
        });
    }
    // *** Funciones Auxiliares ***
   function popularSelect(selectElement, opciones) {
        if (!selectElement) {
            console.warn("popularSelect: El elemento select no fue encontrado.");
            return;
        }
        selectElement.innerHTML = ''; // Limpiar opciones existentes
        opciones.forEach(opcionData => {
            const optionElement = document.createElement('option');
            if (typeof opcionData === 'object' && opcionData !== null && 'value' in opcionData && 'text' in opcionData) {
                optionElement.value = opcionData.value;
                optionElement.textContent = opcionData.text;
            } else { // Asumir que es un string simple si no es un objeto con value/text
                optionElement.value = opcionData.toString();
                optionElement.textContent = opcionData.toString();
            }
            selectElement.appendChild(optionElement);
        });
    }

    // --- POBLAR EL SELECT DE UNIDADES DE SEPARADORES ---
    if (separadoresUnidadesSelect) {
        popularSelect(separadoresUnidadesSelect, opcionesUnidadesSeparadores);
    } else {
        console.warn("El elemento select 'separadores-unidades' no fue encontrado en el DOM.");
    }



    function validarUnDecimal(inputElement) {
        // ... (tu código completo de esta función) ...
    }
        function validarTresDecimales(inputElement) {
        if (!inputElement) {
            console.warn("Elemento input para validarTresDecimales no encontrado.");
            return;
        }

        inputElement.addEventListener('input', function(e) {
            let value = this.value;

            // 1. Eliminar caracteres no válidos (permitir números y un solo punto decimal)
            // Primero, quitar todo lo que no sea dígito o punto
            value = value.replace(/[^\d.]/g, "");

            // Luego, asegurar que solo haya un punto decimal (tomar el primero)
            const parts = value.split('.');
            if (parts.length > 2) { // Si hay más de un punto
                value = parts[0] + '.' + parts.slice(1).join(''); // Mantener solo el primer punto y lo que le sigue
            }
            
            // 2. Asegurar que no haya más de 3 dígitos después del punto decimal
            if (parts.length === 2 && parts[1] && parts[1].length > 3) {
                value = parts[0] + '.' + parts[1].substring(0, 3);
            }

            // Actualizar el valor del input solo si ha cambiado
            if (this.value !== value) {
                this.value = value;
            }
        });

        // Opcional: Formatear a 3 decimales cuando el campo pierde el foco (blur)
        // Esto es útil si el usuario escribe "12.5" y quieres que se vea "12.500"
        inputElement.addEventListener('blur', function(e) {
            let value = parseFloat(this.value);
            if (!isNaN(value)) {
                this.value = value.toFixed(3);
            } else if (this.value.trim() !== "") { // Si no es un número válido pero no está vacío
                // Podrías limpiarlo o dejarlo como está, dependiendo de tu preferencia
                // this.value = ""; // Opción: limpiar si no es un número válido
            }
        });
    }

    // ... (al final de tus declaraciones de constantes de elementos DOM)
    // const itemPrecioUnitarioInput = document.getElementById('item-precio-unitario');
    if (itemPrecioUnitarioInput) {
        validarTresDecimales(itemPrecioUnitarioInput);
    }
    



function configurarSeccionCondicional(checkboxId, detailsDivId, inputIds) {
    const toggleCheckbox = document.getElementById(checkboxId);
    const detailsDiv = document.getElementById(detailsDivId);
    if (!toggleCheckbox || !detailsDiv) { /* ... console.error ... */ return; }

    const inputs = inputIds.map(id => document.getElementById(id)).filter(input => input !== null);
    
    function actualizarEstadoSeccion() {
        const habilitar = toggleCheckbox.checked;
        detailsDiv.style.display = habilitar ? 'block' : 'none';

        inputs.forEach(input => {
            input.disabled = !habilitar; // <--- ESTO ESTABLECE EL ESTADO DISABLED
            if (!habilitar) {
                input.value = ''; 
                if (input.tagName === 'SELECT') {
                    if (input.id === 'impresion-color') {
                        popularSelect(input, [{ value: "", text: "Habilite 'CON IMPRESIÓN'..." }]); // Placeholder cuando está deshabilitado
                        // No necesitas popularSelect(input, opcionesMultiColorPorDefecto) aquí
                        // porque actualizarOpcionesColor() lo hará si se habilita.
                    } else if (input.id === 'impresion-cantidad') {
                        input.selectedIndex = 0; 
                    } else {
                       input.selectedIndex = 0; 
                    }
                }
            }
        });
        
        console.log(`Checkbox '${checkboxId}' cambió. Habilitar: ${habilitar}`);
        // Justo antes de llamar a actualizarOpcionesColor, verifica el estado de impresionColorSelect.disabled
        if (checkboxId === 'toggle-impresion') {
            if (impresionColorSelect) { // Asegurarse que exista
                 console.log(`Antes de llamar a actualizarOpcionesColor, impresionColorSelect.disabled es: ${impresionColorSelect.disabled}`);
            }
            actualizarOpcionesColor(); 
        }
    }
    actualizarEstadoSeccion();
    toggleCheckbox.addEventListener('change', actualizarEstadoSeccion);
}
    
    function configurarItemAdicional(checkboxElem, descripcionItem, inputsConfig) { /* ... tu función ... */ }
    function actualizarTotalesGenerales() { filasItems.forEach(fila => {
        const itemTotal = parseFloat(fila.dataset.itemTotal) || 0; // Lee del data-attribute
        subtotalGeneral += itemTotal;
    }); }
    function obtenerTextoFormateadoTiempoEntrega() { /* ... tu función ... */ }
    // --- LÓGICA DE AUTOCOMPLETADO PARA RAZÓN SOCIAL ---
    if (razonSocialInput) {
        console.log("Campo 'razon-social' encontrado en el HTML.");
        razonSocialInput.addEventListener('blur', async function() {
            console.log("Evento 'blur' disparado en Razón Social.");
            const razonSocial = this.value.trim();
            console.log("Valor de Razón Social:", razonSocial);

            nombreClienteInput.value = '';
            celularClienteInput.value = '';
            rucClienteInput.value = '';

            if (razonSocial.length > 2) {
                const fetchURL = `http://localhost:8080/api/v1/clientes/buscarPorRazonSocial?razonSocial=${encodeURIComponent(razonSocial)}`;
                console.log("Intentando fetch a URL EXACTA:", fetchURL);
                try {
                    const response = await fetch(fetchURL);
                    console.log("Respuesta del fetch recibida. Status:", response.status);
                    
                    if (response.ok) {
                        const cliente = await response.json();
                        console.log("Datos del cliente (JSON):", cliente);
                        
                        nombreClienteInput.value = cliente.nombreContacto || ''; 
                        celularClienteInput.value = cliente.celular || '';
                        rucClienteInput.value = cliente.ruc || '';
                        console.log("Campos del formulario actualizados con los datos del cliente.");
                    } else if (response.status === 404) {
                        console.log('Cliente con Razón Social no encontrado en el backend (respuesta 404). Puede ser un cliente nuevo.');
                    } else {
                        const errorData = await response.text();
                        console.error('Error del servidor al buscar cliente. Status:', response.status, 'Cuerpo del error:', errorData);
                        // alert('Hubo un error al buscar el cliente desde el servidor. Código: ' + response.status); // Comentado para no molestar mucho durante pruebas
                    }
                } catch (error) {
                    console.error('Error de red o al procesar la petición fetch (ej. CORS, servidor caído):', error);
                    // alert('No se pudo conectar con el servidor para buscar el cliente. Verifique su conexión o la consola para más detalles.'); // Comentado
                } finally {
                    console.log("Bloque try/catch/finally para el fetch completado.");
                }
            } else {
                console.log("Razón Social es muy corta (menos de 3 caracteres), no se realiza la búsqueda.");
            }
        });
    } else {
        console.error("¡ERROR CRÍTICO! No se encontró el campo de input con id 'razon-social' en el HTML.");
    }
// --- VALIDACIONES DE INPUTS GENERALES ---
function setupInputValidation(inputId, regexFiltro, maxLength, isStrictlyNumeric = false) {
    const inputElement = document.getElementById(inputId);
    if (!inputElement) {
        console.warn(`setupInputValidation: Elemento con ID '${inputId}' no encontrado.`);
        return;
    }

    inputElement.addEventListener('input', function() {
        const valorOriginal = this.value;
        let valorProcesado = valorOriginal;

        console.log(`--- INPUT EVENT para ${inputId} ---`);
        console.log(`1. valorOriginal (this.value): "${valorOriginal}"`);

if (isStrictlyNumeric === true) {
    console.log(`   Entrando a isStrictlyNumeric. valorOriginal: "${valorOriginal}"`);
    let soloNumeros = "";
    for (let i = 0; i < valorOriginal.length; i++) {
        const char = valorOriginal[i];
        if (char >= '0' && char <= '9') {
            soloNumeros += char;
        }
    }
    valorProcesado = soloNumeros;
    console.log(`   Después de bucle manual para números: "${valorProcesado}"`);
}


        // Aplicar maxLength DESPUÉS de la limpieza inicial
        if (maxLength && valorProcesado.length > maxLength) {
            const valorAntesDeMaxLength = valorProcesado;
            valorProcesado = valorProcesado.substring(0, maxLength);
            console.log(`3. (maxLength) valorAntes: "${valorAntesDeMaxLength}", DESPUÉS de substring(${maxLength}): "${valorProcesado}"`);
        }

        // Solo actualizar el DOM si el valor procesado es diferente al valor actual del input
        if (this.value !== valorProcesado) {
            console.log(`4. ANTES DE ASIGNAR: this.value (actual)="${this.value}", valorProcesado (a asignar)="${valorProcesado}"`);
            this.value = valorProcesado;
        } else {
            console.log(`4. SIN CAMBIOS: this.value y valorProcesado son iguales ("${this.value}").`);
        }
        console.log(`5. Valor FINAL en input (this.value): "${this.value}"`);
        console.log(`--- FIN INPUT EVENT para ${inputId} ---`);
    });

    // El listener keydown sigue comentado, ya que era la fuente principal de problemas de bloqueo.
    // Si decides reintroducirlo, debe ser depurado cuidadosamente.
}

// --- TUS LLAMADAS A setupInputValidation ---
// Para campos de texto que permiten letras y espacios:
setupInputValidation('razon-social', /[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu, null, false);
setupInputValidation('nombre-cliente', /[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu, null, false);
setupInputValidation('celular-cliente', null, 9, true);
setupInputValidation('ruc-cliente', null, 11, true);
setupInputValidation('item-cantidad', null, 5, true);
setupInputValidation('tiempo-entrega', null, 2, true);

    function validarUnDecimal(inputElement) { /* ... tu función ... */ }
    validarUnDecimal(itemAnchoInput); validarUnDecimal(itemLargoInput); validarUnDecimal(itemAltoInput);
// --- NUEVA LÓGICA PARA COSTOS ADICIONALES (PUNTO 17) ---
function configurarItemAdicional(checkboxElem, descripcionItem, arrInputsConfig) {
        if (!checkboxElem) {
            console.error(`Checkbox para ${descripcionItem} no encontrado.`);
            return;
        }
        
        const inputs = arrInputsConfig.map(conf => ({
            elem: document.getElementById(conf.id),
            tipo: conf.tipo
        })).filter(item => item.elem !== null);

        if (inputs.length !== arrInputsConfig.length) {
            console.warn(`Algunos inputs para ${descripcionItem} no fueron encontrados.`);
            // No retornar necesariamente, podría funcionar con los inputs que sí encontró
        }
        

        function actualizarEstadoEInputs() {
            const habilitar = checkboxElem.checked;
            inputs.forEach(item => {
                if (item.elem) {
                    item.elem.disabled = !habilitar;
                    if (!habilitar) item.elem.value = '';
                }
            });
        }

        checkboxElem.addEventListener('change', () => {
            actualizarEstadoEInputs();
            // Cuando el checkbox cambia, pasamos su ID
            manejarItemAdicionalEnTabla(checkboxElem.id, checkboxElem.checked); 
        });

        inputs.forEach(item => {
            if (item.elem) {
                item.elem.addEventListener('input', () => {
                    // Validación numérica básica
                    let val = item.elem.value.replace(/[^0-9.]/g, "");
                    const parts = val.split('.');
                    if (parts.length > 2) val = parts[0] + '.' + parts.slice(1)[0];
                    if (parts.length === 2 && parts[1] && parts[1].length > 2 && item.tipo === 'precio') val = parts[0] + '.' + parts[1].substring(0,2);
                    else if (parts.length === 2 && parts[1] && item.tipo === 'cantidad') val = parts[0]; // Cantidad usualmente entera
                    
                    if(item.elem.value !== val) item.elem.value = val;
                    
                    if (checkboxElem.checked) {
                        // Cuando un input cambia Y el checkbox está marcado,
                        // pasamos el ID del checkbox principal.
                        manejarItemAdicionalEnTabla(checkboxElem.id, true); 
                    }
                });
            }
        });
        actualizarEstadoEInputs(); // Estado inicial
    }
    


    // --- FUNCIONES AUXILIARES (Definidas en el scope de DOMContentLoaded) ---

function actualizarTotalesGenerales() {
    if (!proformaItemsBody || !subtotalAmountSpan || !igvAmountSpan || !totalAmountSpan) {
        console.warn("actualizarTotalesGenerales: Elementos para actualizar totales o tabla de ítems no encontrados.");
        if(subtotalAmountSpan) subtotalAmountSpan.textContent = '0.00'; // Default sin símbolo
        if(igvAmountSpan) igvAmountSpan.textContent = '0.00';     // Default sin símbolo
        if(totalAmountSpan) totalAmountSpan.textContent = '0.00';   // Default sin símbolo
        return;
    }

    if (eliminarTotalCheckbox && eliminarTotalCheckbox.checked) {
        // La función manejarVisibilidadTotales ya oculta las filas o limpia los textos.
        // Si solo limpiara textos, aquí aseguraríamos que no tengan símbolo:
        
        if (igvAmountSpan) igvAmountSpan.textContent = '-';
        if (totalAmountSpan) totalAmountSpan.textContent = '-';
    } else {
        // Si NO está marcado, mostrar los valores calculados
        if (igvAmountSpan) igvAmountSpan.textContent = igv.toFixed(2);
        if (totalAmountSpan) totalAmountSpan.textContent = totalGeneral.toFixed(2);
    }

    let subtotalGeneral = 0;
    proformaItemsBody.querySelectorAll('tr').forEach(fila => {
        const itemTotal = parseFloat(fila.dataset.itemTotal) || 0;
        subtotalGeneral += itemTotal;
    });

    const igvRate = 0.18; 
    const igv = subtotalGeneral * igvRate;
    const totalGeneral = subtotalGeneral + igv;

    // Actualizar los spans en el HTML SIN el símbolo de moneda
    if (subtotalAmountSpan) subtotalAmountSpan.textContent = subtotalGeneral.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (igvAmountSpan) igvAmountSpan.textContent = igv.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (totalAmountSpan) totalAmountSpan.textContent = totalGeneral.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    console.log("Totales generales actualizados. Subtotal:", subtotalGeneral.toFixed(2), "IGV:", igv.toFixed(2), "Total:", totalGeneral.toFixed(2));
     console.log("Totales actualizados. Subtotal:", subtotalAmountSpan ? subtotalAmountSpan.textContent : 'N/A', 
                "IGV:", igvAmountSpan ? igvAmountSpan.textContent : 'N/A', 
                "Total:", totalAmountSpan ? totalAmountSpan.textContent : 'N/A',
                "EliminarTotal activo:", eliminarTotalCheckbox ? eliminarTotalCheckbox.checked : 'N/A');

}


    // Función para manejar la lógica de agregar/quitar/actualizar items adicionales en la tabla
    function manejarItemAdicionalEnTabla(checkboxId, esChecked) {
        if (!proformaItemsBody) {
             console.error("proformaItemsBody no definido en manejarItemAdicionalEnTabla");
             return;
        }
        const idFila = `item-adicional-${checkboxId}`;

        const filaExistente = proformaItemsBody.querySelector(`tr[data-item-adicional-id="${idFila}"]`);
        if (filaExistente) {
            filaExistente.remove();
        }

        if (!esChecked) {
            console.log(`Item adicional ${checkboxId} desmarcado y removido de la tabla.`);
            actualizarTotalesGenerales(); // Llamada correcta
            verificarSiTablaEstaVaciaYResetearMedidas();
            return;
        }

        let descripcion = "";
        let cantidad = 1;
        let precioUnitario = 0;
        let esValidoParaAgregar = false;
        let cantVal = null;
        let precioVal = null;

        // Lógica para obtener datos basada en checkboxId
        if (checkboxId === 'add-bastidor') {
            descripcion = "BASTIDOR PARA SERIGRAFIA";
            if (bastidorCantidadInput) cantVal = parseFloat(bastidorCantidadInput.value) || 0;
            if (bastidorPrecioInput) precioVal = parseFloat(bastidorPrecioInput.value) || 0;
            if (cantVal > 0 && precioVal >= 0) { cantidad = cantVal; precioUnitario = precioVal; esValidoParaAgregar = true; }
        } else if (checkboxId === 'add-cliche') {
            descripcion = "CLICHE PARA FLEXOGRAFIA";
            if (clicheCantidadInput) cantVal = parseFloat(clicheCantidadInput.value) || 0;
            if (clichePrecioInput) precioVal = parseFloat(clichePrecioInput.value) || 0;
            if (cantVal > 0 && precioVal >= 0) { cantidad = cantVal; precioUnitario = precioVal; esValidoParaAgregar = true; }
        } else if (checkboxId === 'add-traslado') {
            descripcion = "SERVICIO DE TRASLADO";
            if (trasladoPrecioInput) precioVal = parseFloat(trasladoPrecioInput.value) || 0;
            if (precioVal >= 0) { precioUnitario = precioVal; esValidoParaAgregar = true; }
        }
        else if (checkboxId === 'add-troquel') {
            descripcion = "TROQUEL PLANO";
            if (troquelCantidadInput) cantVal = parseFloat(troquelCantidadInput.value) || 0;
            if (troquelPrecioInput) precioVal = parseFloat(troquelPrecioInput.value) || 0;
            if (precioVal >= 0) { precioUnitario = precioVal; esValidoParaAgregar = true; }
        }

    if (esValidoParaAgregar) {
        const totalItemNumerico = (cantidad * precioUnitario);
        const nuevaFila = proformaItemsBody.insertRow();
        nuevaFila.dataset.itemAdicionalId = idFila;
        nuevaFila.classList.add('item-adicional-row');
        nuevaFila.dataset.itemTotal = totalItemNumerico.toFixed(2); // Correcto para cálculos generales

        // --- SECUENCIA CORRECTA DE CREACIÓN DE CELDAS ---
        nuevaFila.insertCell().textContent = cantidad;             // Celda 0: Cantidad
        nuevaFila.insertCell().textContent = descripcion;          // Celda 1: Descripción
        nuevaFila.insertCell().textContent = "N/A";                // Celda 2: Modelo
        nuevaFila.insertCell().textContent = "N/A";                // Celda 3: Material
        nuevaFila.insertCell().textContent = "N/A";                // Celda 4: Ancho
        nuevaFila.insertCell().textContent = "N/A";                // Celda 5: Largo
        nuevaFila.insertCell().textContent = "N/A";                // Celda 6: Alto
        nuevaFila.insertCell().textContent = "N/A";                // Celda 7: Impresión
        nuevaFila.insertCell().textContent = "N/A";                // Celda 8: Separadores
        nuevaFila.insertCell().textContent = "N/A";                // Celda 9: Detalle Adicional
        
        // Aquí es donde se corrige la posición:
        nuevaFila.insertCell().textContent = precioUnitario.toFixed(3); // Celda 10: P. Unitario
        nuevaFila.insertCell().textContent = totalItemNumerico.toFixed(2); // Celda 11: Total Ítem

                    const celdaAccion = nuevaFila.insertCell();
            const botonQuitarAdicional = document.createElement('button');
            botonQuitarAdicional.textContent = 'Quitar';
            botonQuitarAdicional.classList.add('remove-item-btn'); // Usa la misma clase que otros botones quitar para consistencia de estilos
            botonQuitarAdicional.type = 'button'; // Importante para evitar envíos de formulario si está dentro de uno

            // El 'checkboxId' aquí es el parámetro de la función manejarItemAdicionalEnTabla
            // (ej. "add-bastidor", "add-cliche")
            botonQuitarAdicional.addEventListener('click', function() {
                const checkboxOriginal = document.getElementById(checkboxId); 
                if (checkboxOriginal) {
                    checkboxOriginal.checked = false; // Desmarcar el checkbox
                    
                    // Disparar el evento 'change' en el checkbox para que se ejecute
                    // la lógica que ya tienes en configurarItemAdicional.
                    // Esta lógica ya llama a manejarItemAdicionalEnTabla (con esChecked=false),
                    // la cual elimina la fila y actualiza los totales.
                    const changeEvent = new Event('change', { bubbles: true });
                    checkboxOriginal.dispatchEvent(changeEvent);
                } else {
                    // Fallback por si no se encuentra el checkbox (no debería pasar)
                    console.warn(`No se encontró el checkbox con ID: ${checkboxId} para el botón Quitar.`);
                    this.closest('tr').remove(); // Elimina la fila directamente
                    actualizarTotalesGenerales();
                    if (typeof verificarSiTablaEstaVaciaYResetearMedidas === "function") {
                         verificarSiTablaEstaVaciaYResetearMedidas();
                    }
                }
            });
            celdaAccion.appendChild(botonQuitarAdicional);
            // --- Fin Celda de Acción ---

            console.log(`Item adicional '${descripcion}' agregado. Total celdas: ${nuevaFila.cells.length}`);
        } else {
            let nombreParaLog = descripcion || checkboxId;
            console.log(`Item ${nombreParaLog} marcado, pero datos incompletos/inválidos, no se agregó a la tabla.`);
        }
        
    
        actualizarTotalesGenerales(); // Llamada correcta
    } // <-- CIERRE DE manejarItemAdicionalEnTabla

        function verificarSiTablaEstaVaciaYResetearMedidas() {
        if (proformaItemsBody && proformaItemsBody.rows.length === 0) {
            console.log("La tabla de ítems está vacía. Reseteando selección de tipo de medida.");
            
            tipoDeMedidaGlobal = null;
            primerItemAgregado = false;

            if (headerMedidasTh) {
                headerMedidasTh.textContent = "Medidas"; // O tu texto original por defecto
            }

            if (medidasInternasRadio) {
                medidasInternasRadio.disabled = false;
                medidasInternasRadio.checked = true; // Opcional: resetear a internas por defecto
            }
            if (medidasExternasRadio) {
                medidasExternasRadio.disabled = false;
                medidasExternasRadio.checked = false;
            }
            
            // Opcional: Si quieres que el texto de la clase de alerta del header principal
            // (si lo tenías por '.proforma-header-alerta') también se quite:
            // const proformaHeaderPrincipal = document.querySelector('.proforma-header');
            // if (proformaHeaderPrincipal) {
            //     proformaHeaderPrincipal.classList.remove('proforma-header-alerta');
            // }
        }
     }


    // Función para configurar cada item de costo adicional
    function configurarItemAdicional(checkboxElem, descripcionItem, arrInputsConfig) {
        if (!checkboxElem) {
            console.error(`Checkbox para ${descripcionItem} no encontrado.`);
            return;
        }
        
        // La función interna para actualizar el estado disabled/enabled de los inputs
        function actualizarEstadoInputsItemAdicional() {
            const habilitar = checkboxElem.checked;
            arrInputsConfig.forEach(conf => {
                const inputElem = document.getElementById(conf.id);
                if (inputElem) {
                    inputElem.disabled = !habilitar;
                    if (!habilitar) {
                        inputElem.value = '';
                    }
                }
            });
        }

        // Listener para el checkbox principal del costo adicional
        checkboxElem.addEventListener('change', function() {
            actualizarEstadoInputsItemAdicional();
            manejarItemAdicionalEnTabla(checkboxElem.id, checkboxElem.checked);
        });

        // Listeners para los inputs de cantidad/precio del costo adicional
        arrInputsConfig.forEach(conf => {
            const inputElem = document.getElementById(conf.id);
            if (inputElem) {
                inputElem.addEventListener('input', function() {
                    // Validación numérica básica
                    let val = this.value.replace(/[^0-9.]/g, "");
                    const parts = val.split('.');
                    if (parts.length > 2) val = parts[0] + '.' + parts.slice(1)[0];
                    if (parts.length === 2 && parts[1] && parts[1].length > 2 && conf.tipo === 'precio') {
                        val = parts[0] + '.' + parts[1].substring(0,2);
                    } else if (parts.length === 2 && parts[1] && conf.tipo === 'cantidad') { // Cantidad usualmente entera
                        val = parts[0];
                    }
                    if(this.value !== val) this.value = val;
                    
                    if (checkboxElem.checked) {
                        manejarItemAdicionalEnTabla(checkboxElem.id, true);
                    }
                });
            }
        });
        actualizarEstadoInputsItemAdicional(); // Llamar para estado inicial
    } // <-- CIERRE DE configurarItemAdicional

    // Configurar cada costo adicional
    if (addBastidorCheckbox) configurarItemAdicional(addBastidorCheckbox, "BASTIDOR PARA SERIGRAFIA", [{id: 'bastidor-cantidad', tipo: 'cantidad'}, {id: 'bastidor-precio', tipo: 'precio'}]);
    if (addClicheCheckbox) configurarItemAdicional(addClicheCheckbox, "CLICHE PARA FLEXOGRAFIA", [{id: 'cliche-cantidad', tipo: 'cantidad'}, {id: 'cliche-precio', tipo: 'precio'}]);
    if (addTrasladoCheckbox) configurarItemAdicional(addTrasladoCheckbox, "SERVICIO DE TRASLADO", [{id: 'traslado-precio', tipo: 'precio'}]);
    if (addTroquelCheckbox) configurarItemAdicional(addTroquelCheckbox, "TROQUEL PLANO", [{id: 'troquel-cantidad', tipo: 'cantidad'}, {id: 'troquel-precio', tipo: 'precio'}]);
    // --- FIN DE LÓGICA PARA COSTOS ADICIONALES ---
    // --- NUEVAS REFERENCIAS PARA TOTALES Y CHECKBOX "ELIMINAR TOTAL" ---
    const eliminarTotalCheckbox = document.getElementById('eliminar-total');
    const subtotalAmountSpan = document.getElementById('subtotal-amount');
    const igvAmountSpan = document.getElementById('igv-amount');
    const totalAmountSpan = document.getElementById('total-amount');

    // Referencias a las filas completas de los totales para poder ocultarlas/mostrarlas
    const subtotalRow = subtotalAmountSpan ? subtotalAmountSpan.closest('.total-row') : null;
    const igvRow = igvAmountSpan ? igvAmountSpan.closest('.total-row') : null;
    const totalRow = totalAmountSpan ? totalAmountSpan.closest('.total-row.main-total') : null;
    

    // ... (TU CÓDIGO EXISTENTE: autocompletado, validaciones, configurarSeccionCondicional, configurarItemAdicional, etc.) ...
    // ... (DEBES TENER TODO ESE CÓDIGO AQUÍ) ...

    // Autocompletado Razón Social
    if (razonSocialInput) { razonSocialInput.addEventListener('blur', async function() { /* ... tu código ... */ }); }

    // Validaciones de Inputs (usando setupInputValidation y validarUnDecimal)
    // ... (tus llamadas a setupInputValidation y validarUnDecimal aquí) ...
    // Así deberías llamar a la función:
    setupInputValidation('razon-social', /[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu);
    setupInputValidation('nombre-cliente', /[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu);
    setupInputValidation('ruc-cliente', /[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu);
    setupInputValidation('celular-cliente', /[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu);
    // ... y así para los demás ...

    // Configurar Secciones Condicionales
    // Estas llamadas DEBEN ir DESPUÉS de la definición de configurarSeccionCondicional,
    // actualizarOpcionesColor, popularSelect, opcionesUnColor, y opcionesMultiColorPorDefecto.
    if (toggleImpresionCheckbox && impresionDetailsDiv) {
        configurarSeccionCondicional('toggle-impresion', 'impresion-details', ['impresion-lados', 'impresion-cantidad', 'impresion-color']);
    }
    // ... (llamada para separadores) ...

    // Listener para cantidad de colores (DEBE ir DESPUÉS de la definición de actualizarOpcionesColor)
    if (impresionCantidadInput) {
        impresionCantidadInput.addEventListener('input', actualizarOpcionesColor);
    }

    // Configurar Costos Adicionales (DEBE ir DESPUÉS de la definición de configurarItemAdicional)
    // ... (tus llamadas a configurarItemAdicional) ...

    // Listener para Botón AGREGAR ITEM OK
    // ... (tu listener para addItemButton, que usa actualizarTotalesGenerales) ...

    // Listener para Checkbox ELIMINAR TOTAL (DEBE ir DESPUÉS de la definición de manejarVisibilidadTotales y actualizarTotalesGenerales)
    // ... (tu listener para eliminarTotalCheckbox) ...

    // Listener para Botón IMPRIMIR PROFORMA
    // ... (tu listener para printProformaButton) ...
    


    // --- LLAMADAS DE INICIALIZACIÓN FINAL (si son necesarias) ---
    if (proformaItemsBody) { actualizarTotalesGenerales(); }
    if (eliminarTotalCheckbox) { manejarVisibilidadTotales(); }
    // --- FUNCIÓN PARA ACTUALIZAR TOTALES GENERALES (MODIFICADA) ---
    function actualizarTotalesGenerales() {
    if (!proformaItemsBody || !subtotalAmountSpan || !igvAmountSpan || !totalAmountSpan) {
        console.warn("actualizarTotalesGenerales: Elementos para totales o tabla no encontrados.");
        if(subtotalAmountSpan) subtotalAmountSpan.textContent = '0.00';
        if(igvAmountSpan) igvAmountSpan.textContent = '0.00';
        if(totalAmountSpan) totalAmountSpan.textContent = '0.00';
        return;
    }

    let subtotalGeneral = 0;
    // Asegúrate que proformaItemsBody esté correctamente referenciado
    if (proformaItemsBody) {
        proformaItemsBody.querySelectorAll('tr').forEach(fila => {
            subtotalGeneral += parseFloat(fila.dataset.itemTotal) || 0;
        });
    }

    const igvRate = 0.18; // O la tasa de IGV que uses
    const igv = subtotalGeneral * igvRate;
    const totalGeneral = subtotalGeneral + igv;

    // 1. El SUBTOTAL siempre muestra su valor calculado
    if (subtotalAmountSpan) {
        subtotalAmountSpan.textContent = subtotalGeneral.toFixed(2);
    }

    // 2. Para IGV y TOTAL, el contenido del span depende del checkbox
    if (eliminarTotalCheckbox && eliminarTotalCheckbox.checked) {
        // Si "Eliminar Total" está MARCADO: IGV y Total en blanco (o con un guion)
        if (igvAmountSpan) {
            igvAmountSpan.textContent = ''; // o '-' si prefieres un guion
        }
        if (totalAmountSpan) {
            totalAmountSpan.textContent = ''; // o '-'
        }
        console.log("Eliminar Total MARCADO: Subtotal mostrado, IGV y Total en blanco.");
    } else {
        // Si "Eliminar Total" NO está marcado: mostrar valores calculados
        if (igvAmountSpan) {
            igvAmountSpan.textContent = igv.toFixed(2);
        }
        if (totalAmountSpan) {
            totalAmountSpan.textContent = totalGeneral.toFixed(2);
        }
        console.log("Eliminar Total DESMARCADO: Todos los totales mostrados.");
    }
}


    // --- LÓGICA PARA EL CHECKBOX "ELIMINAR TOTAL" (PUNTO 19) ---
  function manejarVisibilidadTotales() {
    // Asegurarse de que todas las filas de totales (subtotal, igv, total) estén visibles
    if (subtotalRow) {
        subtotalRow.style.display = ''; // '' restaura el display por defecto (ej. 'flex' o 'table-row')
    }
    if (igvRow) {
        igvRow.style.display = '';
    }
    if (totalRow) {
        totalRow.style.display = '';
    }

    // Llamar a actualizarTotalesGenerales para que actualice los textos
    // según el estado del checkbox.
    if (typeof actualizarTotalesGenerales === "function") {
        actualizarTotalesGenerales();
    }

    if (eliminarTotalCheckbox) {
        console.log("Checkbox 'Eliminar Total' cambió. Estado actual:", eliminarTotalCheckbox.checked);
    }
}

    if (eliminarTotalCheckbox) {
        eliminarTotalCheckbox.addEventListener('change', manejarVisibilidadTotales);
        // Llamar una vez al cargar para establecer el estado inicial si el checkbox pudiera estar pre-marcado
        // (Aunque por defecto un checkbox está desmarcado)
        // manejarVisibilidadTotales(); // Opcional, usualmente no necesario si parte desmarcado
    } else {
        console.warn("Checkbox 'eliminar-total' no encontrado.");
    }
    

    // --- LÓGICA PARA EL BOTÓN "AGREGAR ITEM OK" (EXISTENTE, PERO ASEGÚRATE DE LLAMAR A actualizarTotalesGenerales) ---
    // ... (el resto de las referencias a elementos que usa addItemButton)



    // --- LÓGICA PARA EL BOTÓN "AGREGAR ITEM OK" ---
if (addItemButton && proformaItemsBody) {
    addItemButton.addEventListener('click', function() {
        console.log("Botón 'AGREGAR ITEM OK' presionado.");

        // --- 1. Recolectar valores del formulario del ítem principal ---
        const cantidad = document.getElementById('item-cantidad').value.trim();
        const modeloSeleccionado = document.getElementById('item-modelo').value;
        const materialSeleccionado = document.getElementById('item-material').value;
        
        
        const tipoMedidaRadio = document.querySelector('input[name="tipo-medida"]:checked');
        const ancho = document.getElementById('item-ancho').value.trim();
        const largo = document.getElementById('item-largo').value.trim();
        const alto = document.getElementById('item-alto').value.trim();
        const detalleAdicionalTexto = itemDetalleAdicionalInput ? itemDetalleAdicionalInput.value.trim() : ""; 
        
        const precioUnitarioValor = itemPrecioUnitarioInput ? itemPrecioUnitarioInput.value.trim() : "0"; // Leer valor de precio unitario
        
                    // --- Determinar el tipo de medida a usar ---
                        let tipoMedidaValorActual; // Declarar la variable

    if (!primerItemAgregado) {
        // Es el primer ítem, tomar el valor de los radio buttons y fijarlo
        const tipoMedidaRadioSeleccionado = document.querySelector('input[name="tipo-medida"]:checked');
        if (!tipoMedidaRadioSeleccionado) {
            alert("Por favor, seleccione un tipo de medida (Internas o Externas).");
            return; // Salir si no hay selección (aunque uno debería estar checked por defecto)
        }
        tipoDeMedidaGlobal = tipoMedidaRadioSeleccionado.value; // 'tipoDeMedidaGlobal' es tu variable global
        tipoMedidaValorActual = tipoDeMedidaGlobal;             // Asignar a la variable local para este ítem
        primerItemAgregado = true;                              // Marcar que el primer ítem ya se agregó

        // Actualizar el encabezado de la tabla (si tienes 'headerMedidasTh')
        if (headerMedidasTh) {
            if (tipoDeMedidaGlobal === 'externas') {
                headerMedidasTh.textContent = "Medidas Externas (cm)";
            } else {
                headerMedidasTh.textContent = "Medidas Internas (cm)";
            }
        }

        // Deshabilitar los radio buttons de tipo de medida
        if (medidasInternasRadio) medidasInternasRadio.disabled = true;
        if (medidasExternasRadio) medidasExternasRadio.disabled = true;
        console.log(`Tipo de medida global fijado a: ${tipoDeMedidaGlobal}. Radios deshabilitados.`);

    } else {
        // Ya se agregó un primer ítem, usar el tipoDeMedidaGlobal
        tipoMedidaValorActual = tipoDeMedidaGlobal;
        console.log(`Usando tipo de medida global: ${tipoDeMedidaGlobal} para ítem subsiguiente.`);
    }

    let tipoMedidaTexto = "";
    // ... (tu lógica para tipoDeMedidaGlobal y primerItemAgregado para definir tipoMedidaValorActual) ...
    // const tipoMedidaValorActual = primerItemAgregado ? tipoDeMedidaGlobal : document.querySelector('input[name="tipo-medida"]:checked').value;

    if (tipoMedidaValorActual === 'externas') {
        tipoMedidaTexto = " (EXTERNAS)";
    } else {
        tipoMedidaTexto = " (INTERNAS)";
    }
    // ... (deshabilitar radios y actualizar headerMedidasTh - esto ya no será útil aquí)


// --- Formatear la descripción para incluir el tipo de medida ---
    // Primero, construye la descripción base del ítem:
    let descripcionBaseItem = `CAJAS DE CARTON`;
    
    if (detalleAdicionalTexto) {
        const detalleAdicionalProcesado = `(${detalleAdicionalTexto.toLowerCase()})`;
        // Si el detalle adicional es parte de esta descripción principal
        descripcionBaseItem += `<br><span class="item-detalle-adicional-texto">${detalleAdicionalProcesado}</span>`;
    }
        let claseParaMedidas = ""; // Inicializar como cadena vacía
    // let textoCeldaMedidas = ""; // Ya no usamos una única textoCeldaMedidas si Ancho, Largo, Alto son separados

    if (tipoMedidaValorActual === 'externas') {
        // textoCeldaMedidas = `Medidas Externas (cm): ${ancho}x${largo}x${alto}`; // Esto era para una sola celda
        claseParaMedidas = "medida-externa-rojo-impresion"; // Definir la clase si son externas
    } else { 
        // textoCeldaMedidas = `Medidas Internas (cm): ${ancho}x${largo}x${alto}`;
        // claseParaMedidas permanece "" (sin clase especial para internas)
    }


    // ***** INICIO DEL BLOQUE DE CONSOLE.LOG PARA DEPURACIÓN *****
    console.log("--- VALORES ANTES DE VALIDAR ITEM ---");
    console.log("Cantidad:", `"${cantidad}"`, "(Valor parseado <=0?:", parseFloat(cantidad) <= 0, ")");
    console.log("Modelo Seleccionado:", `"${modeloSeleccionado}"`, "(!modeloSeleccionado?:", !modeloSeleccionado, ")");
    console.log("Material Seleccionado:", `"${materialSeleccionado}"`, "(!materialSeleccionado?:", !materialSeleccionado, ")");
    console.log("Tipo Medida Radio:", tipoMedidaRadio ? tipoMedidaRadio.value : "NULL/No seleccionado", "(!tipoMedidaRadio?:", !tipoMedidaRadio, ")");
    console.log("Ancho:", `"${ancho}"`, "(!ancho?:", !ancho, ")");
    console.log("Largo:", `"${largo}"`, "(!largo?:", !largo, ")");
    console.log("Alto:", `"${alto}"`, "(!alto?:", !alto, ")");
    console.log("Precio Unitario Valor:", `"${precioUnitarioValor}"`, "(!precioUnitarioValor?:", !precioUnitarioValor, "Parseado <0?:", parseFloat(precioUnitarioValor) < 0, ")");
    console.log("------------------------------------");
    // ***** FIN DEL BLOQUE DE CONSOLE.LOG *****
    // --- 2. VALIDACIONES ---
    // (Tus validaciones como las tenías, incluyendo la de precioUnitarioValor)
    // --- 2. VALIDACIONES MEJORADAS ---
    let erroresValidacion = [];
    if (!cantidad || parseFloat(cantidad) <= 0) { erroresValidacion.push("Cantidad (debe ser > 0)"); }
    if (!modeloSeleccionado) { erroresValidacion.push("Modelo"); }
    if (!materialSeleccionado) { erroresValidacion.push("Material"); }
    if (!tipoMedidaRadio) { erroresValidacion.push("Tipo de Medida"); }
    if (ancho === "" || parseFloat(ancho) <= 0) { erroresValidacion.push("Ancho (debe ser > 0)"); }
    if (largo === "" || parseFloat(largo) <= 0) { erroresValidacion.push("Largo (debe ser > 0)"); }
    if (alto === "" || parseFloat(alto) <= 0) { erroresValidacion.push("Alto (debe ser > 0)"); }
    if (precioUnitarioValor === "" || parseFloat(precioUnitarioValor) < 0) { // Precio no puede ser negativo o vacío
        erroresValidacion.push("Precio Unitario (debe ser >= 0)");
    }

    if (erroresValidacion.length > 0) {
        alert("Por favor, complete o corrija los siguientes campos requeridos del ítem principal:\n- " + erroresValidacion.join("\n- "));
        return;
    }
    // --- Conversión a número y cálculo del total ---
    const cantidadNum = parseFloat(cantidad);
    const precioUnitarioNum = parseFloat(precioUnitarioValor);
    const itemTotalCalculado = cantidadNum * precioUnitarioNum;
        // --- 3. Formatear datos para la tabla ---
        // Medidas (Req. 6 - Texto rojo en impresión para externas)
    let textoCeldaMedidas = "";
    let claseParaCeldaMedidas = ""; 
    if (tipoMedidaValorActual === 'externas') { // Ahora 'tipoMedidaValorActual' está definida
        textoCeldaMedidas = `Medidas Externas (cm): ${ancho}x${largo}x${alto}`; // 'ancho', 'largo', 'alto' deben estar definidos aquí
        claseParaCeldaMedidas = "medida-externa-rojo-impresion";
    } else { 
        textoCeldaMedidas = `Medidas Internas (cm): ${ancho}x${largo}x${alto}`;
    }

    let extensionMaterial = "";
    const sMaterial = materialSeleccionado; // Alias corto para legibilidad

    if (['M1', 'M2', 'M3N', 'M3I', 'M4N', 'M4I', 'MSB', 'MSB2', 'MSB3'].includes(sMaterial)) {
        extensionMaterial = "SIMPLECO.";
    } else if (['MDC', 'MDC2', 'MDC3'].includes(sMaterial)) {
        extensionMaterial = "DOBLECO.";
    } else if (['MMM', 'MMI', 'MMB'].includes(sMaterial)) {
        extensionMaterial = "MICROCO.";
    } else if (sMaterial === 'MTP') {
        extensionMaterial = "TRIPLECO.";
    }
    // Esta es la cadena que irá en la celda "Material" de la tabla
    const textoColumnaMaterial = `(${sMaterial})${extensionMaterial}`; 

    // La descripción base del ítem (para la celda "Descripción")
    const textoColumnaDescripcion = `CAJAS DE CARTON`; 
    // El modelo (para la celda "Modelo")
    const textoColumnaModelo = modeloSeleccionado;
    const detalleAdicionalProcesadoParaCelda = detalleAdicionalTexto ? `(${detalleAdicionalTexto.toLowerCase()})` : "";


        


        // --- 4. Crear nueva fila y celdas ---
    const nuevaFila = proformaItemsBody.insertRow(); // Primero creas la fila
    nuevaFila.dataset.itemTotal = itemTotalCalculado.toFixed(2);
    
    const celdas = {
        cantidad: nuevaFila.insertCell(),
        descripcion: nuevaFila.insertCell(),
        modelo: nuevaFila.insertCell(),
        material: nuevaFila.insertCell(),
        ancho: nuevaFila.insertCell(), // Ejemplo si son separadas
        largo: nuevaFila.insertCell(), // Ejemplo
        alto:  nuevaFila.insertCell(), // Ejemplo
        impresion: nuevaFila.insertCell(),
        separadores: nuevaFila.insertCell(),
        detalleAdicional: nuevaFila.insertCell(),
        precioUnit: nuevaFila.insertCell(),
        totalItem: nuevaFila.insertCell(),
        accion: nuevaFila.insertCell()
    };
    // Insertar las nuevas celdas para Ancho, Largo, Alto




// --- Llenado de Celdas ---
        celdas.cantidad.textContent = cantidad;
        celdas.descripcion.textContent = textoColumnaDescripcion;
        celdas.modelo.textContent = textoColumnaModelo;
        celdas.material.textContent = textoColumnaMaterial;

        
        celdas.ancho.textContent = ancho;
        celdas.largo.textContent = largo;
        celdas.alto.textContent = alto;

        if (claseParaMedidas) { // Aplicar clase a las 3 celdas de medidas si son externas
            celdas.ancho.classList.add(claseParaMedidas);
            celdas.largo.classList.add(claseParaMedidas);
            celdas.alto.classList.add(claseParaMedidas);
        }
    // Lógica para Impresión
  const chkImpresion = document.getElementById('toggle-impresion'); // Usar la constante global definida arriba si es posible
            if (chkImpresion && chkImpresion.checked) {
                const lados = (document.getElementById('impresion-lados') ? document.getElementById('impresion-lados').value : "");
                const cantColoresSelect = document.getElementById('impresion-cantidad'); // Este es el <select>
                const cantColoresValor = cantColoresSelect ? cantColoresSelect.value : ""; // "1", "2", "3"
                
                const colorSelect = document.getElementById('impresion-color');
                const colorValor = colorSelect ? colorSelect.value : ""; // "negro", "azul_basico", etc.
                const colorTexto = (colorSelect && colorSelect.value) ? colorSelect.options[colorSelect.selectedIndex].text : ""; // "NEGRO", "AZUL BASICO", etc.

                if (lados && cantColoresValor && colorValor) { // Validar que todos los campos necesarios tengan valor
                    // Construir el texto deseado para la tabla en pantalla Y para la impresión
                    const textoFormateadoImpresion = `C/I ${lados} LADOS ${cantColoresValor} COLOR(${colorTexto.toUpperCase()})`;
                    
                    celdas.impresion.textContent = textoFormateadoImpresion; // <-- MOSTRAR ESTE FORMATO EN PANTALLA
                    
                    // También guardarlo en el dataset para la impresión (puede ser redundante si el textContent ya es el formato de impresión)
                    // Pero es buena práctica mantenerlo si el CSS de impresión lo usa con ::after
                    celdas.impresion.dataset.printDetalle = textoFormateadoImpresion; 
                    celdas.impresion.classList.add('tiene-detalle-impresion-print'); // Mantener por si el CSS ::after hace algo más
                } else { 
                    celdas.impresion.textContent = "Sí (detalles incompletos)";
                    celdas.impresion.removeAttribute('data-print-detalle');
                    celdas.impresion.classList.remove('tiene-detalle-impresion-print');
                }
            } else { 
                celdas.impresion.textContent = "No";
                celdas.impresion.removeAttribute('data-print-detalle');
                celdas.impresion.classList.remove('tiene-detalle-impresion-print');
            }

        // Separadores (Req. 13 - "C/C UNIDADES")
const chkSeparadores = document.getElementById('toggle-separadores'); // Usar la constante global si ya la tienes
            if (chkSeparadores && chkSeparadores.checked) {
                const unidadesSeleccionadas = (document.getElementById('separadores-unidades') ? document.getElementById('separadores-unidades').value : "");
                const alturaSeleccionada = (document.getElementById('separadores-altura') ? document.getElementById('separadores-altura').value : ""); // Ej: "1/2 altura"

                if (unidadesSeleccionadas && alturaSeleccionada) {
                    // Formatear la altura para abreviarla (ej. "1/2 altura" -> "1/2ALT.")
                    let alturaAbreviada = alturaSeleccionada.replace(' altura', 'ALT.'); 
                    // Podrías hacer un reemplazo más robusto si hay más variaciones o quitar "altura"
                    // Ejemplo simple: si contiene "altura", la quita y añade ALT.
                    // if (alturaSeleccionada.includes('altura')) {
                    //     alturaAbreviada = alturaSeleccionada.replace('altura', 'ALT.');
                    // } else {
                    //     alturaAbreviada = alturaSeleccionada + "ALT."; // O como quieras manejarlo
                    // }
                    // Para tu ejemplo "3/4ALT.", simplemente concatenar puede ser suficiente si el valor es "3/4"
                    // Si el valor es "3/4 altura", el replace de arriba es mejor.

                    // Formato para la pantalla
                    const textoPantallaSeparadores = `C/C ${unidadesSeleccionadas}${alturaAbreviada}`;
                    celdas.separadores.textContent = textoPantallaSeparadores;
                    
                    // Mantener el texto para la impresión (si es diferente o si el CSS lo usa)
                    // Si el formato de impresión es el mismo que el de pantalla:
                    celdas.separadores.dataset.printDetalleSeparadores = textoPantallaSeparadores; 
                    // Si el formato de impresión era solo "C/C Unidades":
                    // const textoParaImprimirSeparadores = `C/C ${unidadesSeleccionadas}`;
                    // celdas.separadores.dataset.printDetalleSeparadores = textoParaImprimirSeparadores;
                    
                    celdas.separadores.classList.add('tiene-detalle-separadores-print'); // Mantener por si el CSS ::after hace algo más
                    console.log("Separadores Agregados (pantalla):", textoPantallaSeparadores);
                } else { 
                    celdas.separadores.textContent = "Sí (detalles incompletos)";
                    celdas.separadores.removeAttribute('data-print-detalle-separadores');
                    celdas.separadores.classList.remove('tiene-detalle-separadores-print');
                    console.log("Separadores marcados pero detalles incompletos.");
                }
            } else { 
                celdas.separadores.textContent = "No";
                celdas.separadores.removeAttribute('data-print-detalle-separadores');
                celdas.separadores.classList.remove('tiene-detalle-separadores-print');
            }
    
    celdas.detalleAdicional.textContent = detalleAdicionalProcesadoParaCelda;
    if(detalleAdicionalProcesadoParaCelda) {
        celdas.detalleAdicional.classList.add('item-detalle-adicional-celda');
    }

    // Llenar P. Unit y Total del ítem
    celdas.precioUnit.textContent = precioUnitarioNum.toFixed(3);
    celdas.totalItem.textContent = itemTotalCalculado.toFixed(2);
    
    const botonQuitar = document.createElement('button');
    botonQuitar.textContent = 'Quitar'; botonQuitar.classList.add('remove-item-btn'); botonQuitar.type = 'button';
    botonQuitar.addEventListener('click', function() { this.closest('tr').remove(); if(typeof actualizarTotalesGenerales === 'function') verificarSiTablaEstaVaciaYResetearMedidas(); actualizarTotalesGenerales(); });
    celdas.accion.appendChild(botonQuitar);


            // --- Limpieza de Formulario ---
            // ... (limpieza de campos existentes) ...
            cantidadGeneralItemInput.value = '1';
            itemModeloSelect.value = 'CTE'; 
            itemMaterialSelect.value = 'M1';
            document.getElementById('medidas-internas').checked = true;
            itemAnchoInput.value = ''; itemLargoInput.value = ''; itemAltoInput.value = '';
            itemDetalleAdicionalInput.value = ''; // Limpiar nuevo campo
            itemPrecioUnitarioInput.value = '';  // Limpiar nuevo campo de precio
            if(chkImpresion) { chkImpresion.checked = false; chkImpresion.dispatchEvent(new Event('change'));}
            if(chkSeparadores) { chkSeparadores.checked = false; chkSeparadores.dispatchEvent(new Event('change'));}
            cantidadGeneralItemInput.focus();
                if (typeof precioUnitarioNum === 'number') {
        celdas.precioUnit.textContent = precioUnitarioNum.toLocaleString('es-PE', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    } else {
        celdas.precioUnit.textContent = "0.000";
    }

    if (typeof itemTotalCalculado === 'number') {
        celdas.totalItem.textContent = itemTotalCalculado.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else {
        celdas.totalItem.textContent = "0.00";
    }
            
            actualizarTotalesGenerales(); // ¡IMPORTANTE!
            if(typeof actualizarTotalesGenerales === 'function') actualizarTotalesGenerales();
        });
}

    // --- LÓGICA PARA HABILITAR/DESHABILITAR SECCIONES CONDICIONALES (IMPRESIÓN, SEPARADORES) ---
    function popularSelect(selectElement, opciones) { /* ... tu función ... */ }
    function configurarSeccionCondicional(checkboxId, detailsDivId, inputIds) { /* ... tu función ... */ }
    configurarSeccionCondicional('toggle-impresion', 'impresion-details', ['impresion-lados', 'impresion-cantidad', 'impresion-color']);
    configurarSeccionCondicional('toggle-separadores', 'separadores-details', ['separadores-unidades', 'separadores-altura']);
    if (impresionCantidadInput) { impresionCantidadInput.addEventListener('input', actualizarOpcionesColor); }

    // --- VALIDACIONES DE INPUTS (CLIENTE Y CANTIDAD GENERAL DEL ITEM) ---
    if (razonSocialInput) {
        razonSocialInput.addEventListener('input', function(e) {
            const valorFiltrado = this.value.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu, '');
            if (this.value !== valorFiltrado) { this.value = valorFiltrado; }
        });
    }
    if (nombreClienteInput) {
        nombreClienteInput.addEventListener('input', function(e) {
            const valorFiltrado = this.value.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]/gu, '');
            if (this.value !== valorFiltrado) { this.value = valorFiltrado; }
        });
    }
     if (celularClienteInput) {
        // Comenta CUALQUIER addEventListener que tengas para celularClienteInput, o déjalo así temporalmente:
        /*
        celularClienteInput.addEventListener('input', function(event) {
            // NADA AQUÍ DENTRO PARA LA PRUEBA
            console.log("Celular (input event - VACÍO PARA PRUEBA):", event.target.value); 
        });
        celularClienteInput.addEventListener('keydown', function(event) {
            // NADA AQUÍ DENTRO PARA LA PRUEBA
            console.log("Celular (keydown event - VACÍO PARA PRUEBA):", event.key);
        });
        */
        // Para la prueba, incluso puedes quitar los listeners temporalmente.
        // SOLO PARA VER SI PUEDES ESCRIBIR SIN INTERFERENCIA DE JS:
        // celularClienteInput.oninput = null; 
        // celularClienteInput.onkeydown = null;
        // celularClienteInput.onkeypress = null;
        console.log("Listeners para celularClienteInput comentados/neutralizados para prueba.");

    } else {
        console.warn("Input 'celular-cliente' no encontrado.");
    }

    if (rucClienteInput) {
        // Comenta CUALQUIER addEventListener que tengas para rucClienteInput, o déjalo así temporalmente:
        /*
        rucClienteInput.addEventListener('input', function(event) {
            // NADA AQUÍ DENTRO PARA LA PRUEBA
            console.log("RUC (input event - VACÍO PARA PRUEBA):", event.target.value);
        });
        rucClienteInput.addEventListener('keydown', function(event) {
            // NADA AQUÍ DENTRO PARA LA PRUEBA
            console.log("RUC (keydown event - VACÍO PARA PRUEBA):", event.key);
        });
        */
        // SOLO PARA VER SI PUEDES ESCRIBIR SIN INTERFERENCIA DE JS:
        // rucClienteInput.oninput = null;
        // rucClienteInput.onkeydown = null;
        // rucClienteInput.onkeypress = null;
        console.log("Listeners para rucClienteInput comentados/neutralizados para prueba.");
    } else {
        console.warn("Input 'ruc-cliente' no encontrado.");
    }
    
    if (cantidadGeneralItemInput) {
        cantidadGeneralItemInput.addEventListener('input', function(e) {
            let valorFiltrado = this.value.replace(/[^0-9]/g, '');
            if (valorFiltrado.length > 5) { valorFiltrado = valorFiltrado.substring(0, 5); }
            if (this.value !== valorFiltrado) { this.value = valorFiltrado; }
        });
        cantidadGeneralItemInput.addEventListener('keydown', function(e) { /* ... tu lógica keydown ... */ });
    }
    
    // --- VALIDACIÓN CAMPOS DE DIMENSIÓN (UN DECIMAL) ---


    function validarUnDecimal(inputElement) {
        if (!inputElement) return;
        inputElement.addEventListener('input', function(e) {
            let value = this.value;
            value = value.replace(/[^\d.]/g, "");
            const parts = value.split('.');
            if (parts.length > 2) { value = parts[0] + '.' + parts.slice(1).join(''); }
            if (parts.length === 2 && parts[1] && parts[1].length > 1) { value = parts[0] + '.' + parts[1].substring(0, 1); }
            if (this.value !== value) { this.value = value; }
        });
    }
    validarUnDecimal(itemAnchoInput);
    validarUnDecimal(itemLargoInput);
    validarUnDecimal(itemAltoInput);

    // --- LÓGICA PARA HABILITAR/DESHABILITAR SECCIONES CONDICIONALES E IMPRESIÓN ---

    

    function popularSelect(selectElement, opciones) {
        if (!selectElement) return;
        selectElement.innerHTML = '';
        opciones.forEach(opcionData => {
            const optionElement = document.createElement('option');
            optionElement.value = opcionData.value;
            optionElement.textContent = opcionData.text;
            selectElement.appendChild(optionElement);
        });
    }


    function configurarSeccionCondicional(checkboxId, detailsDivId, inputIds) {
        const toggleCheckbox = document.getElementById(checkboxId);
        const detailsDiv = document.getElementById(detailsDivId);
        const inputs = inputIds.map(id => document.getElementById(id)).filter(input => input !== null);
        if (!toggleCheckbox || !detailsDiv) { console.error(`Faltan elementos para ${checkboxId}`); return; }
        
        function actualizarEstadoSeccion() {
            const habilitar = toggleCheckbox.checked;
            detailsDiv.style.display = habilitar ? 'block' : 'none';
            inputs.forEach(input => {
                input.disabled = !habilitar;
                if (!habilitar) {
                    input.value = ''; 
                    if (input.tagName === 'SELECT') {
                        if (input.id === 'impresion-color') { // Resetear select de color específicamente
                            popularSelect(input, opcionesMultiColorPorDefecto);
                        } else {
                           input.selectedIndex = 0; 
                        }
                    }
                }
            });
            if (checkboxId === 'toggle-impresion') {
                actualizarOpcionesColor(); 
            }
        }
        actualizarEstadoSeccion();
        toggleCheckbox.addEventListener('change', actualizarEstadoSeccion);
    }

    configurarSeccionCondicional('toggle-impresion', 'impresion-details', ['impresion-lados', 'impresion-cantidad', 'impresion-color']);
    configurarSeccionCondicional('toggle-separadores', 'separadores-details', ['separadores-unidades', 'separadores-altura']);

    if (impresionCantidadInput) {
        impresionCantidadInput.addEventListener('input', actualizarOpcionesColor);
    }


      const printProformaButton = document.getElementById('print-proforma-button');

if (printProformaButton) {
        printProformaButton.addEventListener('click', async function() {
            console.log("Botón 'IMPRIMIR PROFORMA' presionado.");
            const originalButtonText = this.textContent;
            this.disabled = true; this.textContent = "Preparando...";

            // Log para depurar el valor justo antes de usarlo
            console.log("Valor de numeroProformaParaEstaSesion al hacer clic en Imprimir:", numeroProformaParaEstaSesion, "(tipo:", typeof numeroProformaParaEstaSesion, ")");
            
    let mostrarTotales = true; // Por defecto, mostrar totales
    if (eliminarTotalCheckbox) { // Verifica que el checkbox exista
        mostrarTotales = !eliminarTotalCheckbox.checked;
    } else {
        console.warn("Checkbox 'eliminarTotalCheckbox' no encontrado, se mostrarán los totales por defecto.");
    }

    let subtotalNumCalc = 0;
    let igvNumCalc = 0;
    let totalNumCalc = 0;
    
    // El cálculo de los totales se hace independientemente de si se muestran o no,
    // por si los necesitas para otros datos. Pero solo los usamos para el DOM si se muestran.
    if (proformaItemsBody) {
        proformaItemsBody.querySelectorAll('tr').forEach(fila => {
            subtotalNumCalc += parseFloat(fila.dataset.itemTotal) || 0;
        });
        const igvRate = 0.18;
        igvNumCalc = subtotalNumCalc * igvRate;
        totalNumCalc = subtotalNumCalc + igvNumCalc;
    } 
            if (typeof numeroProformaParaEstaSesion === 'undefined' || numeroProformaParaEstaSesion === null) {
                alert("Error: Número de proforma de sesión no está listo. Intente recargar la página.");
                console.error("numeroProformaParaEstaSesion es undefined o null al intentar imprimir.");
                this.disabled = false; this.textContent = originalButtonText;
                return;
            }
            const numeroActualParaUsarEnPrint = numeroProformaParaEstaSesion;

            const printWindow = window.open('', '_blank', 'width=850,height=1100,scrollbars=yes,resizable=yes');
            if (!printWindow) {
                alert("No se pudo abrir ventana de impresión. Revise bloqueador de pop-ups.");
                this.disabled = false; this.textContent = originalButtonText; return;
            }

            try {
                printWindow.document.open();
                printWindow.document.write('<html><head><title>Generando...</title></head><body><p>Generando proforma...</p></body></html>');
                printWindow.document.close();

                const finalPrintHTML = await generarProformaHTML(numeroActualParaUsarEnPrint.toString()); // Pasas el número

                if (!finalPrintHTML) {
                    alert("Error: No se generó contenido para imprimir.");
                    try { printWindow.close(); } catch (e) {}
                    this.disabled = false; this.textContent = originalButtonText; return;
                }

                printWindow.document.open();
                printWindow.document.write(finalPrintHTML);
                printWindow.document.close();

                printWindow.onload = function() {
                    try { printWindow.focus(); printWindow.print(); }
                    catch (e) { console.error("Error al invocar impresión:", e); }
                };
            } catch (error) {
                console.error("Error al generar proforma para impresión:", error);
                alert("Error al preparar proforma: " + error.message);
                if (printWindow) { try { printWindow.close(); } catch (e) {} }
            } finally {
                setTimeout(() => {
                    this.disabled = false; this.textContent = originalButtonText;
                }, 1000);
            }
             const eliminarTotalMarcado = eliminarTotalCheckbox ? eliminarTotalCheckbox.checked : false;
 });
  }
    
    // --- Inicialización Final ---
    if (typeof actualizarTotalesGenerales === "function") actualizarTotalesGenerales();
    if (typeof manejarVisibilidadTotales === "function" && eliminarTotalCheckbox) manejarVisibilidadTotales();

      // --- EVENT LISTENER PARA EL NUEVO BOTÓN DE DESCARGAR PDF ---
      if (downloadAllFormatsButton) {
        downloadAllFormatsButton.addEventListener('click', async function() {
            const originalButtonText = this.textContent;
            this.disabled = true; this.textContent = "Generando archivos...";
            try {
                // Usar el MISMO número de proforma de esta sesión de página
                const numeroParaArchivos = numeroProformaParaEstaSesion;
                console.log("Número de proforma para descargas:", numeroParaArchivos);

                const populatedHTMLString = await generarProformaHTML(numeroParaArchivos.toString());
                const tempDoc = new DOMParser().parseFromString(populatedHTMLString, 'text/html');
                const proformaElementForPdf = tempDoc.querySelector('.container.page') || tempDoc.body;
                const nombreArchivoBase = `Proforma-${numeroParaArchivos.toString().replace(/[^a-z0-9_-]/gi, '_')}`;

                // WORD
                this.textContent = "Generando Word...";
                try {
                    if (typeof htmlToDocx === 'undefined') throw new Error('Librería html-to-docx no cargada.');
                    const fileBuffer = await htmlToDocx.asBlob(populatedHTMLString, {margins: {top:720, right:720, bottom:720, left:720}});
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(fileBuffer);
                    link.download = `${nombreArchivoBase}.docx`;
                    document.body.appendChild(link); link.click(); document.body.removeChild(link); URL.revokeObjectURL(link.href);
                } catch (wordError) { console.error("Error Word:", wordError); alert("Error Word: " + wordError.message); }

                await new Promise(resolve => setTimeout(resolve, 500));

                // PDF
                this.textContent = "Generando PDF...";
                try {
                    if (typeof html2pdf === 'undefined') throw new Error('Librería html2pdf no cargada.');
                    if (!proformaElementForPdf.innerHTML.trim()) {
                         console.warn("El elemento para PDF está vacío. Esto puede resultar en PDF en blanco.");
                    }
                    const pdfOptions = {
                        margin: [0.4, 0.3, 0.4, 0.3], filename: `${nombreArchivoBase}.pdf`,
                        image: { type: 'jpeg', quality: 0.95 },
                        html2canvas: { scale: 2, useCORS: true, logging: true },
                        jsPDF: { unit: 'in', format: 'A4', orientation: 'portrait' }
                    };
                    await html2pdf().from(proformaElementForPdf).set(pdfOptions).save();
                } catch (pdfError) { console.error("Error PDF:", pdfError); alert("Error PDF: " + pdfError.message); }

            } catch (error) { console.error("Error Descargas:", error); alert("Error Descargas: " + error.message);
            } finally { this.disabled = false; this.textContent = originalButtonText; }
        });
    }
    window.onload = function() { // Esto se ejecutará después de DOMContentLoaded y de que todos los recursos carguen
        console.log('Diagnóstico (window.onload): typeof htmlToDocx es:', typeof htmlToDocx);
        console.log('Diagnóstico (window.onload): typeof html2pdf es:', typeof html2pdf);
        // ... (tus alertas si son undefined)
    };
     console.log('Fin de DOMContentLoaded. typeof inicializarYReservarNumeroProforma:', typeof inicializarYReservarNumeroProforma);
    console.log('Fin de DOMContentLoaded. typeof generarProformaHTML:', typeof generarProformaHTML);
    console.log('Fin de DOMContentLoaded. Valor de numeroProformaParaEstaSesion:', numeroProformaParaEstaSesion);

    // Llamadas iniciales si son necesarias
    if (typeof actualizarTotalesGenerales === "function") actualizarTotalesGenerales();
    if (typeof manejarVisibilidadTotales === "function" && eliminarTotalCheckbox) manejarVisibilidadTotales();
    // Llamada inicial para las opciones de color de impresión si el checkbox está marcado por defecto
    if (toggleImpresionCheckbox && typeof actualizarOpcionesColor === "function") {
        actualizarOpcionesColor();
        if (typeof actualizarTotalesGenerales === "function") actualizarTotalesGenerales();
    if (typeof manejarVisibilidadTotales === "function" && eliminarTotalCheckbox) manejarVisibilidadTotales();
    if (toggleImpresionCheckbox && typeof actualizarOpcionesColor === "function") {
        actualizarOpcionesColor();
    }
// ... (tu función actualizarTotalesGenerales y otras funciones auxiliares deben estar completas) ...
// ... (la función obtenerTextoFormateadoTiempoEntrega() que ya tienes) ...

// Función conceptual para formatear el tiempo de entrega (puedes ponerla fuera o dentro del DOMContentLoaded si prefieres)
function obtenerTextoFormateadoTiempoEntrega() {
    const tiempoInput = document.getElementById('tiempo-entrega'); // Re-obtener por si se llama desde otro contexto
    if (tiempoInput && tiempoInput.value.trim() !== "") {
        const dias = tiempoInput.value.trim();
        // Asegurarse que solo sean números antes de formatear
        if (/^\d+$/.test(dias) && dias.length <= 2) {
            return `${dias} DÍAS HÁBILES`;
        } else {
            return "Tiempo de entrega inválido"; // O manejar el error
        }
    }
    return ""; // O "No especificado"
}

}
     
});


