# MESA360 · Menú QR para todos

Prototipo académico (Universidad Técnica de Machala, Herramientas para el diseño gráfico, Grupo 1, 2026-2).
Menú digital por QR que se adapta a quien lo lee: letra grande, lectura fácil, alto contraste,
lectura en voz alta y llamado al mesero sin hablar.

El menú usa la página "Cerdo" de la carta de Rukito, copiada de una foto; los precios están por confirmar con el local. Los pedidos son de demostración. La carta no indica alérgenos, así que los filtros están ocultos (`alergenosConfirmados` en `datos.js`). Los platos aún no tienen foto real. Las imágenes de `fotos/` son referenciales, generadas con IA (Figma AI), y solo se usan en el ejemplo de realidad aumentada y en la página de la empresa.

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
| `plato-ra.html`, `.js`, `.css` | Plato en 3D y realidad aumentada, con ingredientes y alérgenos |
| `modelos/` | Modelos 3D (`.glb`) y `generador.html`, la página que dibuja el encebollado por código |
| `vendor/` | [`<model-viewer>`](https://modelviewer.dev/) 4.4.0 de Google, licencia Apache 2.0 |
| `empresa/` | Página de MESA360 como empresa: servicio, restaurantes, reseñas, planes y contacto. Los textos que cambian están en `empresa/datos-empresa.js`, los colores y los logos en `empresa/marca.css` |
| `qr/` | `empresa` abre la página de la empresa. `mesa-NN` son los códigos QR por mesa en SVG (para Illustrator e impresión) y PNG |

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

## Realidad aumentada

- Un plato muestra el botón *Ver en mi mesa* cuando tiene el campo `ra` en `datos.js`. El encebollado está en `ejemplosRA`, fuera de la carta. El campo lleva modelo, medida y punto de cada ingrediente (metros).
- En Android con Chrome y ARCore se ven los números de los ingredientes sobre el plato. En iPhone se abre el visor del sistema, que muestra solo el plato.
- Necesita HTTPS (GitHub Pages lo da). Los modelos deben medir lo que mide el plato real.
- El encebollado es un modelo propio y referencial, hecho por código. Para otro plato sirve un `.glb` escaneado con el celular.

## Publicar en GitHub Pages

1. Repositorio `mesa360` en la cuenta `Octavio580` con estos archivos en la rama `main`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Dirección final: `https://octavio580.github.io/mesa360/`.
