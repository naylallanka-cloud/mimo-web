# Mimo — tienda de ropa de invierno

Base inicial de la web de **Mimo**, construida con Next.js App Router y preparada para desplegar en Vercel.

## Enfoque de esta primera etapa

La recomendación es lanzar primero una **vidriera digital**: una página rápida, adaptable a celulares, que explique qué ofrece Mimo, muestre sus categorías y permita consultas. No conviene sumar todavía carrito, cobros ni inventario automatizado porque faltan definir surtido, stock, talles, entregas y medios de pago.

Así evitamos publicar información inventada y no agregamos complejidad operativa antes de validar cómo van a comprar los clientes.

## Qué incluye

- Página de inicio responsive para celular, tablet y escritorio.
- Presentación de la propuesta de Mimo.
- Categorías para grandes, peques, abrigos y tejidos.
- Sección de contacto con WhatsApp configurable.
- Metadata básica para buscadores y vistas previas al compartir.
- Ícono del sitio.
- Estética provisoria y fácil de modificar.
- Sin carrito, pagos, inventario ni precios ficticios.

Las fotografías actuales son referencias externas temporales. Antes de una campaña comercial conviene reemplazarlas por fotografías propias de prendas reales y contar con autorización de uso.

## Tecnología y requisitos

- Next.js 16.5.1
- React 19.3.1
- TypeScript
- Node.js 20.9 o superior
- npm

## Probar el proyecto en tu computadora

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

Para comprobar el proyecto antes de publicar:

```bash
npm run typecheck
npm run build
```

## Activar WhatsApp

El sitio no muestra un número inventado. Para habilitar el contacto:

1. En Vercel, entrá al proyecto y abrí **Settings → Environment Variables**.
2. Agregá la variable `NEXT_PUBLIC_WHATSAPP_NUMBER`.
3. Cargá el número en formato internacional, solo dígitos: código de país + código de área + número. No uses `+`, espacios ni guiones.
4. Volvé a desplegar el proyecto.

En desarrollo local podés copiar `.env.example` a `.env.local` y completar allí el número. El ejemplo del archivo es solo una guía de formato, no un número real.

## Desplegar en Vercel

1. Entrá a Vercel e importá el repositorio `naylallanka-cloud/mimo-web` desde GitHub.
2. Seleccioná la rama `main` y mantené el directorio raíz `./`.
3. Vercel detectará Next.js automáticamente. No hace falta crear un `vercel.json` ni definir comandos especiales.
4. Agregá `NEXT_PUBLIC_WHATSAPP_NUMBER` cuando esté confirmado el número de atención.
5. Presioná **Deploy**.

Los nuevos commits en la rama conectada pueden generar despliegues automáticos.

## Pendiente: terminar el branding de Mimo

La identidad visual del sitio es **provisoria**. No hay que considerarla la marca definitiva. Esta etapa de branding queda pendiente y debe resolverse antes de cerrar el diseño final:

1. **Estrategia y posicionamiento:** qué diferencia a Mimo, qué necesidad resuelve y qué promesa real puede sostener.
2. **Público y surtido:** cómo se organiza la oferta para grandes y peques, edades, talles, categorías y rango de precios.
3. **Identidad verbal:** personalidad, tono de voz, mensajes principales y palabras que representan a Mimo.
4. **Identidad visual:** logo principal y versiones, paleta final, tipografías, recursos gráficos y reglas de uso.
5. **Fotografía:** estilo de imágenes, fondos, modelos y presentación de las prendas.
6. **Aplicaciones:** etiquetas, packaging, redes sociales, cartelería y piezas publicitarias.

Cuando esas decisiones estén tomadas, aplicaremos el sistema visual definitivo a la web de forma consistente.

## Pendiente: operación de la tienda

Antes de convertir la vidriera en un canal de venta completo habrá que confirmar:

- Catálogo real: fotos, nombres, talles, colores, variantes, precios y disponibilidad.
- WhatsApp y redes oficiales.
- Horarios y zona de atención.
- Retiro, envíos, cambios y devoluciones.
- Medios de pago.
- Si el volumen de prendas justifica sumar inventario y checkout online.

## Estructura principal

- `app/page.tsx`: portada y secciones de la web.
- `app/globals.css`: estilos y adaptación responsive.
- `app/layout.tsx`: idioma y metadatos.
- `app/icon.svg`: ícono del sitio.
- `.env.example`: ejemplo de configuración de WhatsApp.

**Criterio de trabajo:** primero una vidriera clara, útil y honesta; después el branding completo; finalmente, con el catálogo y la operación definidos, evaluamos las funciones de e-commerce.
