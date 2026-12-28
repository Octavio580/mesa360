# MESA360 · Menú QR para todos

Prototipo académico (Universidad Técnica de Machala, Herramientas para el diseño gráfico, Grupo 1, 2026-2).
Menú digital por QR que se adapta a quien lo lee: letra grande, lectura fácil, alto contraste,
lectura en voz alta y llamado al mesero sin hablar.

Los platos, precios y pedidos son datos de demostración. Las fotos de `fotos/` son imágenes referenciales generadas con IA (Figma AI); conviene reemplazarlas por fotos reales del restaurante.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | Menú del cliente (bienvenida, menú, pedido, confirmación, mesero) |
| `panel.html` | Panel del restaurante: llamados y pedidos |
| `estilos.css` | Tokens (mismos nombres que las variables de Figma) y estilos |
| `datos.js` | Restaurante, categorías, platos y filtros. Aquí se cambian los platos |
| `app.js` | Lógica: modos, filtros, voz, pedido |
| `empresa/` | Página de MESA360 como empresa: servicio, restaurantes, reseñas, planes y contacto. Los textos que cambian están en `empresa/datos-empresa.js`, los colores en `empresa/marca.css` y el logo en `empresa/logo.svg` |
| `qr/` | `empresa` abre la página de la empresa. `mesa-NN` son los códigos QR por mesa en SVG (para Illustrator e impresión) y PNG |

## Cómo se usa

- Mesa: `?mesa=04` al final de la dirección. Cada QR de `qr/` ya trae su mesa.
- Fotos reales: agrega la imagen en una carpeta `fotos/` y en `datos.js` pon `foto: "fotos/ceviche.jpg"` al plato.
- El panel lee los pedidos guardados en el mismo navegador. Para la demostración, abre el menú y el panel en dos pestañas del mismo equipo o teléfono.

## Publicar en GitHub Pages

1. Repositorio `mesa360` en la cuenta `Octavio580` con estos archivos en la rama `main`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Dirección final: `https://octavio580.github.io/mesa360/`.
