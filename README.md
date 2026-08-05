# Gastos

App minimalista para registrar gastos diarios, semanales y mensuales. No usa base de datos ni backend: los datos se guardan en `localStorage` del navegador.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- Recharts

## Uso

```bash
npm install
npm run dev      # desarrollo
npm run build    # build de producción en dist/
npm run preview  # previsualizar el build
```

El build es estático, así que se puede publicar en Vercel, Netlify o GitHub Pages.

## Funcionalidad

- Alta y baja de gastos con monto, categoría, fecha y descripción.
- Totales de hoy, la semana y el mes.
- Vista por período (diario / semanal / mensual) con navegación entre períodos.
- Gráfico de gasto por categoría.
- Exportar e importar los datos en JSON como respaldo.
