import type {
  CeldaCoord,
  DisenoBase,
  HerramientaActiva,
  ObjetoColocado,
  ObjetoJuegoDef,
  TipoPieza,
} from '../datos/tipos';
import type { AristaCoord, CamaraIso } from '../dominio/isometria';
import { clavePieza } from '../dominio/isometria';
import {
  celdasOcupadasPorObjeto,
  puedeCambiarNivelPieza,
  validarColocacionObjeto,
  validarColocacionPieza,
  validarMejoraObjeto,
} from '../dominio/validaciones';

export interface TextosHover {
  camionetaBloqueo: string;
  errorUbicacionTierra: string;
  errorParedSinSuelo: string;
  errorPisoMin: string;
  errorParedMin: string;
  errorBajarNivelPieza: string;
  limiteAlcanzado: string;
}

export function encontrarObjetoEnCelda(
  gx: number,
  gy: number,
  objetos: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[],
  catalogoMap?: Map<string, ObjetoJuegoDef>
): ObjetoColocado | undefined {
  for (let i = 0; i < objetos.length; i++) {
    const o = objetos[i];
    const def = catalogoMap
      ? catalogoMap.get(o.objetoId)
      : catalogoObjetos.find((d) => d.id === o.objetoId);
    const ancho = def ? (o.rotacion === 90 ? def.tamano.alto : def.tamano.ancho) : 1;
    const alto = def ? (o.rotacion === 90 ? def.tamano.ancho : def.tamano.alto) : 1;
    if (gx >= o.gx && gx < o.gx + ancho && gy >= o.gy && gy < o.gy + alto) {
      return o;
    }
  }
  return undefined;
}

export function evaluarHoverEditor(params: {
  herramienta: HerramientaActiva;
  piezaActiva: TipoPieza;
  nivelColocacion: number;
  objetoActivoId: string;
  celda: CeldaCoord | null;
  arista: AristaCoord | null;
  camara: CamaraIso;
  base: DisenoBase;
  objetosCatalogo: ObjetoJuegoDef[];
  tr: TextosHover;
}): { valido: boolean; msg: string | null } {
  const {
    herramienta,
    piezaActiva,
    nivelColocacion,
    objetoActivoId,
    celda,
    arista,
    camara,
    base,
    objetosCatalogo,
    tr,
  } = params;

  if (herramienta === 'colocar_pieza') {
    if (piezaActiva === 'suelo' && celda) {
      const res = validarColocacionPieza(
        'suelo', celda.gx, celda.gy, undefined, camara.cols, camara.rows, base.piezas
      );
      if (!res.valido) {
        return { valido: false, msg: res.motivo === 'camioneta' ? tr.camionetaBloqueo : null };
      }
      const obj = encontrarObjetoEnCelda(celda.gx, celda.gy, base.objetos, objetosCatalogo);
      const defObj = obj && objetosCatalogo.find((d) => d.id === obj.objetoId);
      if (defObj?.ubicacion === 'tierra') {
        return { valido: false, msg: tr.errorUbicacionTierra };
      }
      const key = clavePieza('suelo', celda.gx, celda.gy);
      const existente = base.piezas.find(
        (p) => clavePieza(p.tipo, p.gx, p.gy, p.orientacion) === key
      );
      if (existente && nivelColocacion < existente.nivel) {
        const check = puedeCambiarNivelPieza(
          existente,
          nivelColocacion,
          base.piezas,
          base.objetos,
          objetosCatalogo
        );
        if (!check.permitido) {
          return { valido: false, msg: `${tr.errorBajarNivelPieza} ${check.nivelMinimo}` };
        }
      }
    }
    if (piezaActiva !== 'suelo' && arista) {
      const res = validarColocacionPieza(
        piezaActiva, arista.gx, arista.gy, arista.orientacion, camara.cols, camara.rows, base.piezas
      );
      if (!res.valido) {
        if (res.motivo === 'camioneta') return { valido: false, msg: tr.camionetaBloqueo };
        if (res.motivo === 'sin_suelo') return { valido: false, msg: tr.errorParedSinSuelo };
        return { valido: false, msg: null };
      }
      const key = clavePieza(piezaActiva, arista.gx, arista.gy, arista.orientacion);
      const existente = base.piezas.find(
        (p) => clavePieza(p.tipo, p.gx, p.gy, p.orientacion) === key
      );
      if (existente && nivelColocacion < existente.nivel) {
        const check = puedeCambiarNivelPieza(
          existente,
          nivelColocacion,
          base.piezas,
          base.objetos,
          objetosCatalogo
        );
        if (!check.permitido) {
          return { valido: false, msg: `${tr.errorBajarNivelPieza} ${check.nivelMinimo}` };
        }
      }
    }
    return { valido: true, msg: null };
  }

  if (herramienta === 'mejorar' && celda) {
    const obj = encontrarObjetoEnCelda(celda.gx, celda.gy, base.objetos, objetosCatalogo);
    const def = obj && objetosCatalogo.find((d) => d.id === obj.objetoId);
    if (obj && def?.mejoraSiguienteId) {
      const { validacion } = validarMejoraObjeto(
        obj, camara.cols, camara.rows, base.piezas, base.objetos, objetosCatalogo
      );
      if (!validacion.valido) {
        if (validacion.motivo === 'piso_minimo') return { valido: false, msg: `${tr.errorPisoMin} ${validacion.nivelRequerido}` };
        if (validacion.motivo === 'pared_minima') return { valido: false, msg: `${tr.errorParedMin} ${validacion.nivelRequerido}` };
      }
    }
    return { valido: true, msg: null };
  }

  if (herramienta !== 'colocar_objeto' || !celda) return { valido: true, msg: null };
  const def = objetosCatalogo.find((o) => o.id === objetoActivoId);
  if (!def) return { valido: false, msg: null };

  const res = validarColocacionObjeto(
    def, celda.gx, celda.gy, camara.cols, camara.rows, base.piezas, base.objetos, objetosCatalogo
  );
  if (res.valido) return { valido: true, msg: null };
  if (res.motivo === 'piso_minimo') return { valido: false, msg: `${tr.errorPisoMin} ${res.nivelRequerido}` };
  if (res.motivo === 'pared_minima') return { valido: false, msg: `${tr.errorParedMin} ${res.nivelRequerido}` };
  if (res.motivo === 'solo_tierra') return { valido: false, msg: tr.errorUbicacionTierra };
  if (res.motivo === 'limite') return { valido: false, msg: tr.limiteAlcanzado };
  if (res.motivo === 'camioneta') return { valido: false, msg: tr.camionetaBloqueo };
  return { valido: false, msg: null };
}
