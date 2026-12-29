---
name: add-test
description: Añade un caso de prueba web en Lynx a partir de un comportamiento verificable y evidencia de UI, usando Page Objects y Playwright Test.
---

# Añadir una prueba

Lee `AGENTS.md` y `README.md`. Define precondición, acción y resultado esperado. Usa `explore-ui` cuando los roles y nombres de la página aún no estén comprobados.

1. Reutiliza un Page Object en `pages/` o crea uno pequeño. Regístralo en `fixtures/index.ts` si pertenece a la demo local.
2. Crea un spec en `tests/local/`. Para un sitio externo usa `tests/remote/` y mantén su ejecución optativa.
3. Usa datos sintéticos, locators semánticos y aserciones de estado o URL. Cada prueba debe poder ejecutarse sola.
4. Ejecuta `npm run typecheck` y `npx playwright test <ruta-del-spec> --project=chromium` para la suite local, o `npm run test:remote` para la remota si hay acceso.
5. Resume cambios, comandos y evidencia; no declares éxito si no ejecutaste la prueba.
