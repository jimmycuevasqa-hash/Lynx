# Contribuir a Lynx

Gracias por mejorar Lynx. Abre un issue con el comportamiento esperado y una reproducción pequeña antes de proponer un cambio amplio.

1. Usa Node.js 20 o posterior, `npm ci` y `npm run install:browser`.
2. Coloca pruebas reproducibles en `tests/local/`; reserva `tests/remote/` para demostraciones externas optativas.
3. Usa datos sintéticos y locators semánticos. No adjuntes credenciales, capturas de clientes ni estado de sesión.
4. Ejecuta `npm run typecheck` y `npm test`. Indica en el PR los comandos y resultados; si algo no se pudo ejecutar, explica por qué.
5. Mantén Page Objects pequeños y documenta cualquier cambio de comando o dependencia en `README.md`.

Las reglas para agentes y revisores están en [AGENTS.md](AGENTS.md). Los cambios de licencia y la publicación de nuevas versiones requieren revisión del mantenedor.
