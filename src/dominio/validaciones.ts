import type {
  CeldaCoord,
  ObjetoColocado,
  ObjetoJuegoDef,
  OrientacionArista,
  PiezaColocada,
  TipoPieza,
} from '../datos/tipos';
import {
  esAristaCamioneta,
  esCeldaCamioneta,
  obtenerAristasAdyacentesCelda,
  type AristaCoord,
} from './isometria';

export interface EstadoLimiteObjeto {
  actual: number;
  maximo: number | null;
  alcanzado: boolean;
}

export interface ResultadoValidacionObjeto {
  valido: boolean;
  motivo?:
    | 'limite'
    | 'ocupado'
    | 'fuera_rango'
    | 'piso_minimo'
    | 'pared_minima'
    | 'solo_tierra'
    | 'camioneta'
    | 'sin_mejora';
  nivelRequerido?: number;
}

export interface ResultadoValidacionPieza {
  valido: boolean;
  motivo?: 'fuera_rango' | 'camioneta' | 'sin_suelo';
}

export function tieneSueloAdyacente(
  arista: AristaCoord,
  piezas: PiezaColocada[]
): boolean {
  const celdas =
    arista.orientacion === 'N'
      ? [
          { gx: arista.gx, gy: arista.gy },
          { gx: arista.gx, gy: arista.gy - 1 },
        ]
      : [
          { gx: arista.gx, gy: arista.gy },
          { gx: arista.gx - 1, gy: arista.gy },
        ];
  return piezas.some(
    (p) => p.tipo === 'suelo' && celdas.some((c) => c.gx === p.gx && c.gy === p.gy)
  );
}

export function validarColocacionPieza(
  tipo: TipoPieza,
  gx: number,
  gy: number,
  orientacion: OrientacionArista | undefined,
  gridCols: number,
  gridRows: number,
  piezas: PiezaColocada[]
): ResultadoValidacionPieza {
  if (tipo === 'suelo') {
    if (gx < 0 || gy < 0 || gx >= gridCols || gy >= gridRows) {
      return { valido: false, motivo: 'fuera_rango' };
    }
    if (esCeldaCamioneta(gx, gy)) {
      return { valido: false, motivo: 'camioneta' };
    }
    return { valido: true };
  }

  if (!orientacion) return { valido: false, motivo: 'fuera_rango' };
  const enRango =
    orientacion === 'N'
      ? gx >= 0 && gx < gridCols && gy >= 0 && gy <= gridRows
      : gx >= 0 && gx <= gridCols && gy >= 0 && gy < gridRows;
  if (!enRango) return { valido: false, motivo: 'fuera_rango' };

  const arista: AristaCoord = { gx, gy, orientacion };
  if (esAristaCamioneta(arista)) {
    return { valido: false, motivo: 'camioneta' };
  }
  if (!tieneSueloAdyacente(arista, piezas)) {
    return { valido: false, motivo: 'sin_suelo' };
  }
  return { valido: true };
}

export function limpiarParedesHuerfanas(piezas: PiezaColocada[]): PiezaColocada[] {
  const suelosSet = new Set<string>();
  for (const p of piezas) {
    if (p.tipo === 'suelo') {
      suelosSet.add(`${p.gx}:${p.gy}`);
    }
  }
  return piezas.filter((p) => {
    if (p.tipo === 'suelo' || !p.orientacion) return true;
    if (p.orientacion === 'N') {
      return suelosSet.has(`${p.gx}:${p.gy}`) || suelosSet.has(`${p.gx}:${p.gy - 1}`);
    }
    return suelosSet.has(`${p.gx}:${p.gy}`) || suelosSet.has(`${p.gx - 1}:${p.gy}`);
  });
}

export function celdasOcupadasPorObjeto(
  gx: number,
  gy: number,
  def: ObjetoJuegoDef,
  rotacion: 0 | 90 = 0
): CeldaCoord[] {
  const ancho = rotacion === 90 ? def.tamano.alto : def.tamano.ancho;
  const alto = rotacion === 90 ? def.tamano.ancho : def.tamano.alto;
  const celdas: CeldaCoord[] = [];
  for (let dx = 0; dx < ancho; dx++) {
    for (let dy = 0; dy < alto; dy++) {
      celdas.push({ gx: gx + dx, gy: gy + dy });
    }
  }
  return celdas;
}

export function contarObjetosPorLimite(
  objetoDef: ObjetoJuegoDef,
  objetosColocados: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[]
): EstadoLimiteObjeto {
  if (objetoDef.grupoLimite && objetoDef.limiteGrupo != null) {
    const idsGrupo = new Set<string>();
    for (const o of catalogoObjetos) {
      if (o.grupoLimite === objetoDef.grupoLimite) idsGrupo.add(o.id);
    }
    let actual = 0;
    for (const o of objetosColocados) {
      if (idsGrupo.has(o.objetoId)) actual++;
    }
    return {
      actual,
      maximo: objetoDef.limiteGrupo,
      alcanzado: actual >= objetoDef.limiteGrupo,
    };
  }

  if (objetoDef.limitePorBase != null) {
    let actual = 0;
    for (const o of objetosColocados) {
      if (o.objetoId === objetoDef.id) actual++;
    }
    return {
      actual,
      maximo: objetoDef.limitePorBase,
      alcanzado: actual >= objetoDef.limitePorBase,
    };
  }

  let actual = 0;
  for (const o of objetosColocados) {
    if (o.objetoId === objetoDef.id) actual++;
  }
  return { actual, maximo: null, alcanzado: false };
}

export function validarColocacionObjeto(
  objetoDef: ObjetoJuegoDef,
  gx: number,
  gy: number,
  gridCols: number,
  gridRows: number,
  piezas: PiezaColocada[],
  objetosColocados: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[],
  rotacion: 0 | 90 = 0
): ResultadoValidacionObjeto {
  const limite = contarObjetosPorLimite(objetoDef, objetosColocados, catalogoObjetos);
  if (limite.alcanzado) {
    return { valido: false, motivo: 'limite' };
  }

  const footprint = celdasOcupadasPorObjeto(gx, gy, objetoDef, rotacion);
  const footprintKeys = new Set<string>();
  for (const c of footprint) {
    if (c.gx < 0 || c.gy < 0 || c.gx >= gridCols || c.gy >= gridRows) {
      return { valido: false, motivo: 'fuera_rango' };
    }
    if (esCeldaCamioneta(c.gx, c.gy)) {
      return { valido: false, motivo: 'camioneta' };
    }
    footprintKeys.add(`${c.gx}:${c.gy}`);
  }

  const defById = new Map<string, ObjetoJuegoDef>();
  for (const d of catalogoObjetos) {
    defById.set(d.id, d);
  }

  for (const obj of objetosColocados) {
    const defExistente = defById.get(obj.objetoId);
    const ancho = defExistente
      ? (obj.rotacion === 90 ? defExistente.tamano.alto : defExistente.tamano.ancho)
      : 1;
    const alto = defExistente
      ? (obj.rotacion === 90 ? defExistente.tamano.ancho : defExistente.tamano.alto)
      : 1;
    for (let dx = 0; dx < ancho; dx++) {
      for (let dy = 0; dy < alto; dy++) {
        if (footprintKeys.has(`${obj.gx + dx}:${obj.gy + dy}`)) {
          return { valido: false, motivo: 'ocupado' };
        }
      }
    }
  }

  const { pisoMinimo, paredMinimo } = objetoDef.nivelMinimo;
  const suelosMap = new Map<string, number>();
  const aristasNecesarias = paredMinimo > 0 ? new Set<string>() : null;

  if (aristasNecesarias) {
    for (const c of footprint) {
      for (const a of obtenerAristasAdyacentesCelda(c.gx, c.gy)) {
        aristasNecesarias.add(`${a.gx}:${a.gy}:${a.orientacion}`);
      }
    }
  }

  let cumplePared = paredMinimo <= 0;
  for (const p of piezas) {
    if (p.tipo === 'suelo') {
      const k = `${p.gx}:${p.gy}`;
      if (footprintKeys.has(k)) {
        if (objetoDef.ubicacion === 'tierra') {
          return { valido: false, motivo: 'solo_tierra' };
        }
        suelosMap.set(k, p.nivel);
      }
    } else if (!cumplePared && aristasNecesarias && p.nivel >= paredMinimo && p.orientacion) {
      if (aristasNecesarias.has(`${p.gx}:${p.gy}:${p.orientacion}`)) {
        cumplePared = true;
      }
    }
  }

  if (pisoMinimo > 0) {
    for (const k of footprintKeys) {
      const nv = suelosMap.get(k);
      if (nv === undefined || nv < pisoMinimo) {
        return {
          valido: false,
          motivo: 'piso_minimo',
          nivelRequerido: pisoMinimo,
        };
      }
    }
  }

  if (!cumplePared) {
    return {
      valido: false,
      motivo: 'pared_minima',
      nivelRequerido: paredMinimo,
    };
  }

  return { valido: true };
}

export function validarMejoraObjeto(
  objeto: ObjetoColocado,
  gridCols: number,
  gridRows: number,
  piezas: PiezaColocada[],
  objetosColocados: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[]
): { siguienteDef?: ObjetoJuegoDef; validacion: ResultadoValidacionObjeto } {
  const actualDef = catalogoObjetos.find((d) => d.id === objeto.objetoId);
  if (!actualDef?.mejoraSiguienteId) {
    return { validacion: { valido: false, motivo: 'sin_mejora' } };
  }
  const siguienteDef = catalogoObjetos.find((d) => d.id === actualDef.mejoraSiguienteId);
  if (!siguienteDef) {
    return { validacion: { valido: false, motivo: 'sin_mejora' } };
  }
  const otros = objetosColocados.filter((o) => o.id !== objeto.id);
  const validacion = validarColocacionObjeto(
    siguienteDef,
    objeto.gx,
    objeto.gy,
    gridCols,
    gridRows,
    piezas,
    otros,
    catalogoObjetos,
    objeto.rotacion ?? 0
  );
  return { siguienteDef, validacion };
}

export interface ResultadoNivelMinimoPieza {
  nivelMinimo: number;
  objetosBloqueantes: ObjetoJuegoDef[];
}

export function obtenerNivelMinimoPermitidoPieza(
  pieza: PiezaColocada,
  todasPiezas: PiezaColocada[],
  objetosColocados: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[]
): ResultadoNivelMinimoPieza {
  let nivelMinimo = 1;
  const bloqueantes = new Map<string, ObjetoJuegoDef>();

  if (pieza.tipo === 'suelo') {
    for (const obj of objetosColocados) {
      const def = catalogoObjetos.find((d) => d.id === obj.objetoId);
      if (!def || def.nivelMinimo.pisoMinimo <= 1) continue;
      const footprint = celdasOcupadasPorObjeto(obj.gx, obj.gy, def, obj.rotacion ?? 0);
      if (footprint.some((c) => c.gx === pieza.gx && c.gy === pieza.gy)) {
        if (def.nivelMinimo.pisoMinimo > nivelMinimo) {
          nivelMinimo = def.nivelMinimo.pisoMinimo;
        }
        bloqueantes.set(def.id, def);
      }
    }
    return {
      nivelMinimo,
      objetosBloqueantes: Array.from(bloqueantes.values()),
    };
  }

  if (!pieza.orientacion) {
    return { nivelMinimo: 1, objetosBloqueantes: [] };
  }

  for (const obj of objetosColocados) {
    const def = catalogoObjetos.find((d) => d.id === obj.objetoId);
    if (!def || def.nivelMinimo.paredMinimo <= 1) continue;
    const req = def.nivelMinimo.paredMinimo;
    const footprint = celdasOcupadasPorObjeto(obj.gx, obj.gy, def, obj.rotacion ?? 0);

    const aristasAdyacentes = footprint.flatMap((c) =>
      obtenerAristasAdyacentesCelda(c.gx, c.gy)
    );
    const tocaEstaPieza = aristasAdyacentes.some(
      (a) =>
        a.gx === pieza.gx &&
        a.gy === pieza.gy &&
        a.orientacion === pieza.orientacion
    );
    if (!tocaEstaPieza) continue;

    const hayOtraParedValida = aristasAdyacentes.some((a) =>
      todasPiezas.some(
        (p) =>
          p.id !== pieza.id &&
          p.tipo !== 'suelo' &&
          p.gx === a.gx &&
          p.gy === a.gy &&
          p.orientacion === a.orientacion &&
          p.nivel >= req
      )
    );

    if (!hayOtraParedValida) {
      if (req > nivelMinimo) nivelMinimo = req;
      bloqueantes.set(def.id, def);
    }
  }

  return {
    nivelMinimo,
    objetosBloqueantes: Array.from(bloqueantes.values()),
  };
}

export function puedeCambiarNivelPieza(
  pieza: PiezaColocada,
  nuevoNivel: number,
  todasPiezas: PiezaColocada[],
  objetosColocados: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[]
): { permitido: boolean; nivelMinimo: number; objetosBloqueantes: ObjetoJuegoDef[] } {
  const { nivelMinimo, objetosBloqueantes } = obtenerNivelMinimoPermitidoPieza(
    pieza,
    todasPiezas,
    objetosColocados,
    catalogoObjetos
  );
  return {
    permitido: nuevoNivel >= nivelMinimo,
    nivelMinimo,
    objetosBloqueantes,
  };
}
