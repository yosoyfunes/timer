# Temporizador para Clases

Un temporizador web moderno y elegante diseñado específicamente para uso en aulas y espacios educativos.

## Características Principales

### Interfaz Moderna
- Diseño limpio con gradientes y efectos de cristal
- Tipografía legible y profesional
- Responsive para cualquier dispositivo
- Modo pantalla completa para proyección

### Funcionalidades del Temporizador
- **Inicio/Pausa/Reinicio**: Control completo del temporizador
- **Ajustes rápidos**: Botones para añadir 30 segundos, 1 minuto o 5 minutos
- **Parada automática**: Se detiene cuando llega a cero
- **Alerta sonora**: Notificación audible al finalizar
- **Indicadores visuales**: Cambio de color conforme se agota el tiempo

### Personalización
- Configuración de tiempo en minutos (1-120)
- Texto personalizable para la tarea o actividad
- Sincronización entre vista normal y pantalla completa

## Uso

### Configuración Básica
1. Ingresa el tiempo deseado en minutos
2. Opcionalmente, añade un texto descriptivo de la tarea
3. Presiona "Iniciar" para comenzar el contador

### Controles Durante la Ejecución
- **Pausar/Reanudar**: Detiene temporalmente el contador
- **Reiniciar**: Vuelve al tiempo inicial configurado
- **Ajustes rápidos**: Añade tiempo adicional sin interrumpir el contador
- **Pantalla Completa**: Ideal para proyectar en clase

### Indicadores Visuales
- **Normal**: Tiempo en color oscuro
- **Advertencia**: Color naranja cuando quedan menos de 60 segundos
- **Finalizado**: Color rojo con animación pulsante al llegar a cero

## Instalación

### Opción 1: Descarga Directa
1. Descarga el archivo `index.html`
2. Abre el archivo en cualquier navegador web moderno
3. Listo para usar

### Opción 2: Servidor Local
```bash
# Si tienes Python instalado
python -m http.server 8000

# Si tienes Node.js instalado
npx serve .
```

Luego visita `http://localhost:8000` en tu navegador.

## Compatibilidad

### Navegadores Soportados
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Características por Navegador
- **Audio API**: Disponible en navegadores modernos
- **Pantalla Completa**: Soportada en todos los navegadores principales
- **Efectos Visuales**: CSS3 con degradado suave en navegadores compatibles

## Casos de Uso

### En el Aula
- Temporizador para exámenes y evaluaciones
- Control de tiempo en actividades grupales
- Gestión de presentaciones estudiantiles
- Pausas y descansos cronometrados

### Otros Contextos
- Reuniones y presentaciones
- Sesiones de trabajo enfocado (Pomodoro)
- Entrenamientos y ejercicios
- Cualquier actividad que requiera control de tiempo

## Estructura del Proyecto

```
timer/
├── index.html          # Aplicación completa (HTML + CSS + JS)
└── README.md          # Documentación del proyecto
```

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con gradientes y efectos
- **JavaScript ES6+**: Lógica del temporizador y controles
- **Web Audio API**: Generación de alertas sonoras
- **Fullscreen API**: Modo pantalla completa

## Características Técnicas

### Rendimiento
- Aplicación de una sola página (SPA)
- Sin dependencias externas
- Carga instantánea
- Funcionamiento offline

### Accesibilidad
- Controles intuitivos con iconos descriptivos
- Textos claros y legibles
- Indicadores visuales prominentes
- Compatibilidad con lectores de pantalla

## Personalización

El temporizador puede ser fácilmente personalizado modificando las variables CSS:

```css
/* Colores principales */
--primary-color: #667eea;
--secondary-color: #764ba2;
--accent-color: #fd7e14;
--danger-color: #dc3545;

/* Tipografía */
--font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--mono-font: 'SF Mono', Monaco, monospace;
```

## Contribución

Este proyecto está abierto a contribuciones. Algunas ideas para mejoras:

- Temas de color alternativos
- Sonidos de alerta personalizables
- Presets de tiempo comunes
- Integración con sistemas de gestión de aulas
- Versión multi-idioma

## Licencia

Este proyecto está disponible bajo la licencia MIT. Puedes usarlo, modificarlo y distribuirlo libremente para cualquier propósito, incluyendo uso comercial.

## Autor

Desarrollado para facilitar la gestión del tiempo en entornos educativos y profesionales.

---

**Versión**: 1.0.0  
**Última actualización**: Agosto 2025
