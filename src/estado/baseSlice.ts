import type { StateCreator } from 'zustand';
import {
  GRID_COLS_DEFAULT,
  GRID_ROWS_DEFAULT,
  type DisenoBase,
} from '../datos/tipos';
import {
  celdasOcupadasPorObjeto,
  limpiarParedesHuerfanas,
  puedeCambiarNivelPieza,
  validarColocacionObjeto,
  validarMejoraObjeto,
} from '../dominio/validaciones';
import {
  agregarCeldaAZona as agregarCeldaAZonaLista,
  agregarZonaSinSolapar,
  quitarCeldaDeZona as quitarCeldaDeZonaLista,
} from '../dominio/zonas';
import { crearBaseInicial, crearBaseMedianaPrueba } from './baseInicial';
import {
  eliminarEnCeldaOAristaEnBase,
  intentarColocarPiezaEnBase,
} from './operacionesBase';
import type { BaseSlice, BaseStore } from './tiposStore';

export { crearBaseInicial, crearBaseMedianaPrueba };

function empujarHistorial(historial: DisenoBase[], actual: DisenoBase): DisenoBase[] {
  return [...historial.slice(-24), actual];
}

export const crearBaseSlice: StateCreator<BaseStore, [], [], BaseSlice> = (set, get) => ({
  baseActiva: crearBaseInicial(),
  historial: [],

  setNombreBase: (nombre) => {
    set((s) => ({
      baseActiva: { ...s.baseActiva, nombre, fechaActualizacion: new Date().toISOString() },
    }));
    get().guardarBaseActiva();
  },

  colocarPieza: (tipo, gx, gy, orientacion) => {
    const { baseActiva, historial, nivelColocacion, objetosCatalogo } = get();
    const siguiente = intentarColocarPiezaEnBase(
      baseActiva, tipo, gx, gy, orientacion, nivelColocacion, objetosCatalogo
    );
    if (!siguiente) return;
    set({ historial: empujarHistorial(historial, baseActiva), baseActiva: siguiente });
    get().guardarBaseActiva();
  },

  colocarObjeto: (objetoId, gx, gy) => {
    const { baseActiva, historial, objetosCatalogo } = get();
    const def = objetosCatalogo.find((o) => o.id === objetoId);
    if (!def) return { ok: false };

    const cols = baseActiva.gridCols ?? GRID_COLS_DEFAULT;
    const rows = baseActiva.gridRows ?? GRID_ROWS_DEFAULT;
    const validacion = validarColocacionObjeto(
      def, gx, gy, cols, rows, baseActiva.piezas, baseActiva.objetos, objetosCatalogo
    );
    if (!validacion.valido) {
      return { ok: false, motivo: validacion.motivo, nivelRequerido: validacion.nivelRequerido };
    }

    const nuevoObj = {
      id: `o-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      objetoId,
      gx,
      gy,
      rotacion: 0 as const,
    };

    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        objetos: [...baseActiva.objetos, nuevoObj],
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
    return { ok: true };
  },

  mejorarObjeto: (id) => {
    const { baseActiva, historial, objetosCatalogo } = get();
    const obj = baseActiva.objetos.find((o) => o.id === id);
    if (!obj) return { ok: false };

    const cols = baseActiva.gridCols ?? GRID_COLS_DEFAULT;
    const rows = baseActiva.gridRows ?? GRID_ROWS_DEFAULT;
    const { siguienteDef, validacion } = validarMejoraObjeto(
      obj, cols, rows, baseActiva.piezas, baseActiva.objetos, objetosCatalogo
    );
    if (!validacion.valido || !siguienteDef) {
      return { ok: false, motivo: validacion.motivo, nivelRequerido: validacion.nivelRequerido };
    }

    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        objetos: baseActiva.objetos.map((o) =>
          o.id === id ? { ...o, objetoId: siguienteDef.id } : o
        ),
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
    return { ok: true };
  },

  rotarObjeto: (id) => {
    const { baseActiva, historial, objetosCatalogo } = get();
    const actual = baseActiva.objetos.find((o) => o.id === id);
    if (!actual) return;
    const nuevaRot: 0 | 90 = actual.rotacion === 90 ? 0 : 90;
    const def = objetosCatalogo.find((o) => o.id === actual.objetoId);
    if (def && def.tamano.ancho !== def.tamano.alto) {
      const cols = baseActiva.gridCols ?? GRID_COLS_DEFAULT;
      const rows = baseActiva.gridRows ?? GRID_ROWS_DEFAULT;
      const otros = baseActiva.objetos.filter((o) => o.id !== id);
      const res = validarColocacionObjeto(
        def, actual.gx, actual.gy, cols, rows, baseActiva.piezas, otros, objetosCatalogo, nuevaRot
      );
      if (!res.valido) return;
    }
    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        objetos: baseActiva.objetos.map((o) => (o.id === id ? { ...o, rotacion: nuevaRot } : o)),
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
  },

  eliminarEnCeldaOArista: (gx, gy, orientacion) => {
    const { baseActiva, historial, objetosCatalogo } = get();
    const siguiente = eliminarEnCeldaOAristaEnBase(
      baseActiva, gx, gy, orientacion, objetosCatalogo
    );
    if (!siguiente) return;
    set({ historial: empujarHistorial(historial, baseActiva), baseActiva: siguiente });
    get().guardarBaseActiva();
  },

  eliminarPorId: (tipo, id) => {
    const { baseActiva, historial, seleccion, objetosCatalogo } = get();
    if (tipo === 'pieza') {
      const target = baseActiva.piezas.find((p) => p.id === id);
      if (target?.tipo === 'suelo') {
        const hayObjetoEncima = baseActiva.objetos.some((o) => {
          const def = objetosCatalogo.find((d) => d.id === o.objetoId);
          const celdas = def ? celdasOcupadasPorObjeto(o.gx, o.gy, def, o.rotacion ?? 0) : [{ gx: o.gx, gy: o.gy }];
          return celdas.some((c) => c.gx === target.gx && c.gy === target.gy);
        });
        if (hayObjetoEncima) return;
      }
    }
    const piezasNext =
      tipo === 'pieza'
        ? limpiarParedesHuerfanas(baseActiva.piezas.filter((p) => p.id !== id))
        : baseActiva.piezas;
    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        piezas: piezasNext,
        objetos: tipo === 'objeto' ? baseActiva.objetos.filter((o) => o.id !== id) : baseActiva.objetos,
        zonas: tipo === 'zona' ? baseActiva.zonas.filter((z) => z.id !== id) : baseActiva.zonas,
        fechaActualizacion: new Date().toISOString(),
      },
      seleccion: seleccion?.id === id ? null : seleccion,
    });
    get().guardarBaseActiva();
  },

  cambiarNivelPieza: (id, nivel) => {
    const nivelSeguro = Math.max(1, Math.min(5, nivel));
    const { baseActiva, historial, objetosCatalogo } = get();
    const actual = baseActiva.piezas.find((p) => p.id === id);
    if (!actual || actual.nivel === nivelSeguro) return;
    if (nivelSeguro < actual.nivel) {
      const check = puedeCambiarNivelPieza(
        actual,
        nivelSeguro,
        baseActiva.piezas,
        baseActiva.objetos,
        objetosCatalogo
      );
      if (!check.permitido) return;
    }
    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        piezas: baseActiva.piezas.map((p) => (p.id === id ? { ...p, nivel: nivelSeguro } : p)),
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
  },

  mejorarMasivo: (objetivo, nivel) => {
    const nivelSeguro = Math.max(1, Math.min(5, nivel));
    const { baseActiva, historial, objetosCatalogo } = get();
    const tipoObjetivo =
      objetivo === 'suelos'
        ? 'suelo'
        : objetivo === 'paredes'
        ? 'pared'
        : objetivo === 'puertas'
        ? 'puerta'
        : 'ventana';

    const piezasActualizadas = [...baseActiva.piezas];
    let huboCambio = false;

    for (let i = 0; i < piezasActualizadas.length; i++) {
      const p = piezasActualizadas[i];
      if (p.tipo !== tipoObjetivo || p.nivel === nivelSeguro) continue;
      if (nivelSeguro < p.nivel) {
        const check = puedeCambiarNivelPieza(
          p,
          nivelSeguro,
          piezasActualizadas,
          baseActiva.objetos,
          objetosCatalogo
        );
        if (!check.permitido) continue;
      }
      piezasActualizadas[i] = { ...p, nivel: nivelSeguro };
      huboCambio = true;
    }

    if (!huboCambio) return;

    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        piezas: piezasActualizadas,
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
  },

  confirmarZona: (etiqueta, color, celdas) => {
    const { baseActiva, historial } = get();
    const nuevaZona = {
      id: `z-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      etiqueta: etiqueta.trim() || 'Zona',
      color,
      celdas,
    };
    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        zonas: agregarZonaSinSolapar(baseActiva.zonas, nuevaZona),
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
  },

  actualizarZona: (id, etiqueta, color) => {
    const { baseActiva } = get();
    set({
      baseActiva: {
        ...baseActiva,
        zonas: baseActiva.zonas.map((z) =>
          z.id === id ? { ...z, etiqueta: etiqueta.trim() || z.etiqueta, color } : z
        ),
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
  },

  agregarCeldaAZona: (zonaId, celda) => {
    const { baseActiva, historial } = get();
    const siguientes = agregarCeldaAZonaLista(baseActiva.zonas, zonaId, celda);
    if (!siguientes) return;
    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        zonas: siguientes,
        fechaActualizacion: new Date().toISOString(),
      },
    });
    get().guardarBaseActiva();
  },

  quitarCeldaDeZona: (zonaId, celda) => {
    const { baseActiva, historial, seleccion } = get();
    const siguientes = quitarCeldaDeZonaLista(baseActiva.zonas, zonaId, celda);
    if (!siguientes) return;
    const sigueExistiendo = siguientes.some((z) => z.id === zonaId);
    set({
      historial: empujarHistorial(historial, baseActiva),
      baseActiva: {
        ...baseActiva,
        zonas: siguientes,
        fechaActualizacion: new Date().toISOString(),
      },
      seleccion: !sigueExistiendo && seleccion?.id === zonaId ? null : seleccion,
      modoEdicionZona: !sigueExistiendo && seleccion?.id === zonaId ? null : get().modoEdicionZona,
    });
    get().guardarBaseActiva();
  },

  deshacer: () => {
    const { historial } = get();
    if (historial.length === 0) return;
    const anterior = historial[historial.length - 1];
    set({
      baseActiva: anterior,
      historial: historial.slice(0, -1),
      seleccion: null,
    });
    get().guardarBaseActiva();
  },

  cargarBaseEnEditor: (base) => {
    set({ baseActiva: base, historial: [], seleccion: null });
  },
});
