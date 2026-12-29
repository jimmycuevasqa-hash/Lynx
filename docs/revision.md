# Revisión de Argus y evolución de Lynx

Fecha: 2026-12-29. Fuente revisada localmente: Argus (código, README, `AGENTS.md`, prompts y configuración). Esta nota describe decisiones de Lynx y no forma parte del código de Argus.

## Hallazgos comprobados

| En Argus | Decisión en Lynx |
| --- | --- |
| `.vscode/settings.json` activa Playwright MCP y Atlassian MCP | Ningún MCP en la configuración pública; exploración mediante Playwright CLI |
| `AGENTS.md`, instrucciones Copilot y prompts repiten reglas y ejemplos | Una regla raíz breve, tres skills por tarea y dos roles con responsabilidades distintas |
| README menciona archivos de pólizas/comisiones que no existen en el árbol actual | README describe solo archivos incluidos y comandos ejecutables |
| Se guardan ambientes `staging` y `produccion` con URLs y contraseñas de ejemplo | Una demo local sintética predeterminada; OrangeHRM queda optativo |
| `global-setup.ts` importa Chromium sin usarlo y se ejecuta en toda la suite | Configuración simple sin setup global |
| Allure y HTML se generan para todas las pruebas | Reporte HTML y trazas nativas; Allure queda fuera del núcleo hasta que haya una necesidad concreta |
| Algunas pruebas dependen del estado y contenido de OrangeHRM | Suite local determinista en CI, remota manual |
| Se calculan estimaciones de tokens desde HTML y ARIA | Uso de `snapshot --depth` y refs del CLI; sin prometer porcentajes no medidos |

## Mejoras futuras posibles

1. Medir estabilidad y tiempo de ejecución de Chromium y WebKit en CI antes de ampliar la matriz a Firefox.
2. Añadir accesibilidad automatizada si aparecen casos con un objetivo claro; mantenerla separada de las aserciones funcionales.
3. Incorporar ejemplos de API o datos complejos solo si la comunidad los solicita.
4. Versionar cambios de la UI remota tras observar fallos reales; no ocultarlos con reintentos indiscriminados.
5. Evaluar un proceso de contribuciones y una política de soporte cuando haya colaboradores.

## Publicación

Lynx está preparado como carpeta autocontenida para extraer a un repositorio propio. Antes de publicarlo, confirma el titular del copyright, revisa el diff y ejecuta `npm ci`, `npm run typecheck` y `npm test` desde una copia limpia. La publicación efectiva requiere una acción separada.
