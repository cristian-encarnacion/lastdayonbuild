import {
  GRID_COLS_DEFAULT,
  GRID_ROWS_DEFAULT,
  type DisenoBase,
  type ObjetoJuegoDef,
  type OrientacionArista,
  type PiezaColocada,
  type TipoPieza,
} from '../datos/tipos';
import { clavePieza } from '../dominio/isometria';
import {
  celdasOcupadasPorObjeto,
  limpiarParedesHuerfanas,
  puedeCambiarNivelPieza,
  validarColocacionPieza,
} from '../dominio/validaciones';

export function intentarColocarPiezaEnBase(
  base: DisenoBase,
  tipo: TipoPieza,
  gx: number,
  gy: number,
  orientacion: OrientacionArista | undefined,
  nivel: number,
  objetosCatalogo: ObjetoJuegoDef[]
): DisenoBase | null {
  const cols = base.gridCols ?? GRID_COLS_DEFAULT;
  const rows = base.gridRows ?? GRID_ROWS_DEFAULT;
  const res = validarColocacionPieza(tipo, gx, gy, orientacion, cols, rows, base.piezas);
  if (!res.valido) return null;

  if (tipo === 'suelo') {
    const bloqueaTierra = base.objetos.some((o) => {
      const def = objetosCatalogo.find((d) => d.id === o.objetoId);
      if (!def || def.ubicacion !== 'tierra') return false;
      return celdasOcupadasPorObjeto(o.gx, o.gy, def, o.rotacion ?? 0).some(
        (c) => c.gx === gx && c.gy === gy
      );
    });
    if (bloqueaTierra) return null;
  }

  const ori = tipo === 'suelo' ? undefined : orientacion;
  const keyNueva = clavePieza(tipo, gx, gy, ori);
  const existente = base.piezas.find(
    (p) => clavePieza(p.tipo, p.gx, p.gy, p.orientacion) === keyNueva
  );
  if (existente && existente.tipo === tipo && existente.nivel === nivel) return null;

  if (existente && nivel < existente.nivel) {
    const check = puedeCambiarNivelPieza(
      existente,
      nivel,
      base.piezas,
      base.objetos,
      objetosCatalogo
    );
    if (!check.permitido) return null;
  }

  const filtradas = base.piezas.filter(
    (p) => clavePieza(p.tipo, p.gx, p.gy, p.orientacion) !== keyNueva
  );
  const nuevaPieza: PiezaColocada = {
    id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tipo,
    gx,
    gy,
    orientacion: ori,
    nivel,
  };

  return {
    ...base,
    piezas: [...filtradas, nuevaPieza],
    fechaActualizacion: new Date().toISOString(),
  };
}

export function eliminarEnCeldaOAristaEnBase(
  base: DisenoBase,
  gx: number,
  gy: number,
  orientacion: OrientacionArista | undefined,
  objetosCatalogo: ObjetoJuegoDef[]
): DisenoBase | null {
  if (orientacion) {
    const hay = base.piezas.some(
      (p) => p.tipo !== 'suelo' && p.gx === gx && p.gy === gy && p.orientacion === orientacion
    );
    if (!hay) return null;
    return {
      ...base,
      piezas: base.piezas.filter(
        (p) => !(p.tipo !== 'suelo' && p.gx === gx && p.gy === gy && p.orientacion === orientacion)
      ),
      fechaActualizacion: new Date().toISOString(),
    };
  }

  const objEnCelda = base.objetos.find((o) => {
    const def = objetosCatalogo.find((d) => d.id === o.objetoId);
    const celdas = def
      ? celdasOcupadasPorObjeto(o.gx, o.gy, def, o.rotacion ?? 0)
      : [{ gx: o.gx, gy: o.gy }];
    return celdas.some((c) => c.gx === gx && c.gy === gy);
  });

  if (objEnCelda) {
    return {
      ...base,
      objetos: base.objetos.filter((o) => o.id !== objEnCelda.id),
      fechaActualizacion: new Date().toISOString(),
    };
  }

  const haySuelo = base.piezas.some((p) => p.tipo === 'suelo' && p.gx === gx && p.gy === gy);
  if (!haySuelo) return null;

  const sinSuelo = base.piezas.filter(
    (p) => !(p.tipo === 'suelo' && p.gx === gx && p.gy === gy)
  );
  return {
    ...base,
    piezas: limpiarParedesHuerfanas(sinSuelo),
    fechaActualizacion: new Date().toISOString(),
  };
}
