"""
Sistema de Automatización de Métricas de Calidad de Software
Basado en ISO 9001, ISO 29110, ISO 25010, ISO 9241

Autor: Sistema Automatizado
Fecha: Diciembre 2025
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
    print("=" * 60)
    print("Abriendo servidor en: http://127.0.0.1:5000")
    print("=" * 60)
    app.run(debug=True)
