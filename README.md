# Lynx

Lynx es un punto de partida para automatización web con Playwright y TypeScript. Incluye una aplicación local con datos ficticios, tres pruebas de autenticación, Page Objects, CI y procedimientos para agentes. La prueba de OrangeHRM es optativa. El navegador para agentes se controla con el CLI oficial de Playwright; no se instala un servidor MCP.

## Requisitos e instalación

- Node.js 20 o posterior y npm.
- Clona el repositorio y ejecuta los comandos desde su raíz.

```bash
npm ci
npm run install:browser
npm run typecheck
npm test
```

`npm test` inicia la demo local automáticamente y ejecuta Chromium. `npm run test:ci` ejecuta Chromium y WebKit, igual que CI; instala ambos con `npx playwright install chromium webkit` antes de ejecutarlo. `npm run test:all` añade Firefox; instala los tres navegadores con `npx playwright install`. `npm run test:report` abre el reporte HTML generado. Los fallos conservan traza y captura en `test-results/`.

La cuenta ficticia de la demo está en `demo/credentials.json` (`lynx@example.test` / `DemoOnly-2026!`). Se usa solo en localhost y no representa un mecanismo de autenticación seguro.

## Prueba remota optativa

OrangeHRM publica una [demo](https://opensource-demo.orangehrmlive.com) para practicar. Sus campos, credenciales y disponibilidad pueden cambiar; por eso esta prueba no forma parte del comando predeterminado ni de CI.

```bash
npm run test:remote
```

El comando usa la URL y la cuenta pública de la demo. Para cambiar de instancia, define `REMOTE_BASE_URL`, `REMOTE_USERNAME` y `REMOTE_PASSWORD` en el entorno de la terminal. `.env.example` documenta los nombres; Lynx no carga archivos `.env` automáticamente. No subas credenciales reales ni ejecutes la suite remota sobre sistemas ajenos sin permiso.

## Explorar con el CLI de Playwright

Para inspeccionar la demo local, arranca `node demo/server.mjs` en una terminal y en otra ejecuta:

```bash
npx playwright cli open http://127.0.0.1:4173
npx playwright cli snapshot --depth=4
npx playwright cli close
```

Usa `snapshot <ref>` para ampliar una zona concreta y `--depth` para reducir texto enviado al agente. Los refs de los elementos solo valen para el estado actual; toma otra captura después de navegar. `npx playwright cli --help` muestra los comandos disponibles. Para convertir exploración en una prueba reproducible, escribe un spec con locators semánticos y aserciones. Véanse [las instrucciones de agentes](AGENTS.md) y las skills en `.agents/skills/`.

## Estructura

| Ruta | Función |
| --- | --- |
| `demo/` | Servidor y datos de prueba sintéticos |
| `pages/`, `fixtures/` | Acciones y fixtures de la demo local |
| `tests/local/` | Pruebas independientes que corre CI |
| `tests/remote/` | Smoke test optativo de OrangeHRM |
| `.agents/skills/` | Exploración, autoría y diagnóstico |
| `.github/agents/` | Roles de autor y revisor |
| `.github/workflows/` | CI para el repositorio independiente |

## Estado y límites

Versión inicial `0.1.0`. El servidor local es una demo mínima y no un producto de autenticación. El test remoto depende de un tercero. La licencia MIT cubre el código de Lynx; OrangeHRM y Playwright conservan sus propias licencias y marcas. Consulta [revisión y mejoras futuras](docs/revision.md) antes de ampliar el alcance.
