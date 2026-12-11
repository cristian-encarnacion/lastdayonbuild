import type { StateCreator } from 'zustand';
import { COLORES_ZONA, claveCelda } from '../dominio/zonas';
import type { BaseStore, HerramientaSlice } from './tiposStore';

function normalizarAngulo(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export const crearHerramientaSlice: StateCreator<BaseStore, [], [], HerramientaSlice> = (set) => ({
  pantalla: 'constructor',
  herramienta: 'colocar_pieza',
  piezaActiva: 'suelo',
  objetoActivoId: 'caja_pequena',
  nivelColocacion: 1,
  anguloCamara: 0,
  tabDerecho: 'propiedades',
  seleccion: null,
  modoEdicionZona: null,
  zonaBorradorCeldas: [],
  zonaColorActivo: COLORES_ZONA[0].hex,
  mostrarZonas: true,

  setPantalla: (pantalla) => set({ pantalla }),

  setHerramienta: (herramienta) =>
    set((state) => ({
      herramienta,
      seleccion: herramienta === 'seleccionar' ? state.seleccion : null,
      modoEdicionZona: herramienta === 'seleccionar' ? state.modoEdicionZona : null,
    })),

  setPiezaActiva: (piezaActiva) =>
    set({
      piezaActiva,
      herramienta: 'colocar_pieza',
      seleccion: null,
      modoEdicionZona: null,
    }),

  setObjetoActivoId: (objetoActivoId) =>
    set({
      objetoActivoId,
      herramienta: 'colocar_objeto',
      seleccion: null,
      modoEdicionZona: null,
    }),

  setNivelColocacion: (nivel) =>
    set({ nivelColocacion: Math.max(1, Math.min(5, nivel)) }),

  rotarCamaraDelta: (deltaGrados) =>
    set((state) => ({
      anguloCamara: normalizarAngulo(state.anguloCamara + deltaGrados),
    })),

  setAnguloCamara: (grados) =>
    set({ anguloCamara: normalizarAngulo(grados) }),

  setTabDerecho: (tabDerecho) => set({ tabDerecho }),

  setSeleccion: (seleccion) =>
    set((state) => ({
      seleccion,
      tabDerecho: seleccion ? 'propiedades' : state.tabDerecho,
      modoEdicionZona: seleccion?.tipo === 'zona' ? state.modoEdicionZona : null,
    })),

  setModoEdicionZona: (modoEdicionZona) =>
    set((state) => ({
      modoEdicionZona,
      herramienta: modoEdicionZona ? 'seleccionar' : state.herramienta,
      mostrarZonas: modoEdicionZona ? true : state.mostrarZonas,
    })),

  agregarCeldaZonaBorrador: (celda) =>
    set((state) => {
      const targetKey = claveCelda(celda);
      const existe = state.zonaBorradorCeldas.some((c) => claveCelda(c) === targetKey);
      if (existe) return state;
      return { zonaBorradorCeldas: [...state.zonaBorradorCeldas, celda] };
    }),

  limpiarZonaBorrador: () => set({ zonaBorradorCeldas: [] }),

  setZonaColorActivo: (zonaColorActivo) => set({ zonaColorActivo }),

  toggleMostrarZonas: () => set((state) => ({ mostrarZonas: !state.mostrarZonas })),
});
