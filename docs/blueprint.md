# **App Name**: CieloCalc Pro

## Core Features:

- Configuración de Techo: Permite a los usuarios ingresar las medidas de ancho, largo y altura del cielo raso, así como seleccionar el tipo de panel (12.5mm, 15mm, u otros) para una base de cálculo precisa.
- Motor de Cálculo de Materiales Inteligente: Una herramienta IA que, basada en las dimensiones y el tipo de panel, calcula automáticamente perfiles principales y secundarios, la cantidad exacta de paneles y sus cortes (considerando junta tomada), tornillos, alambres/suspensiones y otros accesorios necesarios.
- Resumen Detallado de Materiales: Muestra un resumen claro y conciso de los materiales requeridos, incluyendo cantidad y descripción (sin precios ni stock), actualizándose dinámicamente con cualquier cambio en las medidas o selecciones.
- Gestión de Proyectos: Permite a los usuarios autenticados guardar sus cálculos como proyectos en Firestore y acceder a un historial completo para futura referencia y fácil recuperación.
- Autenticación de Usuarios: Sistema robusto de registro e inicio de sesión para que los usuarios puedan gestionar y acceder de forma segura a sus proyectos personalizados y configuraciones.
- Sincronización de Proyectos en Tiempo Real: Aprovecha las capacidades de tiempo real de Firestore para sincronizar instantáneamente los cambios en los proyectos guardados a través de todos los dispositivos del usuario.

## Style Guidelines:

- Primary color: Un rojo audaz (#FF0000) que encarna la identidad de marca de Redarquimax, utilizado para elementos interactivos clave, titulares destacados y botones de llamada a la acción. (HSL: 0, 100%, 50%).
- Background color: Un rojo muy claro y desaturado (#FAF5F5) para el fondo principal de la aplicación, que proporciona una sensación limpia y expansiva mientras mantiene sutilmente el matiz del color primario. (HSL: 0, 15%, 98%).
- Accent color: Un magenta-rosado vibrante (#CC6699) derivado analógicamente del rojo primario, utilizado para resaltar información secundaria o estados activos con un contraste distinto pero armonioso. (HSL: 330, 50%, 60%).
- Supporting colors: Gris oscuro (#4D4D4D) para el texto del cuerpo y elementos secundarios de la interfaz de usuario, garantizando una excelente legibilidad, y blanco puro (#FFFFFF) para fondos de componentes y separaciones limpias, en coherencia con la paleta de colores de Redarquimax.
- Body and headline font: 'Inter' (sans-serif) para una visualización de texto moderna, objetiva y altamente legible, adecuada para datos técnicos y resultados de cálculo.
- Utilizar un conjunto consistente de iconos de estilo lineal, limpios y modernos, para representar entradas, funciones y tipos de materiales, mejorando la claridad visual sin saturar la interfaz.
- Un diseño responsivo y adaptable que garantiza una experiencia de usuario óptima tanto en la web como en dispositivos móviles, destacando un encabezado claro con el logo de Redarquimax, secciones de entrada bien definidas y un área prominente para mostrar los resultados del cálculo.
- Micro-animaciones sutiles y funcionales para proporcionar retroalimentación al usuario, como indicadores de carga durante los cálculos o transiciones suaves al guardar proyectos, mejorando la interactividad y la percepción de fluidez.