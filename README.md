# breakfast

Catálogo de desayunos en Astro. Usa Node 22.23.4 o superior. Ejecuta `npm ci` y `npm run dev`. Para compilar usa `npm run build`.

Edita los productos en src/menu.ts. Las fotos de ejemplo de Unsplash están en public, identificadas por número de producto.

Para enviar pedidos a un número fijo, copia .env.example a .env y configura PUBLIC_WHATSAPP_NUMBER con código de país y número. Reinicia el servidor o vuelve a compilar. Si queda vacío se elige el contacto en WhatsApp.
Sin variable se usa el número de pedidos +53 52898748.
