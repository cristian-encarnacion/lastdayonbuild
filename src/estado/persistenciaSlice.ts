import type { StateCreator } from 'zustand';
import {
  GRID_COLS_DEFAULT,
  GRID_EXPANSION_ROWS,
  GRID_ROWS_DEFAULT,
  type DisenoBase,
  type IdiomaApp,
  type IndiceBaseItem,
} from '../datos/tipos';
import { crearBaseInicial, crearBaseMedianaPrueba } from './baseSlice';
import type { BaseStore, PersistenciaSlice } from './tiposStore';

const KEY_INDEX = 'ldoe-bases-index';
const KEY_BASE_PREFIX = 'ldoe-base-';
const KEY_ACTIVA = 'ldoe-base-activa-id';
const KEY_SETTINGS = 'ldoe-settings';
const KEY_SEED_MEDIANA = 'ldoe-seed-mediana-v1';
const KEY_MIGRACION_18X24 = 'ldoe-grid-18x24-v1';

function leerJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function escribirJson(key: string, valor: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(valor));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function resumenDeBase(base: DisenoBase): IndiceBaseItem {
  return {
    id: base.id,
    nombre: base.nombre,
    fechaActualizacion: base.fechaActualizacion,
    totalPiezas: base.piezas.length,
    totalObjetos: base.objetos.length,
  };
}

function migrarBase18x24(base: DisenoBase): DisenoBase {
  if (base.id === 'base-mediana-prueba') {
    return crearBaseMedianaPrueba();
  }
  if (base.id === 'base-inicial' && base.piezas.length === 12 && base.objetos.length === 1) {
    return crearBaseInicial();
  }
  if ((base.gridRows ?? 18) >= GRID_ROWS_DEFAULT && (base.gridCols ?? 18) === GRID_COLS_DEFAULT) {
    return base;
  }
  const dy = (base.gridRows ?? 18) < GRID_ROWS_DEFAULT ? GRID_EXPANSION_ROWS : 0;
  const maxGx = Math.max(
    0,
    ...base.piezas.map((p) => p.gx),
    ...base.objetos.map((o) => o.gx),
    ...base.zonas.flatMap((z) => z.celdas.map((c) => c.gx))
  );
  return {
    ...base,
    gridCols: maxGx >= GRID_COLS_DEFAULT ? Math.max(GRID_COLS_DEFAULT, base.gridCols ?? GRID_COLS_DEFAULT) : GRID_COLS_DEFAULT,
    gridRows: GRID_ROWS_DEFAULT,
    gridSize: GRID_ROWS_DEFAULT,
    piezas: dy > 0 ? base.piezas.map((p) => ({ ...p, gy: p.gy + dy })) : base.piezas,
    objetos: dy > 0 ? base.objetos.map((o) => ({ ...o, gy: o.gy + dy })) : base.objetos,
    zonas:
      dy > 0
        ? base.zonas.map((z) => ({
            ...z,
            celdas: z.celdas.map((c) => ({ gx: c.gx, gy: c.gy + dy })),
          }))
        : base.zonas,
  };
}

let timerGuardado: ReturnType<typeof setTimeout> | null = null;
let callbackFlushPendiente: (() => void) | null = null;
let listenerRegistrado = false;

function ejecutarFlushPendiente(): void {
  if (timerGuardado !== null) {
    clearTimeout(timerGuardado);
    timerGuardado = null;
  }
  if (callbackFlushPendiente) {
    const fn = callbackFlushPendiente;
    callbackFlushPendiente = null;
    fn();
  }
}

function asegurarListenerUnload(): void {
  if (listenerRegistrado || typeof window === 'undefined') return;
  listenerRegistrado = true;
  window.addEventListener('pagehide', ejecutarFlushPendiente);
  window.addEventListener('beforeunload', ejecutarFlushPendiente);
}

export const crearPersistenciaSlice: StateCreator<BaseStore, [], [], PersistenciaSlice> = (set, get) => ({
  indiceBases: [],
  idioma: 'es',

  inicializarPersistencia: () => {
    asegurarListenerUnload();
    const settings = leerJson<{ idioma?: IdiomaApp }>(KEY_SETTINGS);
    const idioma: IdiomaApp = settings?.idioma === 'en' ? 'en' : 'es';

    let indice = leerJson<IndiceBaseItem[]>(KEY_INDEX);
    if (!indice || indice.length === 0) {
      const inicial = crearBaseInicial();
      const mediana = crearBaseMedianaPrueba();
      escribirJson(`${KEY_BASE_PREFIX}${inicial.id}`, inicial);
      escribirJson(`${KEY_BASE_PREFIX}${mediana.id}`, mediana);
      indice = [resumenDeBase(inicial), resumenDeBase(mediana)];
      escribirJson(KEY_INDEX, indice);
      localStorage.setItem(KEY_ACTIVA, inicial.id);
      localStorage.setItem(KEY_SEED_MEDIANA, '1');
      localStorage.setItem(KEY_MIGRACION_18X24, '1');
      set({ indiceBases: indice, baseActiva: inicial, idioma });
      return;
    }

    if (!localStorage.getItem(KEY_SEED_MEDIANA)) {
      if (!indice.some((i) => i.id === 'base-mediana-prueba')) {
        const mediana = crearBaseMedianaPrueba();
        escribirJson(`${KEY_BASE_PREFIX}${mediana.id}`, mediana);
        indice = [...indice, resumenDeBase(mediana)];
        escribirJson(KEY_INDEX, indice);
      }
      localStorage.setItem(KEY_SEED_MEDIANA, '1');
    }

    if (!localStorage.getItem(KEY_MIGRACION_18X24)) {
      indice = indice.map((item) => {
        const b = leerJson<DisenoBase>(`${KEY_BASE_PREFIX}${item.id}`);
        if (!b) return item;
        const migrada = migrarBase18x24(b);
        escribirJson(`${KEY_BASE_PREFIX}${item.id}`, migrada);
        return resumenDeBase(migrada);
      });
      escribirJson(KEY_INDEX, indice);
      localStorage.setItem(KEY_MIGRACION_18X24, '1');
    }

    const activaId = localStorage.getItem(KEY_ACTIVA) || indice[0].id;
    let baseGuardada =
      leerJson<DisenoBase>(`${KEY_BASE_PREFIX}${activaId}`) ||
      leerJson<DisenoBase>(`${KEY_BASE_PREFIX}${indice[0].id}`) ||
      crearBaseInicial();

    if ((baseGuardada.gridRows ?? 18) < GRID_ROWS_DEFAULT) {
      baseGuardada = migrarBase18x24(baseGuardada);
      escribirJson(`${KEY_BASE_PREFIX}${baseGuardada.id}`, baseGuardada);
    }

    set({
      indiceBases: indice,
      baseActiva: baseGuardada,
      idioma,
    });
  },

  guardarBaseActiva: () => {
    asegurarListenerUnload();
    const ejecutar = () => {
      const { baseActiva, indiceBases } = get();
      escribirJson(`${KEY_BASE_PREFIX}${baseActiva.id}`, baseActiva);
      try {
        localStorage.setItem(KEY_ACTIVA, baseActiva.id);
      } catch {
        // Ignore storage quota errors gracefully
      }

      const resumen = resumenDeBase(baseActiva);
      const existe = indiceBases.some((i) => i.id === baseActiva.id);
      const nuevoIndice = existe
        ? indiceBases.map((i) => (i.id === baseActiva.id ? resumen : i))
        : [resumen, ...indiceBases];

      escribirJson(KEY_INDEX, nuevoIndice);
      set({ indiceBases: nuevoIndice });
    };

    callbackFlushPendiente = ejecutar;
    if (timerGuardado !== null) {
      clearTimeout(timerGuardado);
    }
    timerGuardado = setTimeout(() => {
      timerGuardado = null;
      if (callbackFlushPendiente) {
        const fn = callbackFlushPendiente;
        callbackFlushPendiente = null;
        fn();
      }
    }, 280);
  },

  crearNuevaBase: (nombre) => {
    ejecutarFlushPendiente();
    const id = `base-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const ahora = new Date().toISOString();
    const nueva: DisenoBase = {
      version: 1,
      id,
      nombre: (nombre || '').trim() || `Base ${get().indiceBases.length + 1}`,
      gridCols: GRID_COLS_DEFAULT,
      gridRows: GRID_ROWS_DEFAULT,
      gridSize: GRID_COLS_DEFAULT,
      fechaCreacion: ahora,
      fechaActualizacion: ahora,
      piezas: [],
      objetos: [],
      zonas: [],
    };
    escribirJson(`${KEY_BASE_PREFIX}${id}`, nueva);
    localStorage.setItem(KEY_ACTIVA, id);
    const nuevoIndice = [resumenDeBase(nueva), ...get().indiceBases];
    escribirJson(KEY_INDEX, nuevoIndice);
    set({
      baseActiva: nueva,
      historial: [],
      indiceBases: nuevoIndice,
      seleccion: null,
      pantalla: 'constructor',
    });
    return id;
  },

  abrirBasePorId: (id) => {
    ejecutarFlushPendiente();
    let cargada = leerJson<DisenoBase>(`${KEY_BASE_PREFIX}${id}`);
    if (!cargada) return;
    if ((cargada.gridRows ?? 18) < GRID_ROWS_DEFAULT) {
      cargada = migrarBase18x24(cargada);
      escribirJson(`${KEY_BASE_PREFIX}${id}`, cargada);
    }
    localStorage.setItem(KEY_ACTIVA, id);
    set({
      baseActiva: cargada,
      historial: [],
      seleccion: null,
      pantalla: 'constructor',
    });
  },

  duplicarBasePorId: (id) => {
    ejecutarFlushPendiente();
    const origen = leerJson<DisenoBase>(`${KEY_BASE_PREFIX}${id}`);
    if (!origen) return;
    const nuevoId = `base-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const ahora = new Date().toISOString();
    const copia: DisenoBase = {
      ...origen,
      id: nuevoId,
      nombre: `${origen.nombre} (Copia)`,
      fechaCreacion: ahora,
      fechaActualizacion: ahora,
    };
    escribirJson(`${KEY_BASE_PREFIX}${nuevoId}`, copia);
    const nuevoIndice = [resumenDeBase(copia), ...get().indiceBases];
    escribirJson(KEY_INDEX, nuevoIndice);
    set({ indiceBases: nuevoIndice });
  },

  borrarBasePorId: (id) => {
    ejecutarFlushPendiente();
    localStorage.removeItem(`${KEY_BASE_PREFIX}${id}`);
    const filtrado = get().indiceBases.filter((i) => i.id !== id);
    if (filtrado.length === 0) {
      const nueva = crearBaseInicial(`base-${Date.now()}`, 'Base 1');
      escribirJson(`${KEY_BASE_PREFIX}${nueva.id}`, nueva);
      const idx = [resumenDeBase(nueva)];
      escribirJson(KEY_INDEX, idx);
      localStorage.setItem(KEY_ACTIVA, nueva.id);
      set({ indiceBases: idx, baseActiva: nueva, seleccion: null });
      return;
    }
    escribirJson(KEY_INDEX, filtrado);
    const actualId = get().baseActiva.id;
    if (actualId === id) {
      const siguiente = leerJson<DisenoBase>(`${KEY_BASE_PREFIX}${filtrado[0].id}`);
      if (siguiente) {
        localStorage.setItem(KEY_ACTIVA, siguiente.id);
        set({ indiceBases: filtrado, baseActiva: siguiente, seleccion: null });
        return;
      }
    }
    set({ indiceBases: filtrado });
  },

  importarBaseNueva: (datos) => {
    ejecutarFlushPendiente();
    const id = `base-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const ahora = new Date().toISOString();
    const nueva: DisenoBase = {
      version: 1,
      id,
      nombre: datos.nombre,
      gridCols: datos.gridCols || GRID_COLS_DEFAULT,
      gridRows: datos.gridRows || GRID_ROWS_DEFAULT,
      gridSize: datos.gridSize || GRID_COLS_DEFAULT,
      fechaCreacion: ahora,
      fechaActualizacion: ahora,
      piezas: datos.piezas,
      objetos: datos.objetos,
      zonas: datos.zonas,
    };
    escribirJson(`${KEY_BASE_PREFIX}${id}`, nueva);
    localStorage.setItem(KEY_ACTIVA, id);
    const nuevoIndice = [resumenDeBase(nueva), ...get().indiceBases];
    escribirJson(KEY_INDEX, nuevoIndice);
    set({
      indiceBases: nuevoIndice,
      baseActiva: nueva,
      seleccion: null,
      pantalla: 'constructor',
    });
    return id;
  },

  setIdioma: (idioma) => {
    escribirJson(KEY_SETTINGS, { idioma });
    set({ idioma });
  },

  borrarTodosDatosLocales: () => {
    if (timerGuardado !== null) {
      clearTimeout(timerGuardado);
      timerGuardado = null;
    }
    callbackFlushPendiente = null;
    for (const item of get().indiceBases) {
      localStorage.removeItem(`${KEY_BASE_PREFIX}${item.id}`);
    }
    localStorage.removeItem(KEY_INDEX);
    localStorage.removeItem(KEY_ACTIVA);
    const nueva = crearBaseInicial();
    const mediana = crearBaseMedianaPrueba();
    escribirJson(`${KEY_BASE_PREFIX}${nueva.id}`, nueva);
    escribirJson(`${KEY_BASE_PREFIX}${mediana.id}`, mediana);
    const idx = [resumenDeBase(nueva), resumenDeBase(mediana)];
    escribirJson(KEY_INDEX, idx);
    localStorage.setItem(KEY_ACTIVA, nueva.id);
    localStorage.setItem(KEY_SEED_MEDIANA, '1');
    set({
      indiceBases: idx,
      baseActiva: nueva,
      seleccion: null,
    });
  },

  obtenerTodasBasesCompletas: () => {
    ejecutarFlushPendiente();
    const lista: DisenoBase[] = [];
    for (const item of get().indiceBases) {
      const b = leerJson<DisenoBase>(`${KEY_BASE_PREFIX}${item.id}`);
      if (b) lista.push(b);
    }
    return lista;
  },
});
