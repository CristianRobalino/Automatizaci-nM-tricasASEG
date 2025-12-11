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

1. Ve a la pestaña **"Fiabilidad"**
2. Ingresa:
   - Tiempo Total de Operación: `168` (horas de una semana)
   - Número de Fallos: `8` (errores detectados)
3. Haz clic en **"Calcular MTBF"**
4. Resultado: **21 horas** - Tu sistema falla en promedio cada 21 horas

## 📊 Todas las Métricas Disponibles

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

## 🎨 Interpretación de Colores

- 🟢 **Verde** = Excelente, sin problemas
- 🔵 **Azul** = Bueno, aceptable
- 🟡 **Amarillo** = Necesita mejoras
- 🔴 **Rojo** = Crítico, requiere atención inmediata

## 💡 Consejos

1. **Usa el Caso SIGB** para ver un ejemplo completo
2. **Calcula métricas individualmente** para entender cada fórmula
3. **Guarda tus resultados** tomando capturas de pantalla
4. **Compara a lo largo del tiempo** para ver mejoras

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
