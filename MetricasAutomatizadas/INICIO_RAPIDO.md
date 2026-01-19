# Guía Rápida de Inicio

## 🚀 Ejecutar el Sistema

### 1. Instalar Python
Si no tienes Python instalado, descárgalo de: https://www.python.org/downloads/

### 2. Abrir PowerShell en esta carpeta
- Clic derecho en la carpeta → "Abrir en Terminal" o "Open in Windows Terminal"

### 3. Instalar dependencias
```powershell
pip install -r requirements.txt
```

### 4. Ejecutar la aplicación
```powershell
python app.py
```

### 5. Abrir en el navegador
Ve a: http://127.0.0.1:5000

## 📋 Ejemplo Rápido: Caso SIGB

1. Abre la aplicación
2. Ve a la pestaña "📋 Caso SIGB"
3. Haz clic en "Cargar Datos del Proyecto SIGB"
4. ¡Listo! Verás todas las métricas calculadas automáticamente

## 🎯 Calcular tu Primera Métrica

### Ejemplo: MTBF (Fiabilidad)

1. Ve a la pestaña **"ISO 25010"** → Sección **"Fiabilidad"**
2. Ingresa:
   - Tiempo Total de Operación: `168` (horas de una semana)
   - Número de Fallos: `8` (errores detectados)
3. **¡El resultado aparece automáticamente!** No necesitas hacer clic en ningún botón
4. Resultado: **21 horas** - Tu sistema falla en promedio cada 21 horas
5. Verás un **semáforo de colores** indicando el estado:
   - 🟢 **Verde** = Excelente
   - 🔵 **Azul** = Aceptable
   - 🟡 **Amarillo** = Requiere Atención
   - 🔴 **Rojo** = Crítico

## 🎨 Interpretación de Colores (Sistema de Semáforo)

- 🟢 **Verde (Excelente)** = Sistema funcionando perfectamente, sin problemas
- 🔵 **Azul (Aceptable)** = Bueno, funcionando dentro de parámetros normales
- 🟡 **Amarillo (Requiere Atención)** = Necesita mejoras o planificación
- 🔴 **Rojo (Crítico)** = Crítico, requiere atención inmediata

Cada resultado incluye:
- **Badge semáforo** en la esquina superior derecha
- **Barra lateral animada** con el color del estado
- **Degradado de fondo** que indica visualmente la criticidad
- **Animaciones** que alertan sobre estados críticos

### ISO 29110 - Procesos
✅ **ICP** - ¿Cumpliste tu plan de trabajo?

### ISO 9001 - Calidad
✅ **NC** - ¿Cuántos procesos tienen problemas?

### ISO 9241 - Usabilidad
✅ **Eficiencia** - ¿Qué tan rápido trabajan los usuarios?
✅ **Efectividad** - ¿Cuántas tareas se completan correctamente?

### ISO 25010 - Producto
✅ **MTBF** - ¿Cada cuánto falla el sistema?
✅ **TPR** - ¿Qué tan rápido responde?
✅ **Uso de Recursos** - ¿Cuánta CPU/RAM usa?
✅ **VC** - ¿Qué tan seguro es?
✅ **CC** - ¿Qué tan complejo es el código?
✅ **IM** - ¿En cuántas plataformas funciona?

### ISO 25022 - Calidad en Uso (Quality-in-Use) ✨ NUEVO
📊 **Efectividad en Uso:**
✅ **TC** - Completitud de Tarea - ¿Cuántos usuarios completan las tareas?
✅ **TE** - Efectividad de Tarea - ¿Logran sus objetivos?
✅ **FE** - Frecuencia de Errores - ¿Cuántos errores cometen?

⚡ **Eficiencia en Uso:**
✅ **TT** - Tiempo de Tarea - ¿Lo hacen en el tiempo esperado?
✅ **ET** - Eficiencia de Tarea - ¿Cuántas tareas por hora?
✅ **PE** - Productividad Económica - ¿Cuál es el ROI del sistema?

😊 **Satisfacción:**
✅ **ES** - Escala de Satisfacción - ¿Qué tan satisfechos están?
✅ **UD** - Uso Discrecional - ¿Cuántos siguen usando el sistema?
✅ **AG** - Agradabilidad - ¿Les gusta el sistema?

🛡️ **Ausencia de Riesgo:**
✅ **RSS** - Riesgo de Salud y Seguridad - ¿Causa problemas de salud?
✅ **MRE** - Mitigación de Riesgo Económico - ¿Previene pérdidas?
✅ **RA** - Riesgo Ambiental - ¿Cuál es su impacto ambiental?

🌐 **Cobertura de Contexto:**
✅ **CC** - Completitud de Contexto - ¿En cuántos contextos funciona?
✅ **FL** - Flexibilidad - ¿Qué tan adaptable es?

## 🎨 Interpretación de Colores

- 🟢 **Verde** = Excelente, sin problemas
- 🔵 **Azul** = Bueno, aceptable
- 🟡 **Amarillo** = Necesita mejoras
- 🔴 **Rojo** = Crítico, requiere atención inmediata

## 💡 Consejos

1. **Cálculo Automático** - Solo empieza a escribir los valores y los resultados aparecen automáticamente (espera 0.5 segundos después de dejar de escribir)
2. **Semáforo Visual** - Observa los colores para identificar rápidamente las métricas que requieren atención
3. **Usa el Resumen General** - Ve a la pestaña "Resumen" para ver todas tus métricas organizadas por criticidad
4. **Guarda tus resultados** - Toma capturas de pantalla de los resultados con el semáforo de colores
5. **Compara a lo largo del tiempo** - Registra los cambios en las métricas para ver mejoras

## 🎨 Características Nuevas

- ⚡ **Cálculo Automático**: No necesitas hacer clic en botones, todo se calcula mientras escribes
- 🚦 **Sistema de Semáforo**: Colores visuales indican el estado de cada métrica
- ✨ **Animaciones Suaves**: Experiencia de usuario moderna y profesional
- 📊 **Resumen Inteligente**: Métricas ordenadas por criticidad automáticamente
- 🎯 **Iconos Profesionales**: Interfaz moderna con Font Awesome

## ❓ Problemas Comunes

### "pip no se reconoce"
Reinicia PowerShell después de instalar Python

### "Puerto 5000 en uso"
Cierra otras aplicaciones o cambia el puerto en `app.py`:
```python
app.run(debug=True, port=5001)
```

### "No se puede acceder"
Verifica que veas este mensaje:
```
Abriendo servidor en: http://127.0.0.1:5000
```

## 🆘 Ayuda

Si necesitas ayuda, verifica:
1. Python esté instalado: `python --version`
2. Las dependencias estén instaladas: `pip list`
3. El servidor esté ejecutándose en la terminal

---

**¡Listo para medir la calidad de tu software!** 🚀
