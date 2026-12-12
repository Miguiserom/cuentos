# Tinta y píxel

Web estática (HTML + CSS + JS, sin instalar nada). Funciona tal cual en GitHub Pages.

La portada de la home es una calavera estilo dither (`portadas/calavera.jpg`), con deslizador antes/después. Debajo de la portada va la barra de tipos de cuento, y luego la rejilla de cuentos.

## Estructura
```
cuentos/
├─ index.html          página única
├─ css/estilo.css      todo el diseño
├─ js/efectos.js       efectos pixel / dither / ascii y portadas de relleno
├─ js/app.js           páginas, filtros por género y deslizador
├─ data/cuentos.js     LOS CUENTOS (aquí se añade contenido)
└─ portadas/           imágenes: <id>.jpg y calavera.jpg
```

## Añadir un cuento
1. Abre `data/cuentos.js`, copia un bloque `{…}` y pégalo al final (antes de `];`), con una coma entre bloques.
2. Cambia `id` (minúsculas y guiones, p. ej. `la-casa-vacia`), `titulo`, `genero`, `min` y `texto`.
3. Un género nuevo aparece solo en la barra superior.

## Añadir una portada
- Guarda la imagen en `portadas/` con el nombre del id: `portadas/la-casa-vacia.jpg` (mejor horizontal, ~1100×480).
- Si no existe, la web dibuja una portada de relleno según el género.
- La calavera de la home es `portadas/calavera.jpg` (~1100×560). Sin ella se ve una calavera de relleno.

## Publicar en GitHub Pages
1. Crea un repositorio y sube el contenido de esta carpeta (que `index.html` quede en la raíz).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. En uno o dos minutos la web estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Probar en local
Con doble clic en `index.html` las portadas propias pueden no cargar (restricción del navegador). Para probar: `python -m http.server` dentro de la carpeta y abre `http://localhost:8000`.
