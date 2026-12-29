---
name: explore-ui
description: Explora una página web con Playwright CLI y devuelve solo los roles, nombres y estados necesarios para diseñar una prueba Lynx.
---

# Explorar una UI

Lee `AGENTS.md` y confirma que la URL es la demo local o una URL autorizada. Para la demo local, inicia `node demo/server.mjs` en otra terminal.

1. Abre la página con `npx playwright cli open <url>`.
2. Usa `npx playwright cli snapshot --depth=4`. Si falta contexto, captura el elemento relevante con `npx playwright cli snapshot <ref>`; evita imprimir árboles extensos.
3. Interactúa con refs de la captura actual mediante `click` o `fill`. Tras navegar, toma una nueva captura antes de reutilizar refs.
4. Anota URL, rol, nombre accesible y resultado observable. No copies un árbol entero si basta una sección.
5. Cierra la sesión CLI con `npx playwright cli close`.

Entrega los locators candidatos y qué evidencia los respalda. Indica si hubo elementos sin nombre accesible. La referencia de comandos está en `npx playwright cli --help`.
