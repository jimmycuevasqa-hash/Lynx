---
name: triage-failure
description: Diagnostica una prueba Playwright fallida en Lynx y propone una corrección mínima apoyada en traza y comportamiento reproducido.
---

# Diagnosticar un fallo

Lee el error exacto y reproduce solo el spec afectado. Clasifica si falla la aplicación, el dato, el entorno o la prueba; conserva la incertidumbre si falta evidencia.

1. Ejecuta el spec con `--project=chromium --workers=1`.
2. Revisa el error y, si existe, la traza de `test-results/` con `npx playwright show-trace <archivo>`; no adjuntes cookies ni datos personales.
3. Si cambió la UI, usa la skill `explore-ui` para obtener nombres accesibles actuales.
4. Corrige la causa, evita `waitForTimeout` y reejecuta el mismo spec y `npm run typecheck`.
5. Reporta causa demostrada, cambio, pruebas ejecutadas y riesgos restantes. No conviertas un fallo real en `skip` o una aserción débil.
