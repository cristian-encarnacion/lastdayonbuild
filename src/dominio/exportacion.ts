import {
  GRID_COLS_DEFAULT,
  GRID_ROWS_DEFAULT,
  type DisenoBase,
  type ObjetoColocado,
  type PiezaColocada,
  type TipoPieza,
  type ZonaBase,
} from '../datos/tipos';

export const VERSION_ESQUEMA = 1;

export interface FormatoExportBase {
  version: number;
  nombre: string;
  gridCols?: number;
  gridRows?: number;
  gridSize?: number;
  piezas: PiezaColocada[];
  objetos: ObjetoColocado[];
  zonas: ZonaBase[];
}

const TIPOS_VALIDOS = new Set<TipoPieza>(['suelo', 'pared', 'puerta', 'ventana']);

export function exportarDisenoJson(base: DisenoBase): string {
  const payload: FormatoExportBase = {
    version: VERSION_ESQUEMA,
    nombre: base.nombre,
    gridCols: base.gridCols ?? GRID_COLS_DEFAULT,
    gridRows: base.gridRows ?? GRID_ROWS_DEFAULT,
    gridSize: base.gridSize,
    piezas: base.piezas,
    objetos: base.objetos,
    zonas: base.zonas,
  };
  return JSON.stringify(payload, null, 2);
}

export function exportarTodasBasesJson(bases: DisenoBase[]): string {
  return JSON.stringify(
    {
      version: VERSION_ESQUEMA,
      exportadoEn: new Date().toISOString(),
      bases: bases.map((b) => ({
        version: VERSION_ESQUEMA,
        nombre: b.nombre,
        gridCols: b.gridCols ?? GRID_COLS_DEFAULT,
        gridRows: b.gridRows ?? GRID_ROWS_DEFAULT,
        gridSize: b.gridSize,
        piezas: b.piezas,
        objetos: b.objetos,
        zonas: b.zonas,
      })),
    },
    null,
    2
  );
}

function esObjeto(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

export function validarEImportarDiseno(
  rawText: string
): { ok: true; datos: FormatoExportBase } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'El archivo no contiene JSON válido.' };
  }

  if (!esObjeto(parsed)) {
    return { ok: false, error: 'La raíz del archivo debe ser un objeto JSON.' };
  }

  if (typeof parsed.version !== 'number' || parsed.version < 1) {
    return { ok: false, error: 'Falta el campo numérico "version" (>= 1).' };
  }

  if (typeof parsed.nombre !== 'string' || parsed.nombre.trim().length === 0) {
    return { ok: false, error: 'Falta el campo de texto "nombre" de la base.' };
  }

  if (!Array.isArray(parsed.piezas)) {
    return { ok: false, error: 'El campo "piezas" debe ser una lista.' };
  }

  for (const p of parsed.piezas) {
    if (
      !esObjeto(p) ||
      typeof p.tipo !== 'string' ||
      !TIPOS_VALIDOS.has(p.tipo as TipoPieza) ||
      typeof p.gx !== 'number' ||
      typeof p.gy !== 'number' ||
      typeof p.nivel !== 'number' ||
      p.nivel < 1 ||
      p.nivel > 5
    ) {
      return { ok: false, error: 'Una pieza tiene formato inválido (tipo, coordenadas o nivel 1-5).' };
    }
  }

  const objetosRaw = parsed.objetos ?? [];
  if (!Array.isArray(objetosRaw)) {
    return { ok: false, error: 'El campo "objetos" debe ser una lista.' };
  }
  for (const o of objetosRaw) {
    if (
      !esObjeto(o) ||
      typeof o.objetoId !== 'string' ||
      typeof o.gx !== 'number' ||
      typeof o.gy !== 'number'
    ) {
      return { ok: false, error: 'Un objeto tiene formato inválido (objetoId o coordenadas).' };
    }
  }

  const zonasRaw = parsed.zonas ?? [];
  if (!Array.isArray(zonasRaw)) {
    return { ok: false, error: 'El campo "zonas" debe ser una lista.' };
  }
  for (const z of zonasRaw) {
    if (
      !esObjeto(z) ||
      typeof z.etiqueta !== 'string' ||
      typeof z.color !== 'string' ||
      !Array.isArray(z.celdas)
    ) {
      return { ok: false, error: 'Una zona tiene formato inválido (etiqueta, color o celdas).' };
    }
  }

  const piezasLimpias: PiezaColocada[] = parsed.piezas.map((p, idx) => ({
    id: typeof p.id === 'string' && p.id ? p.id : `imp-p-${Date.now()}-${idx}`,
    tipo: p.tipo as TipoPieza,
    gx: Math.round(p.gx as number),
    gy: Math.round(p.gy as number),
    orientacion: p.orientacion === 'N' || p.orientacion === 'W' ? p.orientacion : undefined,
    nivel: Math.max(1, Math.min(5, Math.round(p.nivel as number))),
  }));

  const objetosLimpios: ObjetoColocado[] = objetosRaw.map((o, idx) => ({
    id: typeof o.id === 'string' && o.id ? o.id : `imp-o-${Date.now()}-${idx}`,
    objetoId: o.objetoId as string,
    gx: Math.round(o.gx as number),
    gy: Math.round(o.gy as number),
    rotacion: o.rotacion === 90 ? 90 : 0,
  }));

  const zonasLimpias: ZonaBase[] = zonasRaw.map((z, idx) => {
    const colorRaw = (z.color as string).trim();
    const colorSeguro = /^#[0-9a-fA-F]{3,8}$/.test(colorRaw) ? colorRaw : '#D97706';
    return {
      id: typeof z.id === 'string' && z.id ? z.id : `imp-z-${Date.now()}-${idx}`,
      etiqueta: (z.etiqueta as string).trim().slice(0, 64) || 'Zona',
      color: colorSeguro,
      celdas: (z.celdas as unknown[])
        .filter((c): c is { gx: number; gy: number } => esObjeto(c) && typeof c.gx === 'number' && typeof c.gy === 'number')
        .map((c) => ({ gx: Math.round(c.gx), gy: Math.round(c.gy) })),
    };
  });

  const limitarDim = (val: unknown, def: number) =>
    typeof val === 'number' && Number.isFinite(val) ? Math.max(10, Math.min(100, Math.round(val))) : def;

  return {
    ok: true,
    datos: {
      version: VERSION_ESQUEMA,
      nombre: parsed.nombre.trim().slice(0, 80),
      gridCols: limitarDim(parsed.gridCols, GRID_COLS_DEFAULT),
      gridRows: limitarDim(parsed.gridRows, GRID_ROWS_DEFAULT),
      gridSize: limitarDim(parsed.gridSize, GRID_COLS_DEFAULT),
      piezas: piezasLimpias,
      objetos: objetosLimpios,
      zonas: zonasLimpias,
    },
  };
}
