PRUEBA DE CARGA LOGIN – K6

Requisitos:
- Node.js v20+
- k6 v0.51+

Pasos de ejecución:
1. Clonar este repositorio.
2. Ubicarse en la carpeta del proyecto.
3. Ejecutar la prueba:
   k6 run login_test.js
4. Al finalizar se generará un resumen en consola (textSummary).

Validaciones:
- Tiempo de respuesta p95 < 1.5 segundos.
- Tasa de error < 3% del total de peticiones.
