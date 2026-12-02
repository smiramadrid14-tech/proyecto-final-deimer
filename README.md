================================================================================
SISTEMA WEB DE SEGUIMIENTO DE MANTENIMIENTO
================================================================================

Programa: Análisis y Desarrollo de Software (ADSO) - CTMA
Institución: Servicio Nacional de Aprendizaje (SENA)
Competencia / Curso: Programación con JavaScript
Instructor: Deimer Miranda Montoya, MSc.(c).


--------------------------------------------------------------------------------
INTEGRANTES DEL EQUIPO
--------------------------------------------------------------------------------
- Santiago Mira Madrid
- Camilo Orlando López Alzate


--------------------------------------------------------------------------------
DESCRIPCIÓN DEL PROYECTO
--------------------------------------------------------------------------------
El Sistema Web de Seguimiento de Mantenimiento es una aplicación interactiva desarrollada con tecnologías web estándar (HTML5, CSS3 y JavaScript puro). Su propósito principal es optimizar la gestión de soporte tecnológico de una empresa, permitiendo registrar solicitudes de mantenimiento de equipos, clasificar su nivel de urgencia, calcular costos automáticamente y realizar consultas dinámicas sin necesidad de recargar la página.


--------------------------------------------------------------------------------
FUNCIONALIDADES PRINCIPALES
--------------------------------------------------------------------------------

1. Registro de Solicitudes y Validaciones:
- Permite ingresar el código único de la solicitud, el nombre del equipo, el tipo de equipo, las horas estimadas de trabajo y el nivel de afectación (escala del 1 al 5).
- Validación de datos: Verifica que no existan campos vacíos, impide el registro de códigos duplicados, asegura que las horas sean números enteros mayores a cero y valida que el nivel de afectación sea un entero entre 1 y 5. Muestra mensajes informativos en caso de error.
- Cada solicitud se almacena como un objeto literal dentro de un array principal en memoria.

2. Cálculo Automático de Prioridad y Costos:
Al registrar un equipo, el sistema determina su prioridad y tarifa según las siguientes reglas de negocio:

   Tarifas por Tipo de Equipo:
   * E01 - Computador de escritorio: $30.000 por hora
   * E02 - Computador portátil: $35.000 por hora
   * E03 - Impresora: $25.000 por hora
   * E04 - Equipo de red: $40.000 por hora
   * E05 - Servidor: $60.000 por hora

   Clasificación de Prioridad y Recargos:
   * Nivel 1 y 2 (Fallas menores): Prioridad Baja -> Costo Final = horas * tarifa
   * Nivel 3 (Funcionamiento limitado): Prioridad Media -> Costo Final = horas * tarifa
   * Nivel 4 y 5 (Fallas graves): Prioridad Alta -> Costo Final = (horas * tarifa) * 1.15 (Recargo del 15%)

3. Consultas Dinámicas (Métodos de Arrays):
Las consultas procesan la información en tiempo real sin alterar ni eliminar los registros del array original:
- Listado de nombres con map(): Extrae y visualiza únicamente los nombres de todos los equipos registrados en la plataforma.
- Filtrado por prioridad con filter(): Permite filtrar la tabla de solicitudes según su urgencia (Baja, Media, Alta o Todas).
- Búsqueda por código con find(): Localiza una solicitud específica mediante su código único y despliega su información detallada, o notifica si el código no existe.

4. Indicadores Generales y Reinicio:
- Resumen en tiempo real: Mediante ciclos y acumuladores, el sistema calcula el total de solicitudes registradas, la cantidad de solicitudes de prioridad alta, la sumatoria de horas estimadas y el costo total de todos los servicios (manteniendo los valores globales independientemente de los filtros aplicados).
- Reinicio del sistema: Incluye una opción para limpiar todos los registros almacenados y restablecer la interfaz a su estado inicial.


--------------------------------------------------------------------------------
FLUJO DE EJECUCIÓN DEL SISTEMA
--------------------------------------------------------------------------------
1. Entrada de datos: El usuario diligencia el formulario de "Nueva solicitud" y activa el evento de registro mediante addEventListener().
2. Validación y procesamiento: JavaScript captura los valores del DOM, ejecuta las validaciones correspondientes y, si todo es correcto, invoca las funciones encargadas de asignar la prioridad y calcular el costo final.
3. Almacenamiento: Se construye el objeto literal de la solicitud y se inserta en el array general.
4. Actualización de la interfaz (DOM): Se renderiza nuevamente la tabla de solicitudes, se actualiza la lista de equipos registrados mediante map() y se recalculan los indicadores del resumen general.
5. Interacción y consulta: El usuario puede filtrar registros, buscar por código específico o limpiar la base de datos en memoria en cualquier momento.


--------------------------------------------------------------------------------
ESTRUCTURA DEL PROYECTO
--------------------------------------------------------------------------------
El código fuente está organizado de manera modular separando estructura, presentación y lógica:

proyecto-final/
|-- index.html          (Estructura semántica y elementos de la interfaz)
|-- css/
|   |-- estilos.css     (Estilos visuales, diseño responsivo y colores)
|-- js/
|   |-- app.js          (Lógica de negocio, validaciones, métodos de arrays y DOM)
|-- Readme.md           (Documentación del proyecto)


--------------------------------------------------------------------------------
TECNOLOGÍAS Y CONCEPTOS APLICADOS
--------------------------------------------------------------------------------
- HTML5: Formularios, tablas dinámicas y estructura semántica.
- CSS3: Diseño de interfaz limpia y adaptable.
- JavaScript (ES6+ Vanilla):
  * Manipulación directa del DOM sin recarga de página.
  * Gestión de eventos con addEventListener().
  * Programación modular mediante funciones propias con responsabilidades únicas.
  * Estructuras de datos (Arrays y Objetos Literales).
  * Métodos de procesamiento de arrays: map(), filter() y find() con callbacks tradicionales.
  * Estructuras condicionales, ciclos y acumuladores.
================================================================================