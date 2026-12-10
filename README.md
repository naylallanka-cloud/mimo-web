# Mimo — tienda de ropa de invierno

Base inicial de la web de Mimo, construida con Next.js App Router y preparada para desplegar en Vercel.

## Qué incluye esta primera etapa

- Página de inicio adaptable a celular, tablet y escritorio.
- Secciones de presentación, categorías y contacto.
- Metadata básica para buscadores y vistas previas al compartir.
- Identidad visual temporal y deliberadamente neutra.
- Acceso a WhatsApp preparado mediante una variable de entorno.
- Sin carrito, pagos, inventario ni precios ficticios.

## Requisitos

- Node.js 20.9 o superior.
- npm.

## Probar el proyecto

1. Instalar dependencias con \`npm install\`.
2. Copiar \`.env.example\` a \`.env.local\` cuando tengas el número de WhatsApp de la tienda.
3. Completar \`NEXT_PUBLIC_WHATSAPP_NUMBER\` con el número en formato internacional, solo dígitos y sin espacios, guiones ni el signo +.
4. Iniciar con \`npm run dev\`.
5. Abrir \`http://localhost:3000\`.

También se puede ejecutar \`npm run build\` para comprobar la compilación de producción.

## Desplegar en Vercel

1. Entrar a Vercel e importar el repositorio \`naylallanka-cloud/mimo-web\` desde GitHub.
2. Mantener el directorio raíz como \`./\`. Vercel detecta Next.js automáticamente.
3. Antes del despliegue, agregar la variable \`NEXT_PUBLIC_WHATSAPP_NUMBER\` en Settings → Environment Variables cuando ya esté definido el contacto.
4. Desplegar. Si se agrega o modifica una variable después, volver a desplegar para que se aplique.

No hace falta crear un \`vercel.json\` para esta configuración inicial.

## Qué falta antes de convertirla en tienda de venta

- Fotos propias y definitivas de las prendas.
- Productos reales, nombres, talles, colores, precios y disponibilidad.
- Definir entregas, envíos, cambios y medios de pago.
- Confirmar WhatsApp y redes sociales oficiales.
- Terminar el branding: logo final, paleta, tipografías, tono de voz, estilo fotográfico y recursos gráficos.

## Nota de diseño

Los colores, las tipografías y las fotografías actuales son provisionales. El sitio está pensado como una vidriera de presentación y consulta, no como un e-commerce transaccional. Las imágenes externas son referencias visuales temporales; conviene reemplazarlas por fotografías propias de Mimo antes de una campaña comercial.
