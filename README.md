# PAQ'LUIS · Landing

Sitio estático (HTML + CSS + JS puro). Sin build, sin Node, sin dependencias. GitHub Pages publica la raíz del repo en `paqueluis.com.ar`.

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | Marcado, textos fijos (h1, subtítulo, cierre) y el modal |
| `css/styles.css` | Todos los estilos y las `@font-face` |
| `js/data.js` | **Archivo a editar para productos, precios y links**: WhatsApp, productos, combos, canales, redes. Los textos de portada (título, subtítulo, cierre) están en `index.html` |
| `js/app.js` | Render de la carta, links de WhatsApp y modal de detalle. No poner contenido acá |
| `img/` | Fotos de productos (preferible WebP, hasta 150 KB cada una) |
| `fonts/` | Fuentes woff2 propias |

## Agregar un producto

1. Copiá un bloque existente de `PRODUCTOS` (o `COMBOS`) en `js/data.js`.
2. Poné la foto en `img/`, preferible WebP, de hasta 150 KB.
3. Completá `foto`, `ancho` y `alto` (tamaño real en píxeles), `nombre`, `detalle` y `opciones`.

## Cambiar de rama (mudarnos)

Una rama es una línea de trabajo aparte: lo que hagas en ella no toca `main`.

```bash
git status                     # ver qué hay pendiente ANTES de moverte
git branch --show-current      # en qué rama estoy
git branch -a                  # ramas locales y remotas
git fetch origin               # actualizar la lista de ramas remotas

git switch main                            # ir a una rama que ya existe
git switch -c tipo/nombre-en-espanol       # crear una rama nueva desde donde estoy y moverme a ella
git switch -                               # volver a la rama anterior
```

Notas:

- Los archivos modificados sin commitear **viajan con vos** a la otra rama si no chocan con ella. Si git se queja, guardalos un rato con `git stash` y recuperalos con `git stash pop`.
- Nombre de rama: `tipo/descripcion-corta-en-español-con-guiones`, por ejemplo `refactor/separar-archivos-estaticos`, `feat/agregar-producto-pan-de-jamon` o `fix/precio-combo-6`.

## Probar en local los cambios de cualquier rama

No hay nada que instalar: alcanza con Python 3.

1. Ir a la rama que querés probar:

   ```bash
   cd ~/repos/paqluis
   git fetch origin                                  # si la rama está en GitHub y no la tenés
   git switch refactor/separar-archivos-estaticos    # ejemplo: la rama actual
   ```

2. Levantar un servidor local desde la raíz del repo:

   ```bash
   python3 -m http.server 8765
   ```

   Si el puerto está ocupado, usá otro (`8766`, `9000`...). No abras `index.html` con doble clic: usá el servidor, así las rutas `css/`, `js/`, `img/` y `fonts/` se comportan igual que en producción.

3. Abrir <http://localhost:8765> y revisar:
   - Hero, cinta, productos, combos y footer.
   - Tocar una foto: se abre el modal; probar zoom, `Esc` y que el foco vuelva a la foto.
   - Cada botón de WhatsApp abre `wa.me/<número>?text=...` con el texto correcto.
   - Vista móvil de 375 px (DevTools → modo responsive).
   - Pestaña Network: sin pedidos a Google Fonts.
   - `Ctrl+U`: el `<head>` trae `canonical` y las etiquetas `og:` con `https://paqueluis.com.ar/`.

4. Si no ves los cambios, recargá sin caché con `Ctrl+Shift+R`. Para cortar el servidor: `Ctrl+C`.

5. Volver a la rama principal:

   ```bash
   git switch main
   ```

### Probar otra rama sin dejar la tuya

Con `git worktree` se abre la otra rama en una carpeta aparte, sin tocar lo que tenés a medias:

```bash
git worktree add ../paqluis-prueba nombre-de-la-rama
cd ../paqluis-prueba && python3 -m http.server 8766
# al terminar:
cd ~/repos/paqluis && git worktree remove ../paqluis-prueba
```

## Convenciones

- Commits en [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/): el prefijo (`feat`, `fix`, `refactor`, `perf`, `docs`...) va en inglés porque es parte del estándar; la descripción y el cuerpo, en español.
- Ramas y mensajes de commit en español.
- Sin líneas `Co-Authored-By` ni atribución de IA.
- No se hace `git push` ni deploy sin pedirlo explícitamente.
