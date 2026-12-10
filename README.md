# Lista de Tareas

Por Álvaro Ortega Hamel

Aplicación web simple e interactiva para gestionar tareas, construida con **React** y **Vite**. Permite agregar nuevas tareas desde un formulario, visualizarlas en pantalla y eliminarlas de forma individual.

## Funcionalidades

- Escribir una tarea en un campo de texto y agregarla a la lista.
- Visualizar todas las tareas agregadas en pantalla (o un mensaje cuando no hay tareas).
- Eliminar tareas haciendo clic en su botón correspondiente.
- Interfaz ordenada, legible y centrada con estilos CSS propios.

## Instalación y ejecución

1. **Clonar o descargar el proyecto** y abrir una terminal en la carpeta raíz (`evaluacion-react`):

   ```bash
   cd evaluacion-react
   ```

2. **Instalar las dependencias**:

   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**:

   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**: visita la URL local que muestra Vite en la terminal (por lo general `http://localhost:5173`).

Para generar una versión optimizada de producción, se puede ejecutar `npm run build`.

## Estructura del proyecto

- `src/App.jsx`: componente principal que concentra el estado y la lógica de la aplicación.
- `src/TaskList.jsx`: componente encargado de renderizar la lista de tareas y disparar la eliminación.
- `src/App.css`: estilos propios para el contenedor principal, formulario, elementos de la lista y botones.
- `src/index.css`: estilos globales importados desde el punto de entrada.
- `src/main.jsx`: punto de entrada de la aplicación en React.

## Flujo de la aplicación y componentes principales

1. **Estado en `App.jsx`**:
   - Se utiliza `useState` para almacenar el arreglo de `tasks` y el valor actual del campo de texto (`inputValue`).
   - Al enviar el formulario (`onSubmit`), se valida que el texto no esté vacío, se crea una nueva tarea con un identificador único y se actualiza el estado de `tasks` sin mutar el arreglo anterior.
   - Al eliminar una tarea, se filtra el arreglo de `tasks` excluyendo el elemento seleccionado y se actualiza el estado, lo que provoca un nuevo renderizado automático.

2. **Renderizado en `TaskList.jsx`**:
   - Recibe `tasks` y la función para eliminar mediante *props*.
   - Si la lista está vacía, muestra un mensaje informativo; si tiene elementos, los recorre con `.map()` usando una `key` única por tarea y asocia el evento `onClick` del botón de eliminar.

## Decisiones de diseño

- **Separación en dos componentes (`App.jsx` y `TaskList.jsx`)**: separa la gestión del estado y las acciones (`App`) de la presentación de la lista (`TaskList`), haciendo el código más modular, legible y fácil de mantener.
- **HTML semántico**: uso de etiquetas como `<main>`, `<header>`, `<form>`, `<label>`, `<ul>`, `<li>` y `<button>` para dar estructura clara y mejorar la accesibilidad.
- **Estilos propios en CSS (`App.css`)**: diseño limpio y centrado con un ancho acotado para facilitar la lectura, usando Flexbox para alinear el formulario y cada fila de tarea con su botón de eliminar. Botones con colores intuitivos: en tonos verdes para Agregar y en tonos rojos para Eliminar tareas.

