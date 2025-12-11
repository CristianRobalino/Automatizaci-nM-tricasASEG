# 📊 Sistema de Automatización de Métricas de Calidad de Software

Sistema completo para automatizar el cálculo de métricas de calidad de software según las normas **ISO 9001**, **ISO 29110**, **ISO 25010** e **ISO 9241**.

## 🎯 Características

### Normas Implementadas

#### 1️⃣ **ISO 29110 - Procesos para VSE**
- **ICP (Índice de Cumplimiento de Procesos)**
  - Fórmula: `ICP = (Actividades Realizadas / Actividades Planificadas) × 100`
  - Mide el porcentaje de cumplimiento del plan de trabajo

#### 2️⃣ **ISO 9001 - Gestión de Calidad**
- **NC (Índice de No Conformidad)**
  - Fórmula: `NC = (No Conformidades / Total Procesos) × 100`
  - Evalúa la calidad de los procesos organizacionales

#### 3️⃣ **ISO 9241 - Usabilidad**
- **Eficiencia (Productividad)**
  - Fórmula: `Ef = Tareas Completadas / Tiempo Empleado`
  - Mide tareas por unidad de tiempo
  
- **Efectividad**
  - Fórmula: `E = (Tareas Correctas / Tareas Totales) × 100`
  - Porcentaje de tareas completadas correctamente

#### 4️⃣ **ISO 25010 - Calidad de Producto**

##### Fiabilidad
- **MTBF (Tiempo Medio Entre Fallos)**
  - Fórmula: `MTBF = Tiempo Total Operación / Número de Fallos`
  - Mide la confiabilidad del sistema

##### Eficiencia de Desempeño
- **TPR (Tiempo Promedio de Respuesta)**
  - Fórmula: `TPR = Σ Tiempo Respuesta / Número Solicitudes`
  - Evalúa el rendimiento del sistema
  
- **Uso de Recursos**
  - Fórmula: `USO = (Recurso Utilizado / Recurso Total) × 100`
  - Mide el consumo de CPU, RAM, disco, etc.

##### Seguridad
- **VC (Índice de Vulnerabilidad Crítica)**
  - Fórmula: `VC = (Vulnerabilidades Críticas / Total Vulnerabilidades) × 100`
  - Evalúa el riesgo de seguridad

##### Mantenibilidad
- **CC (Complejidad Ciclomática)**
  - Fórmula: `CC = E - N + 2P` (E=Aristas, N=Nodos, P=Componentes)
  - Mide la complejidad del código

##### Portabilidad
- **IM (Índice Multiplataforma)**
  - Fórmula: `IM = (Plataformas Soportadas / Plataformas Objetivo) × 100`
  - Evalúa la compatibilidad entre plataformas

## 🚀 Instalación y Uso

### Requisitos Previos
- Python 3.8 o superior
- pip (gestor de paquetes de Python)

### Paso 1: Instalar Dependencias

```powershell
pip install -r requirements.txt
```

### Paso 2: Ejecutar la Aplicación

```powershell
python app.py
```

### Paso 3: Acceder a la Aplicación

Abrir el navegador web en: **http://127.0.0.1:5000**

## 📖 Guía de Uso

### Interfaz Web

La aplicación cuenta con **9 pestañas principales**:

1. **ISO 29110**: Calcula el ICP
2. **ISO 9001**: Calcula el NC
3. **ISO 9241**: Calcula Eficiencia y Efectividad
4. **Fiabilidad**: Calcula MTBF
5. **Eficiencia**: Calcula TPR y Uso de Recursos
6. **Seguridad**: Calcula VC
7. **Mantenibilidad**: Calcula CC
8. **Portabilidad**: Calcula IM
9. **📋 Caso SIGB**: Ejemplo práctico con datos reales

### Ejemplo: Calcular ICP

1. Ir a la pestaña **ISO 29110**
2. Ingresar:
   - Actividades Realizadas: `13`
   - Actividades Planificadas: `15`
3. Hacer clic en **Calcular ICP**
4. Ver el resultado: `86.67%` - Estado: **OPTIMIZADO**

### Caso de Estudio SIGB

En la pestaña **📋 Caso SIGB**, puedes cargar automáticamente todos los datos del proyecto real SIGB (Sistema Integrado de Gestión Bibliotecaria) y ver un análisis completo con todas las métricas.

## 📊 Interpretación de Resultados

### Colores y Estados

| Color | Estado | Significado |
|-------|--------|-------------|
| 🟢 Verde | EXCELENTE / OPTIMIZADO | Cumple o supera los estándares |
| 🔵 Azul | BUENO / ACEPTABLE | Dentro de rangos aceptables |
| 🟡 Amarillo | ALERTA / MEJORABLE | Requiere atención |
| 🔴 Rojo | CRÍTICO | Requiere acción inmediata |

### Umbrales de Evaluación

#### ICP (ISO 29110)
- ✅ **≥ 90%**: OPTIMIZADO
- ⚠️ **70-89%**: ACEPTABLE
- ❌ **< 70%**: CRÍTICO

#### MTBF (Fiabilidad)
- ✅ **≥ 100 horas**: EXCELENTE
- 🔵 **50-99 horas**: BUENO
- ⚠️ **24-49 horas**: ACEPTABLE
- ❌ **< 24 horas**: CRÍTICO

#### TPR (Tiempo de Respuesta)
- ✅ **≤ 100 ms**: EXCELENTE
- 🔵 **101-500 ms**: BUENO
- ⚠️ **501-1000 ms**: ACEPTABLE
- ❌ **> 1000 ms**: LENTO

#### Complejidad Ciclomática (CC)
- ✅ **1-10**: CÓDIGO LIMPIO (Bajo riesgo)
- 🔵 **11-20**: MODERADO (Riesgo medio)
- ⚠️ **21-50**: COMPLEJO (Alto riesgo)
- ❌ **> 50**: MUY COMPLEJO (Muy alto riesgo)

## 🏗️ Estructura del Proyecto

```
MetricasAutomatizadas/
│
├── app.py                      # Backend Flask con todas las métricas
├── requirements.txt            # Dependencias de Python
├── README.md                   # Documentación (este archivo)
│
├── templates/
│   └── index.html              # Interfaz web principal
│
└── static/
    ├── css/
    │   └── styles.css          # Estilos visuales
    └── js/
        └── script.js           # Lógica de interacción
```

## 🔌 API REST

La aplicación también expone una API REST para integración con otras herramientas.

### Endpoint: Calcular Métrica Individual

```http
POST /calcular
Content-Type: application/json

{
  "metrica": "icp",
  "parametros": {
    "actividades_realizadas": 13,
    "actividades_planificadas": 15
  }
}
```

### Endpoint: Calcular Todas las Métricas

```http
POST /calcular_todo
Content-Type: application/json

{
  "actividades_realizadas": 13,
  "actividades_planificadas": 15,
  "no_conformidades": 1,
  "total_procesos": 4,
  "tiempo_total_operacion": 168,
  "numero_fallos": 8,
  ...
}
```

### Métricas Disponibles

| Métrica | Código | Parámetros |
|---------|--------|------------|
| ICP | `icp` | `actividades_realizadas`, `actividades_planificadas` |
| NC | `nc` | `no_conformidades`, `total_procesos` |
| Eficiencia | `eficiencia` | `tareas_completadas`, `tiempo_empleado` |
| Efectividad | `efectividad` | `tareas_correctas`, `tareas_totales` |
| MTBF | `mtbf` | `tiempo_total_operacion`, `numero_fallos` |
| TPR | `tpr` | `suma_tiempos_respuesta`, `numero_solicitudes` |
| Uso | `uso` | `recurso_utilizado`, `recurso_total` |
| VC | `vc` | `vulnerabilidades_criticas`, `total_vulnerabilidades` |
| CC | `cc` | `aristas`, `nodos`, `componentes` (opcional) |
| IM | `im` | `plataformas_soportadas`, `plataformas_objetivo` |

## 💡 Ejemplo de Uso con curl

```powershell
curl -X POST http://127.0.0.1:5000/calcular `
  -H "Content-Type: application/json" `
  -d '{\"metrica\": \"mtbf\", \"parametros\": {\"tiempo_total_operacion\": 168, \"numero_fallos\": 8}}'
```

## 📚 Referencias Normativas

- **ISO/IEC 9001:2015** - Sistemas de gestión de la calidad
- **ISO/IEC 29110** - Ingeniería de software para organizaciones muy pequeñas (VSE)
- **ISO/IEC 25010:2011** - Requisitos y evaluación de calidad de productos de software (SQuaRE)
- **ISO 9241-11:2018** - Ergonomía de la interacción humano-sistema: Usabilidad

## 🛠️ Tecnologías Utilizadas

- **Backend**: Python 3.x + Flask
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Diseño**: Responsive Design (Mobile-First)
- **API**: RESTful JSON

## 📊 Caso de Estudio: Proyecto SIGB

El sistema incluye datos reales del **Sistema Integrado de Gestión Bibliotecaria (SIGB)**:

- **Tecnología**: Java Spring Boot (Arquitectura Monolítica)
- **Empresa**: VSE (1-25 empleados)
- **Período de análisis**: 7 días (168 horas)
- **Estado global**: EN RIESGO

### Resultados Clave

| Métrica | Valor | Estado |
|---------|-------|--------|
| ICP | 86.6% | OPTIMIZADO |
| NC | 25% | MEJORABLE |
| MTBF | 21 horas | CRÍTICO ⚠️ |
| TPR | 18 ms | EXCELENTE ✅ |
| VC | 14.28% | ALERTA ⚠️ |
| CC | 7 | LIMPIO ✅ |
| Efectividad | 87.5% | BUENO |
| IM | 75% | BUENA PORTABILIDAD |

## 🤝 Contribuciones

Este sistema fue diseñado para fines educativos y profesionales. Puedes adaptarlo a tus necesidades específicas.

## 📝 Notas Importantes

1. **Personalización**: Los umbrales de evaluación pueden ajustarse según los estándares de tu organización
2. **Herramientas complementarias**: Integra con SonarQube, JMeter, OWASP ZAP, etc.
3. **Automatización**: Puedes conectar este sistema con pipelines de CI/CD para análisis continuo

## 🎓 Autor

Sistema desarrollado como herramienta de automatización de métricas de calidad de software siguiendo estándares internacionales ISO.

---

**¡Importante!**: "No se puede mejorar lo que no se mide" - Este sistema te ayuda a cuantificar la calidad de tu software de manera objetiva y estandarizada.
