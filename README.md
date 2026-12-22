# OM Studio · Portafolio
Vite + JavaScript sin framework. `npm i && npm run dev`.

- `src/datos.js`: proyectos y servicios. Para agregar uno, sumalo ahí y poné sus capturas en `public/img` (`id.webp` 1280×800 e `id-m.webp`, el iPhone de 380×791).
- `src/intro.js`: animación de entrada con el logo original.
- `neon/index.mjs`: API (Neon Function `api`, proyecto "OM Studio"). Guarda en las tablas `mensajes` y `likes`. Si agregás un proyecto, sumá su id ahí y en el `check` de la tabla `likes`.

Leer mensajes desde Neon: `select * from mensajes order by creado desc;`
