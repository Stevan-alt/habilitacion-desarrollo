# Panel de seguimiento de proyectos

Aplicación web hecha con React y Vite que muestra indicadores y el listado de proyectos, cargados de forma asíncrona desde un archivo JSON.

## Enlaces

- Repositorio: https://github.com/Stevan-alt/habilitacion-desarrollo
- Despliegue: https://habilitacion-desarrollo.vercel.app

## Tecnologías

- React 18
- Vite
- JavaScript (ES modules)
- CSS

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

Compilar para producción:

```bash
npm run build
npm run preview
```

## Funcionalidades

- Tarjetas de indicadores: total, pendientes, en progreso, finalizados y avance promedio.
- Listado de proyectos con estado, responsable, fecha límite y avance.
- Filtros por estado y por responsable.
- Mensajes de carga, error y sin datos.
- Botón para actualizar los datos.
- Diseño responsive.

## Consumo asíncrono

El servicio `src/services/proyectosService.js` usa `fetch` con `async/await` para leer `public/data/proyectos.json`. El hook `src/hooks/useProyectos.js` controla los estados `cargando`, `error` y los datos mediante `useState` y `useEffect`. Si la respuesta falla o el formato no es válido, se muestra un mensaje de error con opción de reintentar.

## Estructura

```
src/
  components/
  hooks/
  services/
public/
  data/proyectos.json
```

## Autor

Stevan Marcon Márquez
