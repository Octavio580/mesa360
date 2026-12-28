# MESA360 · Menú QR para todos

Prototipo académico (Universidad Técnica de Machala, Herramientas para el diseño gráfico, Grupo 1, 2026-2).
Menú digital por QR que se adapta a quien lo lee: letra grande, lectura fácil, alto contraste,
lectura en voz alta y llamado al mesero sin hablar.

El menú usa la página "Cerdo" de la carta de Rukito, copiada de una foto; los precios están por confirmar con el local. Los pedidos son de demostración. La carta no indica alérgenos, así que los filtros están ocultos (`alergenosConfirmados` en `datos.js`). Los platos aún no tienen foto real. Las imágenes de `fotos/` son referenciales, generadas con IA (Figma AI), y solo se usan en el ejemplo de realidad aumentada y en la página de la empresa.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | Menú del cliente (bienvenida, menú, pedido, confirmación, mesero) |
| `panel.html` | Panel del restaurante: llamados y pedidos |
| `estilos.css` | Tokens (mismos nombres que las variables de Figma) y estilos |
| `datos.js` | Restaurante, categorías, platos y filtros. Aquí se cambian los platos |
| `app.js` | Lógica: modos, filtros, voz, pedido |
| `plato-ra.html`, `.js`, `.css` | Plato en 3D y realidad aumentada, con ingredientes y alérgenos |
| `modelos/` | Modelos 3D (`.glb`) y `generador.html`, la página que dibuja el encebollado por código |
| `vendor/` | [`<model-viewer>`](https://modelviewer.dev/) 4.4.0 de Google, licencia Apache 2.0 |
| `empresa/` | Página de MESA360 como empresa: servicio, restaurantes, reseñas, planes y contacto. Los textos que cambian están en `empresa/datos-empresa.js`, los colores y los logos en `empresa/marca.css` |
| `qr/` | `empresa` abre la página de la empresa. `mesa-NN` son los códigos QR por mesa en SVG (para Illustrator e impresión) y PNG |

## Cómo se usa

- Mesa: `?mesa=04` al final de la dirección. Cada QR de `qr/` ya trae su mesa.
- Fotos reales: agrega la imagen en una carpeta `fotos/` y en `datos.js` pon `foto: "fotos/ceviche.jpg"` al plato.
- El panel lee los pedidos guardados en el mismo navegador. Para la demostración, abre el menú y el panel en dos pestañas del mismo equipo o teléfono.

## Realidad aumentada

- Un plato muestra el botón *Ver en mi mesa* cuando tiene el campo `ra` en `datos.js`. El encebollado está en `ejemplosRA`, fuera de la carta. El campo lleva modelo, medida y punto de cada ingrediente (metros).
- En Android con Chrome y ARCore se ven los números de los ingredientes sobre el plato. En iPhone se abre el visor del sistema, que muestra solo el plato.
- Necesita HTTPS (GitHub Pages lo da). Los modelos deben medir lo que mide el plato real.
- El encebollado es un modelo propio y referencial, hecho por código. Para otro plato sirve un `.glb` escaneado con el celular.

## Publicar en GitHub Pages

1. Repositorio `mesa360` en la cuenta `Octavio580` con estos archivos en la rama `main`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Dirección final: `https://octavio580.github.io/mesa360/`.
