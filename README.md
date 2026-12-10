# Mimo — tienda de ropa de invierno

Web de presentación de **Mimo**, tienda de ropa de invierno para grandes y peques.

## Despliegue en Vercel

Esta versión está preparada como sitio estático. La carpeta **`public/`** contiene el sitio que Vercel debe publicar.

Configuración esperada del proyecto en Vercel:
- Framework Preset: **Other**
- Build Command: **`npm run build`**
- Output Directory: **`public`**
- Root Directory: **`./`**

El comando de build deja listo el despliegue estático; el sitio ya está dentro de `public/` y no necesita un servidor Node en producción.

## Qué incluye

- Página de inicio adaptable a celular, tablet y escritorio.
- Presentación de Mimo y categorías para grandes, peques, abrigos y tejidos.
- Sección de marca y contacto.
- Metadatos básicos para buscadores y redes.
- Estética provisoria: el branding final todavía está pendiente.

## Estructura

- `public/index.html`: página principal publicada.
- `public/styles.css`: estilos responsive.
- `app/`: versión Next.js anterior conservada como referencia durante el desarrollo.

Las fotografías actuales son referencias externas temporales. Antes de una campaña comercial conviene reemplazarlas por fotografías propias de prendas reales y contar con autorización de uso.

## Activar WhatsApp

En `public/index.html`, buscá la línea `const number = "";` y reemplazá las comillas vacías por el número de WhatsApp en formato internacional, solo dígitos (código de país + código de área + número). Después guardá y subí el cambio a GitHub.

## Próxima etapa: branding de Mimo

La identidad visual actual es provisoria. Queda pendiente definir estrategia y posicionamiento, público y surtido, tono de voz, logo y versiones, paleta final, tipografías, fotografía y aplicaciones de marca. Una vez definido, aplicaremos el sistema visual completo a la web.

## Próxima etapa: operación de la tienda

Antes de sumar funciones de venta habrá que confirmar catálogo real, fotos, talles, colores, precios, disponibilidad, WhatsApp y redes oficiales, horarios, entregas, cambios, devoluciones y medios de pago. Por ahora la web funciona como vidriera digital, sin carrito ni cobros.
