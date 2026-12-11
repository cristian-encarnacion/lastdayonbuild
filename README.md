# LDOE Base Planner

Simulador e ingeniero isométrico de bases para **Last Day on Earth: Survival**. Permite diseñar la base celda a celda, calcular el costo acumulativo de materiales del nivel 1 al 5, validar reglas de colocación y compartir el diseño como JSON.

> Proyecto fan no oficial. No está afiliado ni respaldado por Kefir!.

## Características

- Editor isométrico con cámara rotatoria, grid de 18×18 ampliable y detección de aristas.
- Catálogo de suelos, paredes, puertas, ventanas, almacenes, estaciones y decoración.
- Cálculo acumulativo de materiales por nivel y desglose de materiales básicos/especiales.
- Validaciones de reglas reales: suelo requerido, límites por base, colisiones, zonas y spawn.
- Mejora masiva y gestión de zonas.
- Modo juego con movimiento, colisiones y apertura de puertas.
- Persistencia local (localStorage), exportación/importación de diseños en JSON e i18n español/inglés.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Zustand
- Lucide React

## Requisitos

- Node.js >= 22
- pnpm

## Uso

```bash
pnpm install
pnpm dev
```

La app queda disponible en <http://localhost:3000>.

### Scripts

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción en `dist/` |
| `pnpm preview` | Previsualiza el build |
| `pnpm lint` | Chequeo de tipos (`tsc --noEmit`) |
| `pnpm test` | Pruebas de dominio |
| `pnpm clean` | Elimina `dist/` |

## Estructura

```
src/
  datos/      Catálogos del juego, tipos e i18n
  dominio/    Reglas de negocio, costos, validaciones y física
  estado/     Stores de Zustand y persistencia
  render/     Editor isométrico y piezas SVG
  pantallas/  Vistas de la app
  ui/         Componentes de interfaz
```

## Datos del juego

Los costos, niveles y reglas de colocación se basan en la wiki pública de Last Day on Earth: Survival. Cada material enlaza a su artículo correspondiente.

## Despliegue en GitHub Pages

El repositorio incluye el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila y publica `dist/` en GitHub Pages en cada push a `main`. También se puede lanzar manualmente desde la pestaña **Actions**.

1. Sube el repositorio a GitHub.
2. Entra en **Settings → Pages** y selecciona **Source: GitHub Actions**.
3. Haz push a `main` (o ejecuta el workflow *Deploy to GitHub Pages* manualmente).

La app se publica en `https://<usuario>.github.io/<repo>/`. Vite usa `base: './'`, por lo que las rutas funcionan igual en la raíz de un dominio (user/organization site) o en el subpath de un project site, sin tocar la configuración.

## Aviso legal

Last Day on Earth: Survival y sus marcas, imágenes y contenidos son propiedad de Kefir!. Este proyecto es una herramienta no oficial creada por fans y sin ánimo de lucro.

## Licencia

[MIT](LICENSE) © 2026 cristian-encarnacion
