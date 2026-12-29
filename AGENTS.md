# Lynx — reglas para agentes

Lynx es un proyecto independiente de pruebas web con Playwright y TypeScript. Trabaja con evidencia de la página y cambia solo lo necesario para el caso solicitado.

## Flujo

1. Lee el caso y el código cercano. Declara la expectativa observable antes de editar.
2. Explora con `npx playwright cli`, usando `snapshot --depth=4` o snapshots acotados a un elemento. Guarda solo nombres y roles necesarios; evita volcar HTML, cookies, contraseñas o snapshots completos al chat.
3. Usa locators basados en rol, label o texto visible; reserva test IDs para elementos sin nombre accesible. No uses esperas fijas.
4. Implementa una prueba independiente con `test.step` cuando aporte claridad y aserciones que comprueben el resultado.
5. Ejecuta `npm run typecheck` y la prueba afectada; revisa traza o captura si falla. Reporta comando, resultado y límite de la evidencia.

## Estructura

- `demo/`: aplicación local y datos sintéticos; no representa seguridad de producción.
- `pages/`: acciones y verificaciones reutilizables de la demo local.
- `fixtures/`: registro de Page Objects locales.
- `tests/local/`: suite determinista que corre por defecto.
- `tests/remote/`: OrangeHRM público, optativo y sujeto a cambios externos.
- `.agents/skills/`: procedimientos para explorar, crear y diagnosticar pruebas.
- `.github/agents/`: roles para autoría y revisión en herramientas que los soporten.

No añadas MCP de Playwright ni integraciones empresariales por defecto. No registres secretos, datos de clientes, almacenamiento de sesión, reportes o capturas. El uso de `npx playwright cli` requiere Playwright >=1.59; consulta `npx playwright cli --help` si cambia la interfaz.
