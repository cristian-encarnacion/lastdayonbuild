import type { StateCreator } from 'zustand';
import almacenesData from '../datos/almacenes.json';
import construccionData from '../datos/construccion.json';
import objetosData from '../datos/objetos.json';
import type { MaterialDef, ObjetoJuegoDef, PiezaConstruccionDef } from '../datos/tipos';
import type { BaseStore, DatosSlice } from './tiposStore';

export const crearDatosSlice: StateCreator<BaseStore, [], [], DatosSlice> = () => ({
  materiales: almacenesData as MaterialDef[],
  piezasCatalogo: (construccionData as PiezaConstruccionDef[]).sort((a, b) => a.orden - b.orden),
  objetosCatalogo: objetosData as ObjetoJuegoDef[],
});
