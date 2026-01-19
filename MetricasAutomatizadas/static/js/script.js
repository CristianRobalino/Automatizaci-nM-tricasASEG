// ==================== SISTEMA DE CÁLCULO AUTOMÁTICO ====================
document.addEventListener('DOMContentLoaded', function() {
    setupAutoCalculate();
});

function setupAutoCalculate() {
    // Configuración de mapeo entre inputs y funciones de cálculo
    const autoCalcConfig = {
        // ISO 29110
        'icp': { inputs: ['icp_realizadas', 'icp_planificadas'], func: calcularICP },
        // ISO 9001
        'nc': { inputs: ['nc_no_conformidades', 'nc_total_procesos'], func: calcularNC },
        // ISO 9241
        'eficiencia': { inputs: ['ef_tareas', 'ef_tiempo'], func: calcularEficiencia },
        'efectividad': { inputs: ['ec_correctas', 'ec_totales'], func: calcularEfectividad },
        // ISO 25010
        'mtbf': { inputs: ['mtbf_tiempo', 'mtbf_fallos'], func: calcularMTBF },
        'tpr': { inputs: ['tpr_suma', 'tpr_solicitudes'], func: calcularTPR },
        'uso': { inputs: ['uso_utilizado', 'uso_total'], func: calcularUso },
        'vc': { inputs: ['vc_criticas', 'vc_total'], func: calcularVC },
        'cc': { inputs: ['cc_aristas', 'cc_nodos'], func: calcularCC },
        'im': { inputs: ['im_soportadas', 'im_objetivo'], func: calcularIM },
        // ISO 25022
        'tc': { inputs: ['tc_completadas', 'tc_intentadas'], func: calcularTC },
        'te': { inputs: ['te_alcanzados', 'te_totales'], func: calcularTE },
        'fe': { inputs: ['fe_errores', 'fe_interacciones'], func: calcularFE },
        'tt': { inputs: ['tt_promedio', 'tt_objetivo'], func: calcularTT },
        'et': { inputs: ['et_completadas', 'et_tiempo'], func: calcularET },
        'pe': { inputs: ['pe_valor', 'pe_costo'], func: calcularPE },
        'es': { inputs: ['es_puntuacion', 'es_maxima'], func: calcularES },
        'ud': { inputs: ['ud_continuos', 'ud_totales'], func: calcularUD },
        'ag': { inputs: ['ag_positivas', 'ag_totales'], func: calcularAG },
        'rss': { inputs: ['rss_incidentes', 'rss_usuarios'], func: calcularRSS },
        'mre': { inputs: ['mre_evitadas', 'mre_potenciales'], func: calcularMRE },
        'ra': { inputs: ['ra_impacto', 'ra_maximo'], func: calcularRA },
        'cc_ctx': { inputs: ['cc_soportados', 'cc_identificados'], func: calcularCCContexto },
        'fl': { inputs: ['fl_posibles', 'fl_requeridas'], func: calcularFL }
    };

    // Agregar event listeners a todos los inputs configurados
    Object.entries(autoCalcConfig).forEach(([metricKey, config]) => {
        config.inputs.forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                // Debounce timer para evitar cálculos excesivos
                let debounceTimer;
                
                input.addEventListener('input', function() {
                    clearTimeout(debounceTimer);
                    debounceTimer = setTimeout(() => {
                        checkAndCalculate(config.inputs, config.func);
                    }, 500); // Espera 500ms después de que el usuario deje de escribir
                });
                
                input.addEventListener('change', function() {
                    checkAndCalculate(config.inputs, config.func);
                });
            }
        });
    });
}

function checkAndCalculate(inputIds, calcFunction) {
    // Verificar si todos los inputs requeridos tienen valores
    let allFilled = true;
    let allValid = true;
    
    inputIds.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            const value = input.value.trim();
            if (value === '') {
                allFilled = false;
            }
            // Validar que sea un número válido
            if (value !== '' && (isNaN(value) || value === null)) {
                allValid = false;
            }
        } else {
            allFilled = false;
        }
    });
    
    // Si todos los campos están completos y válidos, calcular automáticamente
    if (allFilled && allValid) {
        calcFunction();
    }
}

// ==================== FUNCIONES DE PESTAÑAS ====================
function showTab(tabName, buttonElement) {
    // Ocultar todos los contenidos
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Desactivar todos los botones
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Mostrar el contenido seleccionado
    const tabContent = document.getElementById(tabName);
    if (tabContent) {
        tabContent.classList.add('active');
    }
    
    // Activar el botón correspondiente
    if (buttonElement) {
        // Si se pasa el elemento del botón directamente
        buttonElement.classList.add('active');
    } else {
        // Buscar el botón por el atributo onclick
        const targetButton = Array.from(buttons).find(btn => 
            btn.getAttribute('onclick')?.includes(tabName)
        );
        if (targetButton) {
            targetButton.classList.add('active');
        }
    }
}

// ==================== FUNCIONES DE CÁLCULO ====================

// ISO 29110 - ICP
async function calcularICP() {
    const realizadas = parseFloat(document.getElementById('icp_realizadas').value);
    const planificadas = parseFloat(document.getElementById('icp_planificadas').value);
    
    if (!realizadas || !planificadas) {
        mostrarError('resultado_icp', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('icp', {
        actividades_realizadas: realizadas,
        actividades_planificadas: planificadas
    });
    
    mostrarResultado('resultado_icp', resultado, 'ICP - Índice de Cumplimiento de Procesos');
}

// ISO 9001 - NC
async function calcularNC() {
    const no_conformidades = parseFloat(document.getElementById('nc_no_conformidades').value);
    const total_procesos = parseFloat(document.getElementById('nc_total_procesos').value);
    
    if (no_conformidades === '' || !total_procesos) {
        mostrarError('resultado_nc', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('nc', {
        no_conformidades: no_conformidades,
        total_procesos: total_procesos
    });
    
    mostrarResultado('resultado_nc', resultado, 'NC - Índice de No Conformidad');
}

// ISO 9241 - Eficiencia
async function calcularEficiencia() {
    const tareas = parseFloat(document.getElementById('ef_tareas').value);
    const tiempo = parseFloat(document.getElementById('ef_tiempo').value);
    
    if (!tareas || !tiempo) {
        mostrarError('resultado_eficiencia', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('eficiencia', {
        tareas_completadas: tareas,
        tiempo_empleado: tiempo
    });
    
    mostrarResultado('resultado_eficiencia', resultado, 'Eficiencia (Productividad)');
}

// ISO 9241 - Efectividad
async function calcularEfectividad() {
    const correctas = parseFloat(document.getElementById('ec_correctas').value);
    const totales = parseFloat(document.getElementById('ec_totales').value);
    
    if (correctas === '' || !totales) {
        mostrarError('resultado_efectividad', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('efectividad', {
        tareas_correctas: correctas,
        tareas_totales: totales
    });
    
    mostrarResultado('resultado_efectividad', resultado, 'Efectividad');
}

// ISO 25010 - MTBF
async function calcularMTBF() {
    const tiempo = parseFloat(document.getElementById('mtbf_tiempo').value);
    const fallos = parseFloat(document.getElementById('mtbf_fallos').value);
    
    if (!tiempo || fallos === '') {
        mostrarError('resultado_mtbf', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('mtbf', {
        tiempo_total_operacion: tiempo,
        numero_fallos: fallos
    });
    
    mostrarResultado('resultado_mtbf', resultado, 'MTBF - Tiempo Medio Entre Fallos');
}

// ISO 25010 - TPR
async function calcularTPR() {
    const suma = parseFloat(document.getElementById('tpr_suma').value);
    const solicitudes = parseFloat(document.getElementById('tpr_solicitudes').value);
    
    if (!suma || !solicitudes) {
        mostrarError('resultado_tpr', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('tpr', {
        suma_tiempos_respuesta: suma,
        numero_solicitudes: solicitudes
    });
    
    mostrarResultado('resultado_tpr', resultado, 'TPR - Tiempo Promedio de Respuesta');
}

// ISO 25010 - Uso de Recursos
async function calcularUso() {
    const utilizado = parseFloat(document.getElementById('uso_utilizado').value);
    const total = parseFloat(document.getElementById('uso_total').value);
    
    if (!utilizado || !total) {
        mostrarError('resultado_uso', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('uso', {
        recurso_utilizado: utilizado,
        recurso_total: total
    });
    
    mostrarResultado('resultado_uso', resultado, 'Uso de Recursos');
}

// ISO 25010 - VC
async function calcularVC() {
    const criticas = parseFloat(document.getElementById('vc_criticas').value);
    const total = parseFloat(document.getElementById('vc_total').value);
    
    if (criticas === '' || total === '') {
        mostrarError('resultado_vc', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('vc', {
        vulnerabilidades_criticas: criticas,
        total_vulnerabilidades: total
    });
    
    mostrarResultado('resultado_vc', resultado, 'VC - Índice de Vulnerabilidad Crítica');
}

// ISO 25010 - CC
async function calcularCC() {
    const aristas = parseFloat(document.getElementById('cc_aristas').value);
    const nodos = parseFloat(document.getElementById('cc_nodos').value);
    const componentes = parseFloat(document.getElementById('cc_componentes').value) || 1;
    
    if (aristas === '' || nodos === '') {
        mostrarError('resultado_cc', 'Por favor complete todos los campos obligatorios');
        return;
    }
    
    const resultado = await calcularMetrica('cc', {
        aristas: aristas,
        nodos: nodos,
        componentes: componentes
    });
    
    mostrarResultado('resultado_cc', resultado, 'CC - Complejidad Ciclomática');
}

// ISO 25010 - IM
async function calcularIM() {
    const soportadas = parseFloat(document.getElementById('im_soportadas').value);
    const objetivo = parseFloat(document.getElementById('im_objetivo').value);
    
    if (soportadas === '' || !objetivo) {
        mostrarError('resultado_im', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('im', {
        plataformas_soportadas: soportadas,
        plataformas_objetivo: objetivo
    });
    
    mostrarResultado('resultado_im', resultado, 'IM - Índice Multiplataforma');
}

// ==================== FUNCIONES ISO 25022 - EFECTIVIDAD EN USO ====================

// ISO 25022 - TC (Completitud de Tarea)
async function calcularTC() {
    const completadas = parseFloat(document.getElementById('tc_completadas').value);
    const intentadas = parseFloat(document.getElementById('tc_intentadas').value);
    
    if (completadas === '' || !intentadas) {
        mostrarError('resultado_tc', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('tc', {
        tareas_completadas: completadas,
        tareas_intentadas: intentadas
    });
    
    mostrarResultado('resultado_tc', resultado, 'TC - Completitud de Tarea');
}

// ISO 25022 - TE (Efectividad de Tarea)
async function calcularTE() {
    const alcanzados = parseFloat(document.getElementById('te_alcanzados').value);
    const totales = parseFloat(document.getElementById('te_totales').value);
    
    if (alcanzados === '' || !totales) {
        mostrarError('resultado_te', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('te', {
        objetivos_alcanzados: alcanzados,
        objetivos_totales: totales
    });
    
    mostrarResultado('resultado_te', resultado, 'TE - Efectividad de Tarea');
}

// ISO 25022 - FE (Frecuencia de Errores)
async function calcularFE() {
    const errores = parseFloat(document.getElementById('fe_errores').value);
    const interacciones = parseFloat(document.getElementById('fe_interacciones').value);
    
    if (errores === '' || !interacciones) {
        mostrarError('resultado_fe', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('fe', {
        errores_usuario: errores,
        total_interacciones: interacciones
    });
    
    mostrarResultado('resultado_fe', resultado, 'FE - Frecuencia de Errores');
}

// ==================== FUNCIONES ISO 25022 - EFICIENCIA EN USO ====================

// ISO 25022 - TT (Tiempo de Tarea)
async function calcularTT() {
    const promedio = parseFloat(document.getElementById('tt_promedio').value);
    const objetivo = parseFloat(document.getElementById('tt_objetivo').value);
    
    if (promedio === '' || !objetivo) {
        mostrarError('resultado_tt', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('tt', {
        tiempo_promedio_tarea: promedio,
        tiempo_objetivo: objetivo
    });
    
    mostrarResultado('resultado_tt', resultado, 'TT - Tiempo de Tarea');
}

// ISO 25022 - ET (Eficiencia de Tarea)
async function calcularET() {
    const completadas = parseFloat(document.getElementById('et_completadas').value);
    const tiempo = parseFloat(document.getElementById('et_tiempo').value);
    
    if (completadas === '' || !tiempo) {
        mostrarError('resultado_et', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('et', {
        tareas_completadas: completadas,
        tiempo_total: tiempo
    });
    
    mostrarResultado('resultado_et', resultado, 'ET - Eficiencia de Tarea');
}

// ISO 25022 - PE (Productividad Económica)
async function calcularPE() {
    const valor = parseFloat(document.getElementById('pe_valor').value);
    const costo = parseFloat(document.getElementById('pe_costo').value);
    
    if (valor === '' || !costo) {
        mostrarError('resultado_pe', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('pe', {
        valor_producido: valor,
        costo_operacion: costo
    });
    
    mostrarResultado('resultado_pe', resultado, 'PE - Productividad Económica');
}

// ==================== FUNCIONES ISO 25022 - SATISFACCIÓN ====================

// ISO 25022 - ES (Escala de Satisfacción)
async function calcularES() {
    const puntuacion = parseFloat(document.getElementById('es_puntuacion').value);
    const maxima = parseFloat(document.getElementById('es_maxima').value);
    
    if (puntuacion === '' || !maxima) {
        mostrarError('resultado_es', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('es', {
        puntuacion_satisfaccion: puntuacion,
        puntuacion_maxima: maxima
    });
    
    mostrarResultado('resultado_es', resultado, 'ES - Escala de Satisfacción');
}

// ISO 25022 - UD (Uso Discrecional)
async function calcularUD() {
    const continuos = parseFloat(document.getElementById('ud_continuos').value);
    const totales = parseFloat(document.getElementById('ud_totales').value);
    
    if (continuos === '' || !totales) {
        mostrarError('resultado_ud', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('ud', {
        usuarios_continuos: continuos,
        usuarios_totales: totales
    });
    
    mostrarResultado('resultado_ud', resultado, 'UD - Uso Discrecional');
}

// ISO 25022 - AG (Agradabilidad)
async function calcularAG() {
    const positivas = parseFloat(document.getElementById('ag_positivas').value);
    const totales = parseFloat(document.getElementById('ag_totales').value);
    
    if (positivas === '' || totales === '') {
        mostrarError('resultado_ag', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('ag', {
        valoraciones_positivas: positivas,
        valoraciones_totales: totales
    });
    
    mostrarResultado('resultado_ag', resultado, 'AG - Agradabilidad');
}

// ==================== FUNCIONES ISO 25022 - AUSENCIA DE RIESGO ====================

// ISO 25022 - RSS (Riesgo de Salud y Seguridad)
async function calcularRSS() {
    const incidentes = parseFloat(document.getElementById('rss_incidentes').value);
    const usuarios = parseFloat(document.getElementById('rss_usuarios').value);
    
    if (incidentes === '' || !usuarios) {
        mostrarError('resultado_rss', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('rss', {
        incidentes_salud: incidentes,
        total_usuarios: usuarios
    });
    
    mostrarResultado('resultado_rss', resultado, 'RSS - Riesgo de Salud y Seguridad');
}

// ISO 25022 - MRE (Mitigación de Riesgo Económico)
async function calcularMRE() {
    const evitadas = parseFloat(document.getElementById('mre_evitadas').value);
    const potenciales = parseFloat(document.getElementById('mre_potenciales').value);
    
    if (evitadas === '' || !potenciales) {
        mostrarError('resultado_mre', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('mre', {
        perdidas_evitadas: evitadas,
        perdidas_potenciales: potenciales
    });
    
    mostrarResultado('resultado_mre', resultado, 'MRE - Mitigación de Riesgo Económico');
}

// ISO 25022 - RA (Riesgo Ambiental)
async function calcularRA() {
    const impacto = parseFloat(document.getElementById('ra_impacto').value);
    const maximo = parseFloat(document.getElementById('ra_maximo').value);
    
    if (impacto === '' || !maximo) {
        mostrarError('resultado_ra', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('ra', {
        impacto_ambiental: impacto,
        impacto_maximo: maximo
    });
    
    mostrarResultado('resultado_ra', resultado, 'RA - Riesgo Ambiental');
}

// ==================== FUNCIONES ISO 25022 - COBERTURA DE CONTEXTO ====================

// ISO 25022 - CC Contexto (Completitud de Contexto)
async function calcularCCContexto() {
    const soportados = parseFloat(document.getElementById('cc_soportados').value);
    const identificados = parseFloat(document.getElementById('cc_identificados').value);
    
    if (soportados === '' || !identificados) {
        mostrarError('resultado_cc_ctx', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('cc_ctx', {
        contextos_soportados: soportados,
        contextos_identificados: identificados
    });
    
    mostrarResultado('resultado_cc_ctx', resultado, 'CC - Completitud de Contexto');
}

// ISO 25022 - FL (Flexibilidad)
async function calcularFL() {
    const posibles = parseFloat(document.getElementById('fl_posibles').value);
    const requeridas = parseFloat(document.getElementById('fl_requeridas').value);
    
    if (posibles === '' || !requeridas) {
        mostrarError('resultado_fl', 'Por favor complete todos los campos');
        return;
    }
    
    const resultado = await calcularMetrica('fl', {
        configuraciones_posibles: posibles,
        configuraciones_requeridas: requeridas
    });
    
    mostrarResultado('resultado_fl', resultado, 'FL - Flexibilidad');
}

// ==================== FUNCIONES AUXILIARES ====================

async function calcularMetrica(metrica, parametros) {
    try {
        const response = await fetch('/calcular', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                metrica: metrica,
                parametros: parametros
            })
        });
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        return data;
    } catch (error) {
        console.error('Error:', error);
        return { error: error.message };
    }
}

function mostrarResultado(elementId, resultado, titulo) {
    const elemento = document.getElementById(elementId);
    
    if (resultado.error) {
        mostrarError(elementId, resultado.error);
        return;
    }
    
    // Determinar clase de estado y emoji del semáforo
    let estadoClass = 'info';
    let semaforoEmoji = '🔵';
    let semaforoTexto = 'NORMAL';
    const estado = resultado.estado.toLowerCase();
    
    if (estado.includes('excelente') || estado.includes('óptimo') || estado.includes('perfecto') || 
        estado.includes('sin riesgo') || estado.includes('muy satisfecho') || estado.includes('excelente retención') ||
        estado.includes('muy agradable') || estado.includes('excelente protección') || estado.includes('bajo impacto') ||
        estado.includes('cobertura completa') || estado.includes('muy flexible') || estado.includes('seguro') ||
        estado.includes('limpio') || estado.includes('bajo')) {
        estadoClass = 'success';
        semaforoEmoji = '🟢';
        semaforoTexto = 'EXCELENTE';
    } else if (estado.includes('aceptable') || estado.includes('bueno') || estado.includes('moderado') ||
               estado.includes('normal') || estado.includes('neutral') || estado.includes('satisfecho') ||
               estado.includes('agradable') || estado.includes('flexible') || estado.includes('buena')) {
        estadoClass = 'info';
        semaforoEmoji = '🔵';
        semaforoTexto = 'ACEPTABLE';
    } else if (estado.includes('mejora') || estado.includes('advertencia') || estado.includes('alto') ||
               estado.includes('complejo') || estado.includes('lento') || estado.includes('alerta') ||
               estado.includes('poco') || estado.includes('limitada') || estado.includes('media')) {
        estadoClass = 'warning';
        semaforoEmoji = '🟡';
        semaforoTexto = 'REQUIERE ATENCIÓN';
    } else if (estado.includes('crítico') || estado.includes('inaceptable') || estado.includes('muy alto') ||
               estado.includes('en riesgo') || estado.includes('muy complejo') || estado.includes('deficiente') ||
               estado.includes('problemático') || estado.includes('negativo') || estado.includes('insatisfecho') ||
               estado.includes('baja retención') || estado.includes('rígido')) {
        estadoClass = 'danger';
        semaforoEmoji = '🔴';
        semaforoTexto = 'CRÍTICO';
    }
    
    // Seleccionar icono según el tipo de métrica
    let icono = 'fa-chart-line';
    if (titulo.includes('ICP') || titulo.includes('Procesos')) icono = 'fa-clipboard-check';
    else if (titulo.includes('NC') || titulo.includes('Conformidad')) icono = 'fa-exclamation-triangle';
    else if (titulo.includes('Eficiencia')) icono = 'fa-bolt';
    else if (titulo.includes('Efectividad')) icono = 'fa-bullseye';
    else if (titulo.includes('MTBF') || titulo.includes('Fiabilidad')) icono = 'fa-shield-alt';
    else if (titulo.includes('TPR') || titulo.includes('Respuesta')) icono = 'fa-clock';
    else if (titulo.includes('Recursos')) icono = 'fa-microchip';
    else if (titulo.includes('Vulnerabilidad') || titulo.includes('Seguridad')) icono = 'fa-lock';
    else if (titulo.includes('Complejidad')) icono = 'fa-project-diagram';
    else if (titulo.includes('Portabilidad') || titulo.includes('Multiplataforma')) icono = 'fa-laptop-code';
    else if (titulo.includes('Satisfacción')) icono = 'fa-smile';
    else if (titulo.includes('Riesgo')) icono = 'fa-exclamation-circle';
    
    let mensaje = resultado.mensaje ? `<p class="mensaje-adicional"><i class="fas fa-info-circle"></i> ${resultado.mensaje}</p>` : '';
    let riesgo = resultado.riesgo ? `<p class="riesgo-info"><i class="fas fa-exclamation-triangle"></i> <strong>Nivel de Riesgo:</strong> ${resultado.riesgo}</p>` : '';
    
    elemento.innerHTML = `
        <div class="resultado ${estadoClass}">
            <div class="semaforo-badge ${estadoClass}">
                <span class="semaforo-emoji">${semaforoEmoji}</span>
                <span class="semaforo-texto">${semaforoTexto}</span>
            </div>
            <h3><i class="fas ${icono}"></i> ${titulo}</h3>
            <div class="valor-grande">
                <i class="fas fa-chart-bar"></i>
                <span>${resultado.valor}</span>
                <span class="unidad">${resultado.unidad || ''}</span>
            </div>
            <div class="estado">
                <i class="fas fa-check-circle"></i> ${resultado.estado}
            </div>
            ${riesgo}
            ${mensaje}
            <div class="formula">
                <i class="fas fa-calculator"></i> <strong>Fórmula:</strong> ${resultado.formula}
            </div>
        </div>
    `;
    
    // Animación de entrada
    elemento.classList.add('resultado');
    setTimeout(() => {
        elemento.style.animation = 'resultFadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }, 10);
}

function mostrarError(elementId, mensaje) {
    const elemento = document.getElementById(elementId);
    elemento.innerHTML = `
        <div class="resultado danger" style="animation: shake 0.5s;">
            <h3><i class="fas fa-exclamation-triangle"></i> Error de Validación</h3>
            <p style="font-size: 1.1rem; margin: 15px 0;">
                <i class="fas fa-times-circle"></i> ${mensaje}
            </p>
        </div>
    `;
}

// ==================== RESUMEN GENERAL ====================

async function generarResumenGeneral() {
    // Recopilar todos los datos de los formularios
    const datos = {};
    
    // ISO 29110
    const icp_realizadas = parseFloat(document.getElementById('icp_realizadas').value);
    const icp_planificadas = parseFloat(document.getElementById('icp_planificadas').value);
    if (icp_realizadas && icp_planificadas) {
        datos.actividades_realizadas = icp_realizadas;
        datos.actividades_planificadas = icp_planificadas;
    }
    
    // ISO 9001
    const nc_no_conformidades = parseFloat(document.getElementById('nc_no_conformidades').value);
    const nc_total_procesos = parseFloat(document.getElementById('nc_total_procesos').value);
    if (nc_no_conformidades >= 0 && nc_total_procesos) {
        datos.no_conformidades = nc_no_conformidades;
        datos.total_procesos = nc_total_procesos;
    }
    
    // ISO 9241 - Eficiencia
    const ef_tareas = parseFloat(document.getElementById('ef_tareas').value);
    const ef_tiempo = parseFloat(document.getElementById('ef_tiempo').value);
    if (ef_tareas && ef_tiempo) {
        datos.tareas_completadas = ef_tareas;
        datos.tiempo_empleado = ef_tiempo;
    }
    
    // ISO 9241 - Efectividad
    const ec_correctas = parseFloat(document.getElementById('ec_correctas').value);
    const ec_totales = parseFloat(document.getElementById('ec_totales').value);
    if (ec_correctas >= 0 && ec_totales) {
        datos.tareas_correctas = ec_correctas;
        datos.tareas_totales = ec_totales;
    }
    
    // MTBF
    const mtbf_tiempo = parseFloat(document.getElementById('mtbf_tiempo').value);
    const mtbf_fallos = parseFloat(document.getElementById('mtbf_fallos').value);
    if (mtbf_tiempo && mtbf_fallos >= 0) {
        datos.tiempo_total_operacion = mtbf_tiempo;
        datos.numero_fallos = mtbf_fallos;
    }
    
    // TPR
    const tpr_suma = parseFloat(document.getElementById('tpr_suma').value);
    const tpr_solicitudes = parseFloat(document.getElementById('tpr_solicitudes').value);
    if (tpr_suma && tpr_solicitudes) {
        datos.suma_tiempos_respuesta = tpr_suma;
        datos.numero_solicitudes = tpr_solicitudes;
    }
    
    // Uso de Recursos
    const uso_utilizado = parseFloat(document.getElementById('uso_utilizado').value);
    const uso_total = parseFloat(document.getElementById('uso_total').value);
    if (uso_utilizado && uso_total) {
        datos.recurso_utilizado = uso_utilizado;
        datos.recurso_total = uso_total;
    }
    
    // VC
    const vc_criticas = parseFloat(document.getElementById('vc_criticas').value);
    const vc_total = parseFloat(document.getElementById('vc_total').value);
    if (vc_criticas >= 0 && vc_total >= 0) {
        datos.vulnerabilidades_criticas = vc_criticas;
        datos.total_vulnerabilidades = vc_total;
    }
    
    // CC
    const cc_aristas = parseFloat(document.getElementById('cc_aristas').value);
    const cc_nodos = parseFloat(document.getElementById('cc_nodos').value);
    const cc_componentes = parseFloat(document.getElementById('cc_componentes').value) || 1;
    if (cc_aristas >= 0 && cc_nodos >= 0) {
        datos.aristas = cc_aristas;
        datos.nodos = cc_nodos;
        datos.componentes = cc_componentes;
    }
    
    // IM
    const im_soportadas = parseFloat(document.getElementById('im_soportadas').value);
    const im_objetivo = parseFloat(document.getElementById('im_objetivo').value);
    if (im_soportadas >= 0 && im_objetivo) {
        datos.plataformas_soportadas = im_soportadas;
        datos.plataformas_objetivo = im_objetivo;
    }
    
    // ==================== ISO 25022 - EFECTIVIDAD EN USO ====================
    
    // TC - Completitud de Tarea
    const tc_completadas = parseFloat(document.getElementById('tc_completadas').value);
    const tc_intentadas = parseFloat(document.getElementById('tc_intentadas').value);
    if (tc_completadas >= 0 && tc_intentadas) {
        datos.tareas_completadas_iso25022 = tc_completadas;
        datos.tareas_intentadas = tc_intentadas;
    }
    
    // TE - Efectividad de Tarea
    const te_alcanzados = parseFloat(document.getElementById('te_alcanzados').value);
    const te_totales = parseFloat(document.getElementById('te_totales').value);
    if (te_alcanzados >= 0 && te_totales) {
        datos.objetivos_alcanzados = te_alcanzados;
        datos.objetivos_totales = te_totales;
    }
    
    // FE - Frecuencia de Errores
    const fe_errores = parseFloat(document.getElementById('fe_errores').value);
    const fe_interacciones = parseFloat(document.getElementById('fe_interacciones').value);
    if (fe_errores >= 0 && fe_interacciones) {
        datos.errores_usuario = fe_errores;
        datos.total_interacciones = fe_interacciones;
    }
    
    // ==================== ISO 25022 - EFICIENCIA EN USO ====================
    
    // TT - Tiempo de Tarea
    const tt_promedio = parseFloat(document.getElementById('tt_promedio').value);
    const tt_objetivo = parseFloat(document.getElementById('tt_objetivo').value);
    if (tt_promedio >= 0 && tt_objetivo) {
        datos.tiempo_promedio_tarea = tt_promedio;
        datos.tiempo_objetivo = tt_objetivo;
    }
    
    // ET - Eficiencia de Tarea
    const et_completadas = parseFloat(document.getElementById('et_completadas').value);
    const et_tiempo = parseFloat(document.getElementById('et_tiempo').value);
    if (et_completadas >= 0 && et_tiempo) {
        datos.tareas_completadas_et = et_completadas;
        datos.tiempo_total = et_tiempo;
    }
    
    // PE - Productividad Económica
    const pe_valor = parseFloat(document.getElementById('pe_valor').value);
    const pe_costo = parseFloat(document.getElementById('pe_costo').value);
    if (pe_valor >= 0 && pe_costo) {
        datos.valor_producido = pe_valor;
        datos.costo_operacion = pe_costo;
    }
    
    // ==================== ISO 25022 - SATISFACCIÓN ====================
    
    // ES - Escala de Satisfacción
    const es_puntuacion = parseFloat(document.getElementById('es_puntuacion').value);
    const es_maxima = parseFloat(document.getElementById('es_maxima').value);
    if (es_puntuacion >= 0 && es_maxima) {
        datos.puntuacion_satisfaccion = es_puntuacion;
        datos.puntuacion_maxima = es_maxima;
    }
    
    // UD - Uso Discrecional
    const ud_continuos = parseFloat(document.getElementById('ud_continuos').value);
    const ud_totales = parseFloat(document.getElementById('ud_totales').value);
    if (ud_continuos >= 0 && ud_totales) {
        datos.usuarios_continuos = ud_continuos;
        datos.usuarios_totales = ud_totales;
    }
    
    // AG - Agradabilidad
    const ag_positivas = parseFloat(document.getElementById('ag_positivas').value);
    const ag_totales = parseFloat(document.getElementById('ag_totales').value);
    if (ag_positivas >= 0 && ag_totales) {
        datos.valoraciones_positivas = ag_positivas;
        datos.valoraciones_totales = ag_totales;
    }
    
    // ==================== ISO 25022 - AUSENCIA DE RIESGO ====================
    
    // RSS - Riesgo de Salud y Seguridad
    const rss_incidentes = parseFloat(document.getElementById('rss_incidentes').value);
    const rss_usuarios = parseFloat(document.getElementById('rss_usuarios').value);
    if (rss_incidentes >= 0 && rss_usuarios) {
        datos.incidentes_salud = rss_incidentes;
        datos.total_usuarios_riesgo = rss_usuarios;
    }
    
    // MRE - Mitigación de Riesgo Económico
    const mre_evitadas = parseFloat(document.getElementById('mre_evitadas').value);
    const mre_potenciales = parseFloat(document.getElementById('mre_potenciales').value);
    if (mre_evitadas >= 0 && mre_potenciales) {
        datos.perdidas_evitadas = mre_evitadas;
        datos.perdidas_potenciales = mre_potenciales;
    }
    
    // RA - Riesgo Ambiental
    const ra_impacto = parseFloat(document.getElementById('ra_impacto').value);
    const ra_maximo = parseFloat(document.getElementById('ra_maximo').value);
    if (ra_impacto >= 0 && ra_maximo) {
        datos.impacto_ambiental = ra_impacto;
        datos.impacto_maximo = ra_maximo;
    }
    
    // ==================== ISO 25022 - COBERTURA DE CONTEXTO ====================
    
    // CC Contexto - Completitud de Contexto
    const cc_soportados = parseFloat(document.getElementById('cc_soportados').value);
    const cc_identificados = parseFloat(document.getElementById('cc_identificados').value);
    if (cc_soportados >= 0 && cc_identificados) {
        datos.contextos_soportados = cc_soportados;
        datos.contextos_identificados = cc_identificados;
    }
    
    // FL - Flexibilidad
    const fl_posibles = parseFloat(document.getElementById('fl_posibles').value);
    const fl_requeridas = parseFloat(document.getElementById('fl_requeridas').value);
    if (fl_posibles >= 0 && fl_requeridas) {
        datos.configuraciones_posibles = fl_posibles;
        datos.configuraciones_requeridas = fl_requeridas;
    }
    
    // Verificar si hay datos
    if (Object.keys(datos).length === 0) {
        mostrarError('resultado_resumen', 'Por favor, completa al menos una métrica en las pestañas anteriores');
        return;
    }
    
    try {
        const response = await fetch('/calcular_todo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });
        
        const resultados = await response.json();
        
        if (resultados.error) {
            mostrarError('resultado_resumen', resultados.error);
            return;
        }
        
        mostrarResumenGeneral(resultados);
    } catch (error) {
        console.error('Error:', error);
        mostrarError('resultado_resumen', 'Error al generar el análisis');
    }
}

function mostrarResumenGeneral(resultados) {
    const elemento = document.getElementById('resultado_resumen');
    
    // Mapeo de métricas con prioridad de criticidad
    const metricasData = [];
    
    const metricasConfig = [
        { key: 'icp', nombre: 'ICP', norma: 'ISO 29110', descripcion: 'Cumplimiento de Procesos', icon: 'fa-clipboard-check' },
        { key: 'nc', nombre: 'NC', norma: 'ISO 9001', descripcion: 'No Conformidades', icon: 'fa-exclamation-triangle' },
        { key: 'mtbf', nombre: 'MTBF', norma: 'ISO 25010', descripcion: 'Fiabilidad', icon: 'fa-shield-alt' },
        { key: 'tpr', nombre: 'TPR', norma: 'ISO 25010', descripcion: 'Tiempo de Respuesta', icon: 'fa-clock' },
        { key: 'uso', nombre: 'Uso de Recursos', norma: 'ISO 25010', descripcion: 'Eficiencia', icon: 'fa-microchip' },
        { key: 'vc', nombre: 'VC', norma: 'ISO 25010', descripcion: 'Vulnerabilidades', icon: 'fa-lock' },
        { key: 'cc', nombre: 'CC', norma: 'ISO 25010', descripcion: 'Complejidad Ciclomática', icon: 'fa-project-diagram' },
        { key: 'eficiencia', nombre: 'Eficiencia', norma: 'ISO 9241', descripcion: 'Productividad', icon: 'fa-bolt' },
        { key: 'efectividad', nombre: 'Efectividad', norma: 'ISO 9241', descripcion: 'Tasa de Éxito', icon: 'fa-bullseye' },
        { key: 'im', nombre: 'IM', norma: 'ISO 25010', descripcion: 'Portabilidad', icon: 'fa-laptop-code' },
        // ISO 25022
        { key: 'tc', nombre: 'TC', norma: 'ISO 25022', descripcion: 'Completitud de Tarea', icon: 'fa-tasks' },
        { key: 'te', nombre: 'TE', norma: 'ISO 25022', descripcion: 'Efectividad de Tarea', icon: 'fa-check-circle' },
        { key: 'fe', nombre: 'FE', norma: 'ISO 25022', descripcion: 'Frecuencia de Errores', icon: 'fa-bug' },
        { key: 'tt', nombre: 'TT', norma: 'ISO 25022', descripcion: 'Tiempo de Tarea', icon: 'fa-stopwatch' },
        { key: 'et', nombre: 'ET', norma: 'ISO 25022', descripcion: 'Eficiencia de Tarea', icon: 'fa-rocket' },
        { key: 'pe', nombre: 'PE', norma: 'ISO 25022', descripcion: 'Productividad Económica', icon: 'fa-dollar-sign' },
        { key: 'es', nombre: 'ES', norma: 'ISO 25022', descripcion: 'Escala de Satisfacción', icon: 'fa-smile' },
        { key: 'ud', nombre: 'UD', norma: 'ISO 25022', descripcion: 'Uso Discrecional', icon: 'fa-user-check' },
        { key: 'ag', nombre: 'AG', norma: 'ISO 25022', descripcion: 'Agradabilidad', icon: 'fa-heart' },
        { key: 'rss', nombre: 'RSS', norma: 'ISO 25022', descripcion: 'Riesgo Salud/Seguridad', icon: 'fa-heartbeat' },
        { key: 'mre', nombre: 'MRE', norma: 'ISO 25022', descripcion: 'Mitigación Riesgo Económico', icon: 'fa-shield-alt' },
        { key: 'ra', nombre: 'RA', norma: 'ISO 25022', descripcion: 'Riesgo Ambiental', icon: 'fa-leaf' },
        { key: 'cc_ctx', nombre: 'CC Contexto', norma: 'ISO 25022', descripcion: 'Completitud de Contexto', icon: 'fa-globe' },
        { key: 'fl', nombre: 'FL', norma: 'ISO 25022', descripcion: 'Flexibilidad', icon: 'fa-sliders-h' }
    ];
    
    // Asignar prioridad según el estado
    const prioridades = {
        'CRÍTICO': 1, 'EN RIESGO': 1, 'ALERTA': 2, 'MEJORABLE': 2, 'LENTO': 2, 'COMPLEJO': 3,
        'MUY COMPLEJO': 1, 'ACEPTABLE': 4, 'NORMAL': 4, 'BUENO': 5, 'MODERADO': 4,
        'BAJO RIESGO': 5, 'CÓDIGO LIMPIO': 6, 'LIMPIO': 6, 'EXCELENTE': 7, 'OPTIMIZADO': 7,
        'ÓPTIMO': 7, 'SEGURO': 7, 'PERFECTO': 8, 'COMPLETAMENTE PORTABLE': 7,
        'BUENA PORTABILIDAD': 5, 'PORTABILIDAD LIMITADA': 3, 'BAJA PORTABILIDAD': 2,
        'DEFICIENTE': 1, 'PROBLEMÁTICO': 2, 'BAJO': 2, 'ROI NEGATIVO': 1, 'ROI POSITIVO': 4,
        'BUEN ROI': 5, 'EXCELENTE ROI': 7, 'NEUTRAL': 3, 'SATISFECHO': 5, 'MUY SATISFECHO': 7,
        'INSATISFECHO': 1, 'RETENCIÓN MEDIA': 3, 'BUENA RETENCIÓN': 5, 'EXCELENTE RETENCIÓN': 7,
        'BAJA RETENCIÓN': 2, 'AGRADABLE': 5, 'MUY AGRADABLE': 7, 'POCO AGRADABLE': 2,
        'SIN RIESGOS': 8, 'RIESGO MUY BAJO': 7, 'RIESGO BAJO': 5, 'RIESGO ALTO': 1,
        'PROTECCIÓN MODERADA': 4, 'BUENA PROTECCIÓN': 5, 'EXCELENTE PROTECCIÓN': 7,
        'PROTECCIÓN BAJA': 2, 'BAJO IMPACTO': 7, 'IMPACTO MODERADO': 5, 'IMPACTO ALTO': 2,
        'IMPACTO CRÍTICO': 1, 'COBERTURA COMPLETA': 7, 'BUENA COBERTURA': 5,
        'COBERTURA PARCIAL': 3, 'COBERTURA LIMITADA': 2, 'MUY FLEXIBLE': 7, 'FLEXIBLE': 5,
        'POCO FLEXIBLE': 3, 'RÍGIDO': 2
    };
    
    metricasConfig.forEach(config => {
        if (resultados[config.key]) {
            const r = resultados[config.key];
            metricasData.push({
                ...config,
                resultado: r,
                prioridad: prioridades[r.estado] || 5
            });
        }
    });
    
    // Ordenar por prioridad (menor número = más crítico)
    metricasData.sort((a, b) => a.prioridad - b.prioridad);
    
    let html = '<div class="resumen-moderno">';
    
    // Header del resumen
    html += `
        <div class="resumen-header">
            <h3><i class="fas fa-chart-pie"></i> Análisis Integral de Calidad de Software</h3>
            <p class="resumen-subtitle">Evaluación completa basada en estándares ISO</p>
        </div>
    `;
    
    // Estadísticas generales
    const criticas = metricasData.filter(m => m.prioridad <= 2).length;
    const alertas = metricasData.filter(m => m.prioridad === 3 || m.prioridad === 4).length;
    const buenas = metricasData.filter(m => m.prioridad >= 5).length;
    
    html += '<div class="resumen-grid">';
    html += `
        <div class="metrica-card hover-lift" style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%); color: white;">
            <h4><i class="fas fa-exclamation-circle"></i> Métricas Críticas</h4>
            <div class="valor"><span style="font-size: 3.5rem; font-weight: 900;">${criticas}</span></div>
            <p style="opacity: 0.9; margin-top: 10px;">Requieren atención inmediata</p>
        </div>
        <div class="metrica-card hover-lift" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); color: #744210;">
            <h4><i class="fas fa-exclamation-triangle"></i> En Alerta</h4>
            <div class="valor"><span style="font-size: 3.5rem; font-weight: 900;">${alertas}</span></div>
            <p style="opacity: 0.8; margin-top: 10px;">Necesitan mejoras planificadas</p>
        </div>
        <div class="metrica-card hover-lift" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white;">
            <h4><i class="fas fa-check-circle"></i> Estado Óptimo</h4>
            <div class="valor"><span style="font-size: 3.5rem; font-weight: 900;">${buenas}</span></div>
            <p style="opacity: 0.9; margin-top: 10px;">Funcionando correctamente</p>
        </div>
    `;
    html += '</div>';
    
    // Estado global con diseño moderno
    let estadoGlobal = '';
    let colorGlobal = '';
    let iconoGlobal = '';
    if (criticas > 0) {
        estadoGlobal = 'CRÍTICO - Requiere Atención Inmediata';
        colorGlobal = '#ef4444';
        iconoGlobal = 'fa-times-circle';
    } else if (alertas > buenas) {
        estadoGlobal = 'EN ALERTA - Necesita Mejoras';
        colorGlobal = '#f59e0b';
        iconoGlobal = 'fa-exclamation-triangle';
    } else if (buenas > alertas) {
        estadoGlobal = 'EXCELENTE - Sistema en Óptimas Condiciones';
        colorGlobal = '#10b981';
        iconoGlobal = 'fa-check-circle';
    } else {
        estadoGlobal = 'ACEPTABLE - Mejorable';
        colorGlobal = '#06b6d4';
        iconoGlobal = 'fa-info-circle';
    }
    
    html += `
        <div class="estado-global-moderno" style="border-left: 6px solid ${colorGlobal}; background: linear-gradient(135deg, ${colorGlobal}10 0%, ${colorGlobal}05 100%);">
            <div class="estado-icon" style="color: ${colorGlobal};">
                <i class="fas ${iconoGlobal}"></i>
            </div>
            <div class="estado-content">
                <h4 style="color: ${colorGlobal}; margin: 0 0 10px 0;">
                    <i class="fas fa-heartbeat"></i> Estado Global del Sistema
                </h4>
                <p style="color: ${colorGlobal}; font-size: 1.8rem; font-weight: 800; margin: 0;">
                    ${estadoGlobal}
                </p>
                <p style="margin-top: 10px; color: var(--text-secondary);">
                    <i class="fas fa-chart-bar"></i> Total de métricas evaluadas: <strong>${metricasData.length}</strong>
                </p>
            </div>
        </div>
    `;
    
    // Métricas detalladas con diseño moderno
    html += `
        <div class="metricas-detalle-header">
            <h4><i class="fas fa-list-ul"></i> Métricas Detalladas (Ordenadas por Criticidad)</h4>
        </div>
        <div class="resumen-grid">
    `;
    
    metricasData.forEach((metrica, index) => {
        const r = metrica.resultado;
        let cardClass = '';
        if (metrica.prioridad <= 2) cardClass = 'card-critico';
        else if (metrica.prioridad <= 4) cardClass = 'card-alerta';
        else cardClass = 'card-bueno';
        
        html += `
            <div class="metrica-card metrica-detalle hover-lift ${cardClass}" style="animation-delay: ${index * 0.05}s; animation: cardFadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) both;">
                <div class="metrica-icono" style="color: ${r.color};">
                    <i class="fas ${metrica.icon}"></i>
                </div>
                <h4 style="margin: 15px 0 5px 0;">
                    <span style="color: ${r.color}; font-weight: 800;">${metrica.nombre}</span>
                    <span class="badge" style="background: ${r.color}20; color: ${r.color}; font-size: 0.7rem; padding: 4px 10px; border-radius: 20px; margin-left: 8px;">
                        ${metrica.norma}
                    </span>
                </h4>
                <p style="color: var(--text-light); font-size: 0.85rem; margin-bottom: 15px;">${metrica.descripcion}</p>
                <div class="valor" style="color: ${r.color};">
                    <span style="font-size: 2.5rem; font-weight: 800;">${r.valor}</span>
                    <span class="unidad" style="font-size: 1.2rem; opacity: 0.8;">${r.unidad || ''}</span>
                </div>
                <div class="estado" style="background: ${r.color}; color: white; padding: 8px 16px; border-radius: 50px; font-size: 0.85rem; font-weight: 700; text-align: center; margin-top: 15px;">
                    <i class="fas fa-check"></i> ${r.estado}
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    
    // Recomendaciones con diseño moderno
    html += `
        <div class="recomendaciones-modernas">
            <h4><i class="fas fa-lightbulb"></i> Recomendaciones Estratégicas</h4>
            <div class="recomendaciones-grid">
    `;
    
    const metricasCriticas = metricasData.filter(m => m.prioridad <= 2);
    if (metricasCriticas.length > 0) {
        html += `
            <div class="recomendacion-card critico">
                <i class="fas fa-fire"></i>
                <h5>Prioridad Alta</h5>
                <p>Atender inmediatamente:</p>
                <ul>${metricasCriticas.map(m => `<li><strong>${m.nombre}</strong> - ${m.descripcion}</li>`).join('')}</ul>
            </div>
        `;
    }
    
    const metricasAlerta = metricasData.filter(m => m.prioridad === 3 || m.prioridad === 4);
    if (metricasAlerta.length > 0) {
        html += `
            <div class="recomendacion-card alerta">
                <i class="fas fa-clipboard-list"></i>
                <h5>Prioridad Media</h5>
                <p>Planificar mejoras en:</p>
                <ul>${metricasAlerta.map(m => `<li><strong>${m.nombre}</strong> - ${m.descripcion}</li>`).join('')}</ul>
            </div>
        `;
    }
    
    const metricasBuenas = metricasData.filter(m => m.prioridad >= 5);
    if (metricasBuenas.length > 0) {
        html += `
            <div class="recomendacion-card bueno">
                <i class="fas fa-trophy"></i>
                <h5>Fortalezas</h5>
                <p>Mantener buen desempeño en:</p>
                <ul>${metricasBuenas.map(m => `<li><strong>${m.nombre}</strong> - ${m.descripcion}</li>`).join('')}</ul>
            </div>
        `;
    }
    
    html += '</div></div></div>';
    
    elemento.innerHTML = html;
    
    // Animación de entrada
    elemento.style.animation = 'tabFadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Generar gráficos
    generarGraficosResumen(metricasData, criticas, alertas, buenas, estadoGlobal, colorGlobal);
}

// ==================== GENERACIÓN DE GRÁFICOS ====================
let chartInstances = {};

function destroyChart(chartId) {
    if (chartInstances[chartId]) {
        chartInstances[chartId].destroy();
        delete chartInstances[chartId];
    }
}

function generarGraficosResumen(metricasData, criticas, alertas, buenas, estadoGlobal, colorGlobal) {
    const container = document.getElementById('graficos_container');
    container.style.display = 'block';
    
    // Gráfico de Estado General (Gauge/Medidor)
    destroyChart('chart_estado_general');
    const ctxGeneral = document.getElementById('chart_estado_general').getContext('2d');
    
    const totalMetricas = metricasData.length;
    const porcentajeBuenas = ((buenas / totalMetricas) * 100).toFixed(1);
    const porcentajeAlertas = ((alertas / totalMetricas) * 100).toFixed(1);
    const porcentajeCriticas = ((criticas / totalMetricas) * 100).toFixed(1);
    
    chartInstances['chart_estado_general'] = new Chart(ctxGeneral, {
        type: 'doughnut',
        data: {
            labels: [
                `Críticas (${criticas})`,
                `En Alerta (${alertas})`,
                `Óptimas (${buenas})`
            ],
            datasets: [{
                data: [criticas, alertas, buenas],
                backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
                borderWidth: 2,
                borderColor: '#fff',
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.8,
            layout: {
                padding: {
                    top: 10,
                    bottom: 10
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 12,
                        font: { size: 11, weight: '600' },
                        usePointStyle: true,
                        pointStyle: 'circle',
                        boxWidth: 8,
                        boxHeight: 8
                    }
                },
                title: {
                    display: true,
                    text: `${estadoGlobal}`,
                    font: { size: 14, weight: 'bold' },
                    padding: { top: 5, bottom: 15 },
                    color: colorGlobal
                },
                tooltip: {
                    padding: 8,
                    bodyFont: { size: 11 },
                    callbacks: {
                        label: function(context) {
                            const percentage = ((context.parsed / totalMetricas) * 100).toFixed(1);
                            return `${context.label}: ${percentage}%`;
                        }
                    }
                }
            },
            cutout: '70%',
            animation: {
                animateRotate: true,
                animateScale: true,
                duration: 1000
            }
        }
    });
    
    // Gráfico de Distribución por Criticidad (Barras)
    destroyChart('chart_criticidad');
    const ctxCrit = document.getElementById('chart_criticidad').getContext('2d');
    
    const labels = metricasData.map(m => m.nombre);
    const prioridades = metricasData.map(m => 9 - m.prioridad);
    const colores = metricasData.map(m => m.resultado.color);
    
    chartInstances['chart_criticidad'] = new Chart(ctxCrit, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Nivel de Criticidad',
                data: prioridades,
                backgroundColor: colores,
                borderRadius: 6,
                borderWidth: 0,
                barThickness: 20
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.2,
            indexAxis: 'y',
            layout: {
                padding: {
                    left: 5,
                    right: 10,
                    top: 5,
                    bottom: 5
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    padding: 8,
                    bodyFont: { size: 10 },
                    callbacks: {
                        label: function(context) {
                            const metrica = metricasData[context.dataIndex];
                            return `${metrica.resultado.estado}: ${metrica.resultado.valor} ${metrica.resultado.unidad || ''}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 8,
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: {
                        font: { size: 9 },
                        padding: 4
                    },
                    title: {
                        display: true,
                        text: 'Criticidad →',
                        font: { size: 10, weight: '600' },
                        padding: { top: 5, bottom: 0 }
                    }
                },
                y: {
                    grid: { display: false },
                    ticks: {
                        font: { size: 9 },
                        padding: 4
                    }
                }
            }
        }
    });
    
    // Gráfico Radar de Comparación
    destroyChart('chart_radar');
    const ctxRadar = document.getElementById('chart_radar').getContext('2d');
    
    const valoresNormalizados = metricasData.map(m => {
        const val = parseFloat(m.resultado.valor);
        if (m.key === 'icp' || m.key === 'efectividad' || m.key === 'im') {
            return val;
        } else if (m.key === 'nc' || m.key === 'vc') {
            return Math.max(0, 100 - val);
        } else if (m.key === 'mtbf') {
            return Math.min(val, 100);
        } else if (m.key === 'tpr') {
            return Math.max(0, 100 - Math.min(val / 10, 100));
        } else if (m.key === 'uso') {
            return val > 80 ? 100 - val : val;
        } else if (m.key === 'cc') {
            return Math.max(0, 100 - (val * 5));
        } else if (m.key === 'eficiencia') {
            return Math.min(val * 20, 100);
        }
        return 50;
    });
    
    chartInstances['chart_radar'] = new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Calidad',
                data: valoresNormalizados,
                backgroundColor: 'rgba(14, 165, 233, 0.15)',
                borderColor: '#0ea5e9',
                borderWidth: 2,
                pointBackgroundColor: colores,
                pointBorderColor: '#fff',
                pointBorderWidth: 1.5,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.5,
            layout: {
                padding: {
                    top: 5,
                    bottom: 5
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 25,
                        backdropColor: 'transparent',
                        font: { size: 8 },
                        display: false
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.08)'
                    },
                    pointLabels: {
                        font: { size: 9, weight: '600' },
                        color: '#0f172a',
                        padding: 4
                    },
                    angleLines: {
                        color: 'rgba(0,0,0,0.08)'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 8,
                        font: { size: 10, weight: '600' },
                        boxWidth: 8,
                        boxHeight: 8
                    }
                },
                tooltip: {
                    padding: 8,
                    bodyFont: { size: 10 },
                    callbacks: {
                        label: function(context) {
                            const metrica = metricasData[context.dataIndex];
                            return `${metrica.resultado.valor} ${metrica.resultado.unidad || ''} - ${metrica.resultado.estado}`;
                        }
                    }
                }
            }
        }
    });
}

// ==================== CASO DE ESTUDIO SIGB (LEGACY - Mantener para compatibilidad) ====================

async function cargarEjemploSIGB() {
    const datos = {
        // ISO 29110
        actividades_realizadas: 13,
        actividades_planificadas: 15,
        
        // ISO 9001
        no_conformidades: 1,
        total_procesos: 4,
        
        // Fiabilidad
        tiempo_total_operacion: 168,
        numero_fallos: 8,
        
        // Eficiencia
        suma_tiempos_respuesta: 5400,
        numero_solicitudes: 300,
        
        // Seguridad
        vulnerabilidades_criticas: 2,
        total_vulnerabilidades: 14,
        
        // Mantenibilidad
        aristas: 10,
        nodos: 8,
        componentes: 1,
        
        // Usabilidad
        tareas_correctas: 35,
        tareas_totales: 40,
        
        // Portabilidad
        plataformas_soportadas: 3,
        plataformas_objetivo: 4
    };
    
    try {
        const response = await fetch('/calcular_todo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });
        
        const resultados = await response.json();
        
        if (resultados.error) {
            mostrarError('resultado_ejemplo', resultados.error);
            return;
        }
        
        mostrarResultadosSIGB(resultados);
    } catch (error) {
        console.error('Error:', error);
        mostrarError('resultado_ejemplo', 'Error al cargar los datos del ejemplo');
    }
}

function mostrarResultadosSIGB(resultados) {
    const elemento = document.getElementById('resultado_ejemplo');
    
    let html = '<div class="resultados-sigb"><h3>📊 Resultados del Análisis SIGB</h3>';
    
    const metricas = [
        { key: 'icp', nombre: 'ICP (ISO 29110)', descripcion: 'Cumplimiento de Procesos' },
        { key: 'nc', nombre: 'NC (ISO 9001)', descripcion: 'No Conformidades' },
        { key: 'mtbf', nombre: 'MTBF', descripcion: 'Fiabilidad' },
        { key: 'tpr', nombre: 'TPR', descripcion: 'Tiempo de Respuesta' },
        { key: 'vc', nombre: 'VC', descripcion: 'Vulnerabilidades Críticas' },
        { key: 'cc', nombre: 'CC', descripcion: 'Complejidad Ciclomática' },
        { key: 'efectividad', nombre: 'Efectividad', descripcion: 'Tasa de Éxito' },
        { key: 'im', nombre: 'IM', descripcion: 'Portabilidad' }
    ];
    
    metricas.forEach(metrica => {
        if (resultados[metrica.key]) {
            const r = resultados[metrica.key];
            html += `
                <div class="metrica-sigb" style="border-left: 4px solid ${r.color}">
                    <div class="metrica-header">
                        <strong>${metrica.nombre}</strong>
                        <span class="metrica-descripcion">${metrica.descripcion}</span>
                    </div>
                    <div class="metrica-contenido">
                        <span class="metrica-valor" style="color: ${r.color}">
                            ${r.valor} ${r.unidad || ''}
                        </span>
                        <span class="metrica-estado" style="background-color: ${r.color}20; color: ${r.color}">
                            ${r.estado}
                        </span>
                    </div>
                </div>
            `;
        }
    });
    
    html += `
        <div class="conclusion-sigb">
            <h4>💡 Conclusión del Análisis</h4>
            <p><strong>Estado Global del Proyecto:</strong> <span style="color: #dc3545">EN RIESGO</span></p>
            <ul>
                <li><strong>Puntos Críticos:</strong> Fiabilidad (MTBF: 21 horas) y Seguridad (2 vulnerabilidades críticas)</li>
                <li><strong>Fortalezas:</strong> Rendimiento excelente (TPR: 18ms) y código limpio (CC: 7)</li>
                <li><strong>Recomendación:</strong> Priorizar corrección de fallos críticos y vulnerabilidades de seguridad</li>
            </ul>
        </div>
    `;
    
    html += '</div>';
    
    elemento.innerHTML = html;
    
    // Animación
    elemento.style.opacity = '0';
    setTimeout(() => {
        elemento.style.opacity = '1';
    }, 100);
}

// ==================== EFECTOS VISUALES ====================

document.addEventListener('DOMContentLoaded', function() {
    // Animación de entrada
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});
