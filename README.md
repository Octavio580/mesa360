# MESA360 · Menú QR para todos

Prototipo académico (Universidad Técnica de Machala, Herramientas para el diseño gráfico, Grupo 1, 2026-2).
Menú digital por QR que se adapta a quien lo lee: letra grande, lectura fácil, alto contraste,
lectura en voz alta y llamado al mesero sin hablar.

Los platos, precios y pedidos son datos de demostración. Las fotos de `fotos/` son imágenes referenciales generadas con IA (Figma AI); conviene reemplazarlas por fotos reales del restaurante.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | Menú del cliente (bienvenida, menú, pedido, confirmación, mesero) |
| `panel.html` | Panel del restaurante: cambios de mesa, llamados, pedidos y cuentas abiertas |
| `estilos.css` | Tokens (mismos nombres que las variables de Figma) y estilos |
| `datos.js` | Restaurante, categorías, platos y filtros. Aquí se cambian los platos |
| `app.js` | Lógica: modos, filtros, voz, pedido, cambio de mesa |
| `cuentas.js` | Cuentas de los clientes y conexión entre celulares |
| `firebase-reglas.json` | Reglas de seguridad para la base de Firebase |
| `qr/` | Códigos QR por mesa en SVG (para Illustrator e impresión) y PNG |

## Cómo se usa

- Mesa: `?mesa=04` al final de la dirección. Cada QR de `qr/` ya trae su mesa.
- Fotos reales: agrega la imagen en una carpeta `fotos/` y en `datos.js` pon `foto: "fotos/ceviche.jpg"` al plato.
- Sin base de datos, el panel solo ve los pedidos del mismo navegador: abre el menú y el panel en dos pestañas del mismo equipo.
- Con base de datos, funciona entre celulares distintos (ver abajo).

## Cambio de mesa

El pedido pertenece a la cuenta del cliente, no a la mesa. Si alguien pide en la Mesa 01 y luego escanea la Mesa 02,
el menú pregunta si se cambió. Al confirmar, sus pedidos y su cuenta pasan a la Mesa 02 y el panel muestra la mesa anterior
tachada y la nueva resaltada, con la indicación para cocina o para el mesero.

- Sin cámara: Pedido → *Me cambié de mesa* y elegir el número.
- Sin celular: el mesero lo mueve desde *Cuentas abiertas* en el panel.
- Si la mesa nueva ya tiene otra cuenta, las dos siguen separadas.
- Límite: el celular reconoce la cuenta por el navegador. Si el cliente escanea con otro navegador o en modo incógnito, el cambio lo hace el mesero.

## Conectar celulares distintos (Firebase, plan gratuito)

1. En [console.firebase.google.com](https://console.firebase.google.com) crea un proyecto y dentro una *Realtime Database* en modo bloqueado.
2. En la pestaña *Reglas* pega el contenido de `firebase-reglas.json` y publica.
3. Copia la dirección de la base en `baseDatos`, dentro de `datos.js`.

Es una demostración sin inicio de sesión: cualquiera con la dirección puede ver y agregar pedidos del día, pero no borrarlos
ni modificarlos. No se guardan nombres ni datos personales. Un restaurante real necesitaría acceso con usuario para el personal.

## Publicar en GitHub Pages

1. Repositorio `mesa360` en la cuenta `Octavio580` con estos archivos en la rama `main`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Dirección final: `https://octavio580.github.io/mesa360/`.
