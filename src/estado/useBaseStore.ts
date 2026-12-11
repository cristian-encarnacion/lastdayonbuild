import { create } from 'zustand';
import { crearBaseSlice } from './baseSlice';
import { crearDatosSlice } from './datosSlice';
import { crearHerramientaSlice } from './herramientaSlice';
import { crearPersistenciaSlice } from './persistenciaSlice';
import type { BaseStore } from './tiposStore';

export const useBaseStore = create<BaseStore>()((...a) => ({
  ...crearDatosSlice(...a),
  ...crearHerramientaSlice(...a),
  ...crearBaseSlice(...a),
  ...crearPersistenciaSlice(...a),
}));
