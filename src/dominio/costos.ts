import type {
  MaterialDef,
  ObjetoColocado,
  ObjetoJuegoDef,
  PiezaColocada,
  PiezaConstruccionDef,
  TipoPieza,
} from '../datos/tipos';

export interface MaterialCalculado {
  material: MaterialDef;
  cantidad: number;
}

export interface ResumenCostos {
  basicos: MaterialCalculado[];
  especiales: MaterialCalculado[];
  totalUnidades: number;
  tienePendientes: boolean;
}

export function calcularCostoAcumuladoPieza(
  tipo: TipoPieza,
  nivelActual: number,
  catalogoPiezas: PiezaConstruccionDef[]
): { mapa: Record<string, number>; tienePendientes: boolean } {
  const def = catalogoPiezas.find((p) => p.tipo === tipo);
  const mapa: Record<string, number> = {};
  let tienePendientes = false;

  if (!def) {
    return { mapa, tienePendientes };
  }

  const nivelTope = Math.max(1, Math.min(5, nivelActual));
  for (const lvl of def.niveles) {
    if (lvl.nivel <= nivelTope) {
      if (lvl.pendiente) {
        tienePendientes = true;
        continue;
      }
      for (const item of lvl.costo) {
        if (item.pendiente) {
          tienePendientes = true;
          continue;
        }
        mapa[item.materialId] = (mapa[item.materialId] ?? 0) + item.cantidad;
      }
    }
  }

  return { mapa, tienePendientes };
}

export function calcularCostoObjeto(
  objetoId: string,
  catalogoObjetos: ObjetoJuegoDef[]
): { mapa: Record<string, number>; tienePendientes: boolean } {
  const def = catalogoObjetos.find((o) => o.id === objetoId);
  const mapa: Record<string, number> = {};
  let tienePendientes = false;

  if (!def) {
    return { mapa, tienePendientes };
  }

  if (def.pendiente) {
    tienePendientes = true;
  }

  for (const item of def.costo) {
    if (item.pendiente) {
      tienePendientes = true;
      continue;
    }
    mapa[item.materialId] = (mapa[item.materialId] ?? 0) + item.cantidad;
  }

  return { mapa, tienePendientes };
}

export function ordenarYClasificarMateriales(
  acumulado: Record<string, number>,
  materiales: MaterialDef[],
  tienePendientes: boolean
): ResumenCostos {
  const basicos: MaterialCalculado[] = [];
  const especiales: MaterialCalculado[] = [];
  let totalUnidades = 0;

  for (const mat of materiales) {
    const cantidad = acumulado[mat.id] ?? 0;
    if (cantidad <= 0) continue;
    totalUnidades += cantidad;
    if (mat.tipo === 'especial') {
      especiales.push({ material: mat, cantidad });
    } else {
      basicos.push({ material: mat, cantidad });
    }
  }

  return { basicos, especiales, totalUnidades, tienePendientes };
}

export function calcularCostoTotalBase(
  piezas: PiezaColocada[],
  objetos: ObjetoColocado[],
  catalogoPiezas: PiezaConstruccionDef[],
  catalogoObjetos: ObjetoJuegoDef[],
  materiales: MaterialDef[]
): ResumenCostos {
  const acumulado: Record<string, number> = {};
  let tienePendientes = false;

  const cachePiezas = new Map<string, { mapa: Record<string, number>; tienePendientes: boolean }>();
  for (const pieza of piezas) {
    const key = `${pieza.tipo}:${pieza.nivel}`;
    let res = cachePiezas.get(key);
    if (!res) {
      res = calcularCostoAcumuladoPieza(pieza.tipo, pieza.nivel, catalogoPiezas);
      cachePiezas.set(key, res);
    }
    if (res.tienePendientes) tienePendientes = true;
    for (const matId in res.mapa) {
      acumulado[matId] = (acumulado[matId] ?? 0) + res.mapa[matId];
    }
  }

  const cacheObjetos = new Map<string, { mapa: Record<string, number>; tienePendientes: boolean }>();
  for (const obj of objetos) {
    let res = cacheObjetos.get(obj.objetoId);
    if (!res) {
      res = calcularCostoObjeto(obj.objetoId, catalogoObjetos);
      cacheObjetos.set(obj.objetoId, res);
    }
    if (res.tienePendientes) tienePendientes = true;
    for (const matId in res.mapa) {
      acumulado[matId] = (acumulado[matId] ?? 0) + res.mapa[matId];
    }
  }

  return ordenarYClasificarMateriales(acumulado, materiales, tienePendientes);
}
