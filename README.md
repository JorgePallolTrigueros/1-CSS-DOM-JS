# Ejercicios de HTML, CSS, JavaScript y análisis de datos

Las cuatro primeras carpetas contienen prácticas de desarrollo web. Cada una conserva su enunciado y las capturas de referencia originales. Las tres últimas reúnen cuadernos de estudio de Python.

## Abrir las prácticas web

Descarga el repositorio y abre el `index.html` de la carpeta que quieras probar. No hace falta instalar paquetes ni conectarse a Internet. Para usar un servidor local, publica únicamente las carpetas 1 a 4 junto con `practicas.css`. Deja los datos y las copias privadas fuera de la raíz pública.

| Ejercicio | Qué probar |
| --- | --- |
| [1. Estructura HTML](1-HTML/README.md) | En [el blog](1-HTML/index.html), salta entre las entradas y comprueba el formulario con datos ficticios. El ejercicio mantiene la presentación nativa del navegador. |
| [2. Selectores y Flexbox](2-CSS/README.md) | En [Academia](2-CSS/index.html), cambia el ancho de la ventana para ver cómo se redistribuyen los materiales y el horario. Las horas y los días identifican las filas y columnas. |
| [3. Adivina el número](3-JS1/readme.md) | En [el juego](3-JS1/index.html), pulsa **Jugar**. Tienes cinco intentos para acertar un entero de 0 a 100. Las entradas inválidas conservan el intento. Cancelar termina la partida. |
| [4. Puntos por equipo](4-JS2/readme.md) | En [el marcador](4-JS2/index.html), compara las jornadas y los totales de nueve equipos. Pulsa **Ordenar por puntos** de nuevo para volver al orden inicial. |

El formulario valida nombre, correo y fecha de nacimiento sin enviar mensajes ni registrar suscripciones. Las dos ilustraciones SVG son locales. El juego conserva los cuadros `prompt` y `alert` que pide el enunciado. Si el navegador bloquea los diálogos, habilítalos para esta práctica. El número aleatorio sirve exclusivamente para el juego.

La lógica está separada de la interfaz. [juego.js](3-JS1/juego.js) expone `Juego.generarNumero()`, `Juego.validarEntrada(texto)` y `Juego.comparar(valor, secreto)`. La validación devuelve el entero o `null`. [puntos.js](4-JS2/puntos.js) expone `Marcador.puntuaciones` y `Marcador.sumarPuntos(equipos)`. Cada equipo produce un objeto nuevo con `equipo` y `puntosTotales`. Una lista de puntos vacía suma cero.

## Comprobar sin conexión

Desde la raíz, con Node.js 22 o posterior, ejecuta el siguiente comando.

```sh
node --test pruebas.cjs
```

Las pruebas comprueban referencias locales, etiquetas del formulario, estructura del horario, límites del juego, pistas, cancelación, acierto en el quinto intento y sumas sin mutar los equipos. Simulan los diálogos y el DOM en memoria. La revisión visual del diseño, la navegación con teclado en un navegador y la validación completa de HTML y CSS se realizan por separado. Los enlaces a los validadores están en los enunciados.

## Cuadernos y datos de estudio

- [Conocimientos de Python](5-Conocimientos_Python/) reúne dos cuadernos que hacen referencia a datos serializados de ejercicios.
- [Ciencia de datos](6%20-%20Ciencia%20de%20Datos/) contiene dos cuadernos sobre noticias, extracción y tratamiento de datos.
- [Aprendizaje automático](7-Machine/) contiene un cuaderno de análisis de texto y sentimiento.

Se preservan el código, los enunciados y las referencias de los cinco cuadernos. Se han retirado los resultados guardados, los contadores de ejecución y los metadatos de salida. La revisión fue estática. Los cuadernos pueden requerir bibliotecas, datos y servicios externos y no forman parte de las pruebas web.

El repositorio excluye los archivos locales `cajero.pkl`, `usuario_netflix_info.pkl`, `20minutos_1.csv`, `Tweets.csv`, `chromedriver.exe`, los puntos de control de Jupyter y la carpeta de respaldo `.estudio-local/`. Una clonación nueva no incluye estos archivos. No cargues objetos pickle de procedencia desconocida ni ejecutes controladores binarios guardados en proyectos. Si reproduces una práctica, revisa las celdas, utiliza un entorno aislado y aporta datos ficticios o autorizados con el formato esperado.

La exclusión afecta a la versión actual. Los archivos que ya se publicaron pueden seguir en el historial de Git. Antes de redistribuir un conjunto de datos o imágenes de referencia, comprueba los permisos y conserva las atribuciones originales.
