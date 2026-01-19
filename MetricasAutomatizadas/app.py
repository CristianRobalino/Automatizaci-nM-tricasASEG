"""
Sistema de Automatización de Métricas de Calidad de Software
Basado en ISO 9001, ISO 29110, ISO 25010, ISO 25022, ISO 9241

Autor: Sistema Automatizado
Fecha: Enero 2026
"""

from flask import Flask, render_template, request, jsonify
import math

app = Flask(__name__)

# ==================== MÉTRICAS ISO 29110 ====================
def calcular_icp(actividades_realizadas, actividades_planificadas):
    """
    ICP - Índice de Cumplimiento de Procesos
    Fórmula: (Actividades Realizadas / Actividades Planificadas) × 100
    """
    if actividades_planificadas == 0:
        return {"error": "Las actividades planificadas no pueden ser 0"}
    
    icp = (actividades_realizadas / actividades_planificadas) * 100
    
    # Determinar estado
    if icp >= 90:
        estado = "OPTIMIZADO"
        color = "#28a745"
    elif icp >= 70:
        estado = "ACEPTABLE"
        color = "#ffc107"
    else:
        estado = "CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(icp, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "ICP = (Actividades Realizadas / Actividades Planificadas) × 100"
    }

# ==================== MÉTRICAS ISO 9001 ====================
def calcular_nc(no_conformidades, total_procesos):
    """
    NC - Índice de No Conformidad
    Fórmula: No Conformidades Encontradas / Total Procesos Auditados
    """
    if total_procesos == 0:
        return {"error": "El total de procesos no puede ser 0"}
    
    nc = (no_conformidades / total_procesos) * 100
    
    # Determinar estado
    if nc <= 10:
        estado = "EXCELENTE"
        color = "#28a745"
    elif nc <= 25:
        estado = "MEJORABLE"
        color = "#ffc107"
    else:
        estado = "CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(nc, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "NC = (No Conformidades / Total Procesos) × 100"
    }

# ==================== MÉTRICAS ISO 9241 (USABILIDAD) ====================
def calcular_eficiencia_usabilidad(tareas_completadas, tiempo_empleado):
    """
    Eficiencia - Productividad del Usuario
    Fórmula: Tareas Completadas / Tiempo Empleado
    """
    if tiempo_empleado == 0:
        return {"error": "El tiempo empleado no puede ser 0"}
    
    eficiencia = tareas_completadas / tiempo_empleado
    
    # Determinar estado (tareas por minuto)
    if eficiencia >= 2:
        estado = "EXCELENTE"
        color = "#28a745"
    elif eficiencia >= 1:
        estado = "BUENO"
        color = "#ffc107"
    else:
        estado = "MEJORABLE"
        color = "#dc3545"
    
    return {
        "valor": round(eficiencia, 2),
        "estado": estado,
        "color": color,
        "unidad": "tareas/min",
        "formula": "Ef = Tareas Completadas / Tiempo Empleado"
    }

def calcular_efectividad(tareas_correctas, tareas_totales):
    """
    Efectividad
    Fórmula: (Tareas Correctas / Tareas Totales) × 100
    """
    if tareas_totales == 0:
        return {"error": "Las tareas totales no pueden ser 0"}
    
    efectividad = (tareas_correctas / tareas_totales) * 100
    
    # Determinar estado
    if efectividad >= 90:
        estado = "EXCELENTE"
        color = "#28a745"
    elif efectividad >= 75:
        estado = "BUENO"
        color = "#ffc107"
    else:
        estado = "CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(efectividad, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "E = (Tareas Correctas / Tareas Totales) × 100"
    }

# ==================== MÉTRICAS ISO 25010 - FIABILIDAD ====================
def calcular_mtbf(tiempo_total_operacion, numero_fallos):
    """
    MTBF - Tiempo Medio Entre Fallos
    Fórmula: Tiempo Total Operación / Número de Fallos
    """
    if numero_fallos == 0:
        return {
            "valor": "∞",
            "estado": "PERFECTO",
            "color": "#28a745",
            "unidad": "horas",
            "formula": "MTBF = Tiempo Total Operación / Número de Fallos",
            "mensaje": "Sin fallos registrados"
        }
    
    mtbf = tiempo_total_operacion / numero_fallos
    
    # Determinar estado (en horas)
    if mtbf >= 100:
        estado = "EXCELENTE"
        color = "#28a745"
    elif mtbf >= 50:
        estado = "BUENO"
        color = "#17a2b8"
    elif mtbf >= 24:
        estado = "ACEPTABLE"
        color = "#ffc107"
    else:
        estado = "CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(mtbf, 2),
        "estado": estado,
        "color": color,
        "unidad": "horas",
        "formula": "MTBF = Tiempo Total Operación / Número de Fallos"
    }

# ==================== MÉTRICAS ISO 25010 - EFICIENCIA ====================
def calcular_tpr(suma_tiempos_respuesta, numero_solicitudes):
    """
    TPR - Tiempo Promedio de Respuesta
    Fórmula: Σ Tiempo Respuesta / Número Solicitudes
    """
    if numero_solicitudes == 0:
        return {"error": "El número de solicitudes no puede ser 0"}
    
    tpr = suma_tiempos_respuesta / numero_solicitudes
    
    # Determinar estado (en milisegundos)
    if tpr <= 100:
        estado = "EXCELENTE"
        color = "#28a745"
    elif tpr <= 500:
        estado = "BUENO"
        color = "#17a2b8"
    elif tpr <= 1000:
        estado = "ACEPTABLE"
        color = "#ffc107"
    else:
        estado = "LENTO"
        color = "#dc3545"
    
    return {
        "valor": round(tpr, 2),
        "estado": estado,
        "color": color,
        "unidad": "ms",
        "formula": "TPR = Σ Tiempo Respuesta / Número Solicitudes"
    }

def calcular_uso_recursos(recurso_utilizado, recurso_total):
    """
    USO - Uso de Recursos
    Fórmula: (Recurso Utilizado / Recurso Total) × 100
    """
    if recurso_total == 0:
        return {"error": "El recurso total no puede ser 0"}
    
    uso = (recurso_utilizado / recurso_total) * 100
    
    # Determinar estado
    if uso <= 60:
        estado = "ÓPTIMO"
        color = "#28a745"
    elif uso <= 80:
        estado = "NORMAL"
        color = "#17a2b8"
    elif uso <= 90:
        estado = "ALERTA"
        color = "#ffc107"
    else:
        estado = "CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(uso, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "USO = (Recurso Utilizado / Recurso Total) × 100"
    }

# ==================== MÉTRICAS ISO 25010 - SEGURIDAD ====================
def calcular_vc(vulnerabilidades_criticas, total_vulnerabilidades):
    """
    VC - Índice de Vulnerabilidad Crítica
    Fórmula: (Vulnerabilidades Críticas / Total Vulnerabilidades) × 100
    """
    if total_vulnerabilidades == 0:
        return {
            "valor": 0,
            "estado": "SEGURO",
            "color": "#28a745",
            "unidad": "%",
            "formula": "VC = (Vulnerabilidades Críticas / Total Vulnerabilidades) × 100",
            "mensaje": "Sin vulnerabilidades detectadas"
        }
    
    vc = (vulnerabilidades_criticas / total_vulnerabilidades) * 100
    
    # Determinar estado
    if vc == 0:
        estado = "SEGURO"
        color = "#28a745"
    elif vc <= 10:
        estado = "BAJO RIESGO"
        color = "#17a2b8"
    elif vc <= 25:
        estado = "ALERTA"
        color = "#ffc107"
    else:
        estado = "CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(vc, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "VC = (Vulnerabilidades Críticas / Total Vulnerabilidades) × 100"
    }

# ==================== MÉTRICAS ISO 25010 - MANTENIBILIDAD ====================
def calcular_complejidad_ciclomatica(aristas, nodos, componentes=1):
    """
    CC - Complejidad Ciclomática
    Fórmula: CC = E - N + 2P
    donde E = Aristas, N = Nodos, P = Componentes conectados
    """
    cc = aristas - nodos + (2 * componentes)
    
    # Determinar estado
    if cc <= 10:
        estado = "CÓDIGO LIMPIO"
        color = "#28a745"
        riesgo = "Bajo"
    elif cc <= 20:
        estado = "MODERADO"
        color = "#17a2b8"
        riesgo = "Medio"
    elif cc <= 50:
        estado = "COMPLEJO"
        color = "#ffc107"
        riesgo = "Alto"
    else:
        estado = "MUY COMPLEJO"
        color = "#dc3545"
        riesgo = "Muy Alto"
    
    return {
        "valor": cc,
        "estado": estado,
        "color": color,
        "riesgo": riesgo,
        "formula": "CC = E - N + 2P (E=Aristas, N=Nodos, P=Componentes)"
    }

# ==================== MÉTRICAS ISO 25010 - PORTABILIDAD ====================
def calcular_indice_multiplataforma(plataformas_soportadas, plataformas_objetivo):
    """
    IM - Índice Multiplataforma
    Fórmula: (Plataformas Soportadas / Plataformas Objetivo) × 100
    """
    if plataformas_objetivo == 0:
        return {"error": "Las plataformas objetivo no pueden ser 0"}
    
    im = (plataformas_soportadas / plataformas_objetivo) * 100
    
    # Determinar estado
    if im == 100:
        estado = "COMPLETAMENTE PORTABLE"
        color = "#28a745"
    elif im >= 75:
        estado = "BUENA PORTABILIDAD"
        color = "#17a2b8"
    elif im >= 50:
        estado = "PORTABILIDAD LIMITADA"
        color = "#ffc107"
    else:
        estado = "BAJA PORTABILIDAD"
        color = "#dc3545"
    
    return {
        "valor": round(im, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "IM = (Plataformas Soportadas / Plataformas Objetivo) × 100"
    }

# ==================== MÉTRICAS ISO 25022 - EFECTIVIDAD EN USO ====================
def calcular_completitud_tarea(tareas_completadas, tareas_intentadas):
    """
    TC - Completitud de Tarea (Task Completion)
    Fórmula: (Tareas Completadas / Tareas Intentadas) × 100
    Mide el porcentaje de tareas que los usuarios logran completar
    """
    if tareas_intentadas == 0:
        return {"error": "Las tareas intentadas no pueden ser 0"}
    
    tc = (tareas_completadas / tareas_intentadas) * 100
    
    # Determinar estado
    if tc >= 95:
        estado = "EXCELENTE"
        color = "#28a745"
    elif tc >= 80:
        estado = "BUENO"
        color = "#17a2b8"
    elif tc >= 60:
        estado = "MEJORABLE"
        color = "#ffc107"
    else:
        estado = "CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(tc, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "TC = (Tareas Completadas / Tareas Intentadas) × 100"
    }

def calcular_efectividad_tarea(objetivos_alcanzados, objetivos_totales):
    """
    TE - Efectividad de Tarea (Task Effectiveness)
    Fórmula: (Objetivos Alcanzados / Objetivos Totales) × 100
    Mide qué tan bien los usuarios logran sus objetivos
    """
    if objetivos_totales == 0:
        return {"error": "Los objetivos totales no pueden ser 0"}
    
    te = (objetivos_alcanzados / objetivos_totales) * 100
    
    # Determinar estado
    if te >= 90:
        estado = "EXCELENTE"
        color = "#28a745"
    elif te >= 75:
        estado = "BUENO"
        color = "#17a2b8"
    elif te >= 50:
        estado = "ACEPTABLE"
        color = "#ffc107"
    else:
        estado = "DEFICIENTE"
        color = "#dc3545"
    
    return {
        "valor": round(te, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "TE = (Objetivos Alcanzados / Objetivos Totales) × 100"
    }

def calcular_frecuencia_errores(errores_usuario, total_interacciones):
    """
    FE - Frecuencia de Errores (Error Frequency)
    Fórmula: (Errores de Usuario / Total de Interacciones) × 100
    Mide el porcentaje de errores cometidos durante el uso
    """
    if total_interacciones == 0:
        return {"error": "El total de interacciones no puede ser 0"}
    
    fe = (errores_usuario / total_interacciones) * 100
    
    # Determinar estado (menor es mejor)
    if fe <= 2:
        estado = "EXCELENTE"
        color = "#28a745"
    elif fe <= 5:
        estado = "BUENO"
        color = "#17a2b8"
    elif fe <= 10:
        estado = "ACEPTABLE"
        color = "#ffc107"
    else:
        estado = "PROBLEMÁTICO"
        color = "#dc3545"
    
    return {
        "valor": round(fe, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "FE = (Errores de Usuario / Total de Interacciones) × 100"
    }

# ==================== MÉTRICAS ISO 25022 - EFICIENCIA EN USO ====================
def calcular_tiempo_tarea(tiempo_promedio_tarea, tiempo_objetivo):
    """
    TT - Tiempo de Tarea (Task Time)
    Fórmula: (Tiempo Promedio de Tarea / Tiempo Objetivo) × 100
    Mide si los usuarios completan tareas en el tiempo esperado
    """
    if tiempo_objetivo == 0:
        return {"error": "El tiempo objetivo no puede ser 0"}
    
    tt = (tiempo_promedio_tarea / tiempo_objetivo) * 100
    
    # Determinar estado (menor es mejor)
    if tt <= 80:
        estado = "EXCELENTE"
        color = "#28a745"
    elif tt <= 100:
        estado = "BUENO"
        color = "#17a2b8"
    elif tt <= 120:
        estado = "ACEPTABLE"
        color = "#ffc107"
    else:
        estado = "LENTO"
        color = "#dc3545"
    
    return {
        "valor": round(tt, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "TT = (Tiempo Promedio / Tiempo Objetivo) × 100",
        "interpretacion": "Menor a 100% significa más rápido de lo esperado"
    }

def calcular_eficiencia_tarea(tareas_completadas, tiempo_total):
    """
    ET - Eficiencia de Tarea (Task Efficiency)
    Fórmula: Tareas Completadas / Tiempo Total (horas)
    Mide la productividad del usuario
    """
    if tiempo_total == 0:
        return {"error": "El tiempo total no puede ser 0"}
    
    et = tareas_completadas / tiempo_total
    
    # Determinar estado (tareas por hora)
    if et >= 10:
        estado = "EXCELENTE"
        color = "#28a745"
    elif et >= 5:
        estado = "BUENO"
        color = "#17a2b8"
    elif et >= 2:
        estado = "ACEPTABLE"
        color = "#ffc107"
    else:
        estado = "BAJO"
        color = "#dc3545"
    
    return {
        "valor": round(et, 2),
        "estado": estado,
        "color": color,
        "unidad": "tareas/hora",
        "formula": "ET = Tareas Completadas / Tiempo Total (horas)"
    }

def calcular_productividad_economica(valor_producido, costo_operacion):
    """
    PE - Productividad Económica (Economic Productivity)
    Fórmula: (Valor Producido / Costo de Operación) × 100
    Mide el retorno económico del uso del sistema
    """
    if costo_operacion == 0:
        return {"error": "El costo de operación no puede ser 0"}
    
    pe = (valor_producido / costo_operacion) * 100
    
    # Determinar estado
    if pe >= 200:
        estado = "EXCELENTE ROI"
        color = "#28a745"
    elif pe >= 150:
        estado = "BUEN ROI"
        color = "#17a2b8"
    elif pe >= 100:
        estado = "ROI POSITIVO"
        color = "#ffc107"
    else:
        estado = "ROI NEGATIVO"
        color = "#dc3545"
    
    return {
        "valor": round(pe, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "PE = (Valor Producido / Costo de Operación) × 100"
    }

# ==================== MÉTRICAS ISO 25022 - SATISFACCIÓN ====================
def calcular_escala_satisfaccion(puntuacion_satisfaccion, puntuacion_maxima):
    """
    ES - Escala de Satisfacción (Satisfaction Scale)
    Fórmula: (Puntuación de Satisfacción / Puntuación Máxima) × 100
    Mide el nivel de satisfacción del usuario (ej: encuestas)
    """
    if puntuacion_maxima == 0:
        return {"error": "La puntuación máxima no puede ser 0"}
    
    es = (puntuacion_satisfaccion / puntuacion_maxima) * 100
    
    # Determinar estado
    if es >= 85:
        estado = "MUY SATISFECHO"
        color = "#28a745"
    elif es >= 70:
        estado = "SATISFECHO"
        color = "#17a2b8"
    elif es >= 50:
        estado = "NEUTRAL"
        color = "#ffc107"
    else:
        estado = "INSATISFECHO"
        color = "#dc3545"
    
    return {
        "valor": round(es, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "ES = (Puntuación Satisfacción / Puntuación Máxima) × 100"
    }

def calcular_uso_discrecional(usuarios_continuos, usuarios_totales):
    """
    UD - Uso Discrecional (Discretionary Usage)
    Fórmula: (Usuarios que Continúan Usando / Usuarios Totales) × 100
    Mide la tasa de retención de usuarios
    """
    if usuarios_totales == 0:
        return {"error": "Los usuarios totales no pueden ser 0"}
    
    ud = (usuarios_continuos / usuarios_totales) * 100
    
    # Determinar estado
    if ud >= 80:
        estado = "EXCELENTE RETENCIÓN"
        color = "#28a745"
    elif ud >= 60:
        estado = "BUENA RETENCIÓN"
        color = "#17a2b8"
    elif ud >= 40:
        estado = "RETENCIÓN MEDIA"
        color = "#ffc107"
    else:
        estado = "BAJA RETENCIÓN"
        color = "#dc3545"
    
    return {
        "valor": round(ud, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "UD = (Usuarios Continuos / Usuarios Totales) × 100"
    }

def calcular_agradabilidad(valoraciones_positivas, valoraciones_totales):
    """
    AG - Agradabilidad (Likeability)
    Fórmula: (Valoraciones Positivas / Valoraciones Totales) × 100
    Mide qué tan agradable es el sistema para los usuarios
    """
    if valoraciones_totales == 0:
        return {"error": "Las valoraciones totales no pueden ser 0"}
    
    ag = (valoraciones_positivas / valoraciones_totales) * 100
    
    # Determinar estado
    if ag >= 90:
        estado = "MUY AGRADABLE"
        color = "#28a745"
    elif ag >= 75:
        estado = "AGRADABLE"
        color = "#17a2b8"
    elif ag >= 50:
        estado = "NEUTRAL"
        color = "#ffc107"
    else:
        estado = "POCO AGRADABLE"
        color = "#dc3545"
    
    return {
        "valor": round(ag, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "AG = (Valoraciones Positivas / Valoraciones Totales) × 100"
    }

# ==================== MÉTRICAS ISO 25022 - AUSENCIA DE RIESGO ====================
def calcular_riesgo_salud_seguridad(incidentes_salud, total_usuarios):
    """
    RSS - Riesgo de Salud y Seguridad (Health and Safety Risk)
    Fórmula: (Incidentes de Salud / Total Usuarios) × 1000
    Mide incidentes de salud por cada 1000 usuarios
    """
    if total_usuarios == 0:
        return {"error": "El total de usuarios no puede ser 0"}
    
    rss = (incidentes_salud / total_usuarios) * 1000
    
    # Determinar estado (menor es mejor)
    if rss == 0:
        estado = "SIN RIESGOS"
        color = "#28a745"
    elif rss <= 1:
        estado = "RIESGO MUY BAJO"
        color = "#17a2b8"
    elif rss <= 5:
        estado = "RIESGO BAJO"
        color = "#ffc107"
    else:
        estado = "RIESGO ALTO"
        color = "#dc3545"
    
    return {
        "valor": round(rss, 2),
        "estado": estado,
        "color": color,
        "unidad": "incidentes/1000 usuarios",
        "formula": "RSS = (Incidentes de Salud / Total Usuarios) × 1000"
    }

def calcular_mitigacion_riesgo_economico(perdidas_evitadas, perdidas_potenciales):
    """
    MRE - Mitigación de Riesgo Económico (Economic Risk Mitigation)
    Fórmula: (Pérdidas Evitadas / Pérdidas Potenciales) × 100
    Mide qué tan bien el sistema previene pérdidas económicas
    """
    if perdidas_potenciales == 0:
        return {"error": "Las pérdidas potenciales no pueden ser 0"}
    
    mre = (perdidas_evitadas / perdidas_potenciales) * 100
    
    # Determinar estado
    if mre >= 90:
        estado = "EXCELENTE PROTECCIÓN"
        color = "#28a745"
    elif mre >= 70:
        estado = "BUENA PROTECCIÓN"
        color = "#17a2b8"
    elif mre >= 50:
        estado = "PROTECCIÓN MODERADA"
        color = "#ffc107"
    else:
        estado = "PROTECCIÓN BAJA"
        color = "#dc3545"
    
    return {
        "valor": round(mre, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "MRE = (Pérdidas Evitadas / Pérdidas Potenciales) × 100"
    }

def calcular_riesgo_ambiental(impacto_ambiental, impacto_maximo):
    """
    RA - Riesgo Ambiental (Environmental Risk)
    Fórmula: (Impacto Ambiental / Impacto Máximo Permitido) × 100
    Mide el impacto ambiental del sistema
    """
    if impacto_maximo == 0:
        return {"error": "El impacto máximo no puede ser 0"}
    
    ra = (impacto_ambiental / impacto_maximo) * 100
    
    # Determinar estado (menor es mejor)
    if ra <= 25:
        estado = "BAJO IMPACTO"
        color = "#28a745"
    elif ra <= 50:
        estado = "IMPACTO MODERADO"
        color = "#17a2b8"
    elif ra <= 75:
        estado = "IMPACTO ALTO"
        color = "#ffc107"
    else:
        estado = "IMPACTO CRÍTICO"
        color = "#dc3545"
    
    return {
        "valor": round(ra, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "RA = (Impacto Ambiental / Impacto Máximo) × 100"
    }

# ==================== MÉTRICAS ISO 25022 - COBERTURA DE CONTEXTO ====================
def calcular_completitud_contexto(contextos_soportados, contextos_identificados):
    """
    CC - Completitud de Contexto (Context Completeness)
    Fórmula: (Contextos Soportados / Contextos Identificados) × 100
    Mide en cuántos contextos diferentes el sistema puede usarse
    """
    if contextos_identificados == 0:
        return {"error": "Los contextos identificados no pueden ser 0"}
    
    cc_ctx = (contextos_soportados / contextos_identificados) * 100
    
    # Determinar estado
    if cc_ctx == 100:
        estado = "COBERTURA COMPLETA"
        color = "#28a745"
    elif cc_ctx >= 80:
        estado = "BUENA COBERTURA"
        color = "#17a2b8"
    elif cc_ctx >= 60:
        estado = "COBERTURA PARCIAL"
        color = "#ffc107"
    else:
        estado = "COBERTURA LIMITADA"
        color = "#dc3545"
    
    return {
        "valor": round(cc_ctx, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "CC = (Contextos Soportados / Contextos Identificados) × 100"
    }

def calcular_flexibilidad(configuraciones_posibles, configuraciones_requeridas):
    """
    FL - Flexibilidad (Flexibility)
    Fórmula: (Configuraciones Posibles / Configuraciones Requeridas) × 100
    Mide la capacidad del sistema para adaptarse a diferentes necesidades
    """
    if configuraciones_requeridas == 0:
        return {"error": "Las configuraciones requeridas no pueden ser 0"}
    
    fl = (configuraciones_posibles / configuraciones_requeridas) * 100
    
    # Determinar estado
    if fl >= 150:
        estado = "MUY FLEXIBLE"
        color = "#28a745"
    elif fl >= 100:
        estado = "FLEXIBLE"
        color = "#17a2b8"
    elif fl >= 75:
        estado = "POCO FLEXIBLE"
        color = "#ffc107"
    else:
        estado = "RÍGIDO"
        color = "#dc3545"
    
    return {
        "valor": round(fl, 2),
        "estado": estado,
        "color": color,
        "unidad": "%",
        "formula": "FL = (Configuraciones Posibles / Configuraciones Requeridas) × 100"
    }

# ==================== RUTAS DE LA APLICACIÓN ====================
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calcular', methods=['POST'])
def calcular():
    data = request.json
    metrica = data.get('metrica')
    parametros = data.get('parametros')
    
    resultados = {
        # ISO 29110
        'icp': lambda: calcular_icp(
            parametros.get('actividades_realizadas'),
            parametros.get('actividades_planificadas')
        ),
        
        # ISO 9001
        'nc': lambda: calcular_nc(
            parametros.get('no_conformidades'),
            parametros.get('total_procesos')
        ),
        
        # ISO 9241
        'eficiencia': lambda: calcular_eficiencia_usabilidad(
            parametros.get('tareas_completadas'),
            parametros.get('tiempo_empleado')
        ),
        'efectividad': lambda: calcular_efectividad(
            parametros.get('tareas_correctas'),
            parametros.get('tareas_totales')
        ),
        
        # ISO 25010 - Fiabilidad
        'mtbf': lambda: calcular_mtbf(
            parametros.get('tiempo_total_operacion'),
            parametros.get('numero_fallos')
        ),
        
        # ISO 25010 - Eficiencia
        'tpr': lambda: calcular_tpr(
            parametros.get('suma_tiempos_respuesta'),
            parametros.get('numero_solicitudes')
        ),
        'uso': lambda: calcular_uso_recursos(
            parametros.get('recurso_utilizado'),
            parametros.get('recurso_total')
        ),
        
        # ISO 25010 - Seguridad
        'vc': lambda: calcular_vc(
            parametros.get('vulnerabilidades_criticas'),
            parametros.get('total_vulnerabilidades')
        ),
        
        # ISO 25010 - Mantenibilidad
        'cc': lambda: calcular_complejidad_ciclomatica(
            parametros.get('aristas'),
            parametros.get('nodos'),
            parametros.get('componentes', 1)
        ),
        
        # ISO 25010 - Portabilidad
        'im': lambda: calcular_indice_multiplataforma(
            parametros.get('plataformas_soportadas'),
            parametros.get('plataformas_objetivo')
        ),
        
        # ISO 25022 - Efectividad en Uso
        'tc': lambda: calcular_completitud_tarea(
            parametros.get('tareas_completadas'),
            parametros.get('tareas_intentadas')
        ),
        'te': lambda: calcular_efectividad_tarea(
            parametros.get('objetivos_alcanzados'),
            parametros.get('objetivos_totales')
        ),
        'fe': lambda: calcular_frecuencia_errores(
            parametros.get('errores_usuario'),
            parametros.get('total_interacciones')
        ),
        
        # ISO 25022 - Eficiencia en Uso
        'tt': lambda: calcular_tiempo_tarea(
            parametros.get('tiempo_promedio_tarea'),
            parametros.get('tiempo_objetivo')
        ),
        'et': lambda: calcular_eficiencia_tarea(
            parametros.get('tareas_completadas'),
            parametros.get('tiempo_total')
        ),
        'pe': lambda: calcular_productividad_economica(
            parametros.get('valor_producido'),
            parametros.get('costo_operacion')
        ),
        
        # ISO 25022 - Satisfacción
        'es': lambda: calcular_escala_satisfaccion(
            parametros.get('puntuacion_satisfaccion'),
            parametros.get('puntuacion_maxima')
        ),
        'ud': lambda: calcular_uso_discrecional(
            parametros.get('usuarios_continuos'),
            parametros.get('usuarios_totales')
        ),
        'ag': lambda: calcular_agradabilidad(
            parametros.get('valoraciones_positivas'),
            parametros.get('valoraciones_totales')
        ),
        
        # ISO 25022 - Ausencia de Riesgo
        'rss': lambda: calcular_riesgo_salud_seguridad(
            parametros.get('incidentes_salud'),
            parametros.get('total_usuarios')
        ),
        'mre': lambda: calcular_mitigacion_riesgo_economico(
            parametros.get('perdidas_evitadas'),
            parametros.get('perdidas_potenciales')
        ),
        'ra': lambda: calcular_riesgo_ambiental(
            parametros.get('impacto_ambiental'),
            parametros.get('impacto_maximo')
        ),
        
        # ISO 25022 - Cobertura de Contexto
        'cc_ctx': lambda: calcular_completitud_contexto(
            parametros.get('contextos_soportados'),
            parametros.get('contextos_identificados')
        ),
        'fl': lambda: calcular_flexibilidad(
            parametros.get('configuraciones_posibles'),
            parametros.get('configuraciones_requeridas')
        ),
    }
    
    if metrica in resultados:
        try:
            resultado = resultados[metrica]()
            return jsonify(resultado)
        except Exception as e:
            return jsonify({"error": str(e)}), 400
    else:
        return jsonify({"error": "Métrica no encontrada"}), 404

@app.route('/calcular_todo', methods=['POST'])
def calcular_todo():
    """Calcula todas las métricas disponibles con los datos proporcionados"""
    data = request.json
    
    resultados = {}
    
    try:
        # ISO 29110
        if all(k in data for k in ['actividades_realizadas', 'actividades_planificadas']):
            resultados['icp'] = calcular_icp(
                data['actividades_realizadas'],
                data['actividades_planificadas']
            )
        
        # ISO 9001
        if all(k in data for k in ['no_conformidades', 'total_procesos']):
            resultados['nc'] = calcular_nc(
                data['no_conformidades'],
                data['total_procesos']
            )
        
        # ISO 9241
        if all(k in data for k in ['tareas_completadas', 'tiempo_empleado']):
            resultados['eficiencia'] = calcular_eficiencia_usabilidad(
                data['tareas_completadas'],
                data['tiempo_empleado']
            )
        
        if all(k in data for k in ['tareas_correctas', 'tareas_totales']):
            resultados['efectividad'] = calcular_efectividad(
                data['tareas_correctas'],
                data['tareas_totales']
            )
        
        # ISO 25010 - Fiabilidad
        if all(k in data for k in ['tiempo_total_operacion', 'numero_fallos']):
            resultados['mtbf'] = calcular_mtbf(
                data['tiempo_total_operacion'],
                data['numero_fallos']
            )
        
        # ISO 25010 - Eficiencia
        if all(k in data for k in ['suma_tiempos_respuesta', 'numero_solicitudes']):
            resultados['tpr'] = calcular_tpr(
                data['suma_tiempos_respuesta'],
                data['numero_solicitudes']
            )
        
        if all(k in data for k in ['recurso_utilizado', 'recurso_total']):
            resultados['uso'] = calcular_uso_recursos(
                data['recurso_utilizado'],
                data['recurso_total']
            )
        
        # ISO 25010 - Seguridad
        if all(k in data for k in ['vulnerabilidades_criticas', 'total_vulnerabilidades']):
            resultados['vc'] = calcular_vc(
                data['vulnerabilidades_criticas'],
                data['total_vulnerabilidades']
            )
        
        # ISO 25010 - Mantenibilidad
        if all(k in data for k in ['aristas', 'nodos']):
            resultados['cc'] = calcular_complejidad_ciclomatica(
                data['aristas'],
                data['nodos'],
                data.get('componentes', 1)
            )
        
        # ISO 25010 - Portabilidad
        if all(k in data for k in ['plataformas_soportadas', 'plataformas_objetivo']):
            resultados['im'] = calcular_indice_multiplataforma(
                data['plataformas_soportadas'],
                data['plataformas_objetivo']
            )
        
        # ISO 25022 - Efectividad en Uso
        if all(k in data for k in ['tareas_completadas_iso25022', 'tareas_intentadas']):
            resultados['tc'] = calcular_completitud_tarea(
                data['tareas_completadas_iso25022'],
                data['tareas_intentadas']
            )
        
        if all(k in data for k in ['objetivos_alcanzados', 'objetivos_totales']):
            resultados['te'] = calcular_efectividad_tarea(
                data['objetivos_alcanzados'],
                data['objetivos_totales']
            )
        
        if all(k in data for k in ['errores_usuario', 'total_interacciones']):
            resultados['fe'] = calcular_frecuencia_errores(
                data['errores_usuario'],
                data['total_interacciones']
            )
        
        # ISO 25022 - Eficiencia en Uso
        if all(k in data for k in ['tiempo_promedio_tarea', 'tiempo_objetivo']):
            resultados['tt'] = calcular_tiempo_tarea(
                data['tiempo_promedio_tarea'],
                data['tiempo_objetivo']
            )
        
        if all(k in data for k in ['tareas_completadas_et', 'tiempo_total']):
            resultados['et'] = calcular_eficiencia_tarea(
                data['tareas_completadas_et'],
                data['tiempo_total']
            )
        
        if all(k in data for k in ['valor_producido', 'costo_operacion']):
            resultados['pe'] = calcular_productividad_economica(
                data['valor_producido'],
                data['costo_operacion']
            )
        
        # ISO 25022 - Satisfacción
        if all(k in data for k in ['puntuacion_satisfaccion', 'puntuacion_maxima']):
            resultados['es'] = calcular_escala_satisfaccion(
                data['puntuacion_satisfaccion'],
                data['puntuacion_maxima']
            )
        
        if all(k in data for k in ['usuarios_continuos', 'usuarios_totales']):
            resultados['ud'] = calcular_uso_discrecional(
                data['usuarios_continuos'],
                data['usuarios_totales']
            )
        
        if all(k in data for k in ['valoraciones_positivas', 'valoraciones_totales']):
            resultados['ag'] = calcular_agradabilidad(
                data['valoraciones_positivas'],
                data['valoraciones_totales']
            )
        
        # ISO 25022 - Ausencia de Riesgo
        if all(k in data for k in ['incidentes_salud', 'total_usuarios_riesgo']):
            resultados['rss'] = calcular_riesgo_salud_seguridad(
                data['incidentes_salud'],
                data['total_usuarios_riesgo']
            )
        
        if all(k in data for k in ['perdidas_evitadas', 'perdidas_potenciales']):
            resultados['mre'] = calcular_mitigacion_riesgo_economico(
                data['perdidas_evitadas'],
                data['perdidas_potenciales']
            )
        
        if all(k in data for k in ['impacto_ambiental', 'impacto_maximo']):
            resultados['ra'] = calcular_riesgo_ambiental(
                data['impacto_ambiental'],
                data['impacto_maximo']
            )
        
        # ISO 25022 - Cobertura de Contexto
        if all(k in data for k in ['contextos_soportados', 'contextos_identificados']):
            resultados['cc_ctx'] = calcular_completitud_contexto(
                data['contextos_soportados'],
                data['contextos_identificados']
            )
        
        if all(k in data for k in ['configuraciones_posibles', 'configuraciones_requeridas']):
            resultados['fl'] = calcular_flexibilidad(
                data['configuraciones_posibles'],
                data['configuraciones_requeridas']
            )
        
        return jsonify(resultados)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    print("=" * 60)
    print("🚀 Sistema de Métricas de Calidad de Software")
    print("=" * 60)
    print("Normas implementadas:")
    print("  ✓ ISO 29110 - Procesos para VSE")
    print("  ✓ ISO 9001  - Gestión de Calidad")
    print("  ✓ ISO 9241  - Usabilidad")
    print("  ✓ ISO 25010 - Calidad de Producto")
    print("  ✓ ISO 25022 - Calidad en Uso (Quality-in-Use)")
    print("=" * 60)
    print("Abriendo servidor en: http://127.0.0.1:5000")
    print("=" * 60)
    app.run(debug=True)
