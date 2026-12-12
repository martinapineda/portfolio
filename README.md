# Portfolio · Sistemas

Portfolio personal hecho con **React + Vite**, publicado en **Vercel**.

## Comandos

```sh
npm install      # una sola vez
npm run dev      # servidor local con recarga en vivo
npm test         # verifica datos y recursos
npm run build    # genera dist/
npm run cv       # regenera public/assets/cv.pdf desde src/data.js
```

## Personalizar

Todo el contenido editable está en **`src/data.js`**: perfil, habilidades, categorías y proyectos. Reemplazá los textos entre corchetes con datos reales. `pending: true` muestra «Por completar» en la ficha.

Los textos fijos de cada sección están en `src/App.jsx`, `src/Projects.jsx` y `src/Contact.jsx`. Los estilos, en `src/styles.css`.

El CV es `public/assets/cv.pdf`. Reemplazalo por el tuyo y poné `cvIsTemplate: false`.

## Publicación

Vercel está conectado al repositorio de GitHub: cada push a `main` compila (`npm run build`) y publica `dist/`. Vercel detecta Vite solo, sin configuración extra.

El formulario de contacto no tiene backend: con `profile.email` completo abre el cliente de correo del visitante; sin email, copia el mensaje.

La fuente Manrope se distribuye bajo SIL Open Font License (`src/assets/FONT-LICENSE.txt`).
