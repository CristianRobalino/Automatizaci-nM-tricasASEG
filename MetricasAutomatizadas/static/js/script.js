// ==================== FUNCIONES DE PESTAÑAS ====================
function showTab(tabName) {
    // Ocultar todos los contenidos
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Desactivar todos los botones
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Mostrar el contenido seleccionado
    document.getElementById(tabName).classList.add('active');
    
    // Activar el botón correspondiente
    event.target.classList.add('active');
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
    
    let mensaje = resultado.mensaje ? `<p class="mensaje-adicional">${resultado.mensaje}</p>` : '';
    let riesgo = resultado.riesgo ? `<p><strong>Nivel de Riesgo:</strong> ${resultado.riesgo}</p>` : '';
    
    elemento.innerHTML = `
        <div class="resultado-card" style="border-left: 4px solid ${resultado.color}">
            <h3>${titulo}</h3>
            <div class="resultado-valor" style="color: ${resultado.color}">
                ${resultado.valor} ${resultado.unidad || ''}
            </div>
            <div class="resultado-estado" style="background-color: ${resultado.color}20; color: ${resultado.color}">
                ${resultado.estado}
            </div>
            ${riesgo}
            ${mensaje}
            <div class="formula">
                <strong>Fórmula:</strong> ${resultado.formula}
            </div>
        </div>
    `;
    
    // Animación
    elemento.style.opacity = '0';
    setTimeout(() => {
        elemento.style.opacity = '1';
    }, 100);
}

function mostrarError(elementId, mensaje) {
    const elemento = document.getElementById(elementId);
    elemento.innerHTML = `
        <div class="error-card">
            <strong>⚠️ Error:</strong> ${mensaje}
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
        { key: 'icp', nombre: 'ICP', norma: 'ISO 29110', descripcion: 'Cumplimiento de Procesos' },
        { key: 'nc', nombre: 'NC', norma: 'ISO 9001', descripcion: 'No Conformidades' },
        { key: 'mtbf', nombre: 'MTBF', norma: 'ISO 25010', descripcion: 'Fiabilidad' },
        { key: 'tpr', nombre: 'TPR', norma: 'ISO 25010', descripcion: 'Tiempo de Respuesta' },
        { key: 'uso', nombre: 'Uso de Recursos', norma: 'ISO 25010', descripcion: 'Eficiencia' },
        { key: 'vc', nombre: 'VC', norma: 'ISO 25010', descripcion: 'Vulnerabilidades' },
        { key: 'cc', nombre: 'CC', norma: 'ISO 25010', descripcion: 'Complejidad Ciclomática' },
        { key: 'eficiencia', nombre: 'Eficiencia', norma: 'ISO 9241', descripcion: 'Productividad' },
        { key: 'efectividad', nombre: 'Efectividad', norma: 'ISO 9241', descripcion: 'Tasa de Éxito' },
        { key: 'im', nombre: 'IM', norma: 'ISO 25010', descripcion: 'Portabilidad' }
    ];
    
    // Asignar prioridad según el estado
    const prioridades = {
        'CRÍTICO': 1,
        'EN RIESGO': 1,
        'ALERTA': 2,
        'MEJORABLE': 2,
        'LENTO': 2,
        'COMPLEJO': 3,
        'MUY COMPLEJO': 1,
        'ACEPTABLE': 4,
        'NORMAL': 4,
        'BUENO': 5,
        'MODERADO': 4,
        'BAJO RIESGO': 5,
        'CÓDIGO LIMPIO': 6,
        'LIMPIO': 6,
        'EXCELENTE': 7,
        'OPTIMIZADO': 7,
        'ÓPTIMO': 7,
        'SEGURO': 7,
        'PERFECTO': 8,
        'COMPLETAMENTE PORTABLE': 7,
        'BUENA PORTABILIDAD': 5,
        'PORTABILIDAD LIMITADA': 3,
        'BAJA PORTABILIDAD': 2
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
    
    let html = '<div class="resumen-completo">';
    html += '<h3>📈 Análisis de Calidad de Software</h3>';
    html += `<p class="resumen-stats">Total de métricas analizadas: <strong>${metricasData.length}</strong></p>`;
    
    // Estadísticas generales
    const criticas = metricasData.filter(m => m.prioridad <= 2).length;
    const alertas = metricasData.filter(m => m.prioridad === 3 || m.prioridad === 4).length;
    const buenas = metricasData.filter(m => m.prioridad >= 5).length;
    
    html += '<div class="estadisticas-generales">';
    html += `<div class="stat-item critico"><span class="stat-num">${criticas}</span><span class="stat-label">Críticas</span></div>`;
    html += `<div class="stat-item alerta"><span class="stat-num">${alertas}</span><span class="stat-label">En Alerta</span></div>`;
    html += `<div class="stat-item bueno"><span class="stat-num">${buenas}</span><span class="stat-label">Óptimas</span></div>`;
    html += '</div>';
    
    // Determinar estado global
    let estadoGlobal = '';
    let colorGlobal = '';
    if (criticas > 0) {
        estadoGlobal = 'CRÍTICO - Requiere Atención Inmediata';
        colorGlobal = '#ef4444';
    } else if (alertas > buenas) {
        estadoGlobal = 'EN ALERTA - Necesita Mejoras';
        colorGlobal = '#f59e0b';
    } else if (buenas > alertas) {
        estadoGlobal = 'BUENO - En Buen Estado';
        colorGlobal = '#10b981';
    } else {
        estadoGlobal = 'ACEPTABLE - Mejorable';
        colorGlobal = '#06b6d4';
    }
    
    html += `<div class="estado-global" style="border-color: ${colorGlobal}">`;
    html += `<h4>Estado Global del Sistema</h4>`;
    html += `<p style="color: ${colorGlobal}; font-size: 1.5rem; font-weight: 700;">${estadoGlobal}</p>`;
    html += '</div>';
    
    html += '<h4 style="margin-top: 30px;">🔍 Métricas Ordenadas por Criticidad</h4>';
    
    metricasData.forEach((metrica, index) => {
        const r = metrica.resultado;
        html += `
            <div class="metrica-resumen" style="border-left: 5px solid ${r.color}; animation-delay: ${index * 0.05}s">
                <div class="metrica-header-resumen">
                    <div class="metrica-info">
                        <strong>${metrica.nombre}</strong>
                        <span class="metrica-norma">${metrica.norma}</span>
                        <span class="metrica-descripcion">${metrica.descripcion}</span>
                    </div>
                    <div class="metrica-valores">
                        <span class="metrica-valor-resumen" style="color: ${r.color}">
                            ${r.valor} ${r.unidad || ''}
                        </span>
                        <span class="metrica-estado-resumen" style="background-color: ${r.color}20; color: ${r.color}">
                            ${r.estado}
                        </span>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Recomendaciones
    html += '<div class="recomendaciones">';
    html += '<h4>💡 Recomendaciones</h4>';
    html += '<ul>';
    
    const metricasCriticas = metricasData.filter(m => m.prioridad <= 2);
    if (metricasCriticas.length > 0) {
        html += '<li><strong>Prioridad Alta:</strong> Atender inmediatamente las siguientes métricas: ';
        html += metricasCriticas.map(m => m.nombre).join(', ');
        html += '</li>';
    }
    
    const metricasAlerta = metricasData.filter(m => m.prioridad === 3 || m.prioridad === 4);
    if (metricasAlerta.length > 0) {
        html += '<li><strong>Prioridad Media:</strong> Planificar mejoras en: ';
        html += metricasAlerta.map(m => m.nombre).join(', ');
        html += '</li>';
    }
    
    const metricasBuenas = metricasData.filter(m => m.prioridad >= 5);
    if (metricasBuenas.length > 0) {
        html += '<li><strong>Fortalezas:</strong> Mantener el buen desempeño en: ';
        html += metricasBuenas.map(m => m.nombre).join(', ');
        html += '</li>';
    }
    
    html += '</ul>';
    html += '</div>';
    
    html += '</div>';
    
    elemento.innerHTML = html;
    
    // Animación
    elemento.style.opacity = '0';
    setTimeout(() => {
        elemento.style.transition = 'opacity 0.5s ease';
        elemento.style.opacity = '1';
    }, 100);
    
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
                borderWidth: 4,
                borderColor: '#fff',
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: { size: 14, weight: 'bold' },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                title: {
                    display: true,
                    text: `${estadoGlobal} (${totalMetricas} métricas evaluadas)`,
                    font: { size: 18, weight: 'bold' },
                    padding: 25,
                    color: colorGlobal
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const percentage = ((context.parsed / totalMetricas) * 100).toFixed(1);
                            return `${context.label}: ${percentage}%`;
                        }
                    }
                }
            },
            cutout: '65%',
            animation: {
                animateRotate: true,
                animateScale: true,
                duration: 1500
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
                borderRadius: 8,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: {
                legend: { display: false },
                tooltip: {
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
                    title: {
                        display: true,
                        text: 'Mayor criticidad →',
                        font: { size: 12, weight: 'bold' }
                    }
                },
                y: {
                    grid: { display: false }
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
                label: 'Calidad General',
                data: valoresNormalizados,
                backgroundColor: 'rgba(14, 165, 233, 0.2)',
                borderColor: '#0ea5e9',
                borderWidth: 3,
                pointBackgroundColor: colores,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 25,
                        backdropColor: 'transparent',
                        font: { size: 10 }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    },
                    pointLabels: {
                        font: { size: 11, weight: 'bold' },
                        color: '#0f172a'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12, weight: 'bold' }
                    }
                },
                tooltip: {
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
