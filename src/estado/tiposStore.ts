import type {
  CeldaCoord,
  DisenoBase,
  HerramientaActiva,
  IdiomaApp,
  IndiceBaseItem,
  MaterialDef,
  ObjetoJuegoDef,
  OrientacionArista,
  PantallaApp,
  PiezaConstruccionDef,
  TabDerecho,
  TipoPieza,
} from '../datos/tipos';

export interface DatosSlice {
  materiales: MaterialDef[];
  piezasCatalogo: PiezaConstruccionDef[];
  objetosCatalogo: ObjetoJuegoDef[];
}

export interface SeleccionActiva {
  tipo: 'pieza' | 'objeto' | 'zona';
  id: string;
}

export type ModoEdicionZona = 'agregar' | 'quitar' | null;

export interface HerramientaSlice {
  pantalla: PantallaApp;
  herramienta: HerramientaActiva;
  piezaActiva: TipoPieza;
  objetoActivoId: string;
  nivelColocacion: number;
  anguloCamara: number;
  tabDerecho: TabDerecho;
  seleccion: SeleccionActiva | null;
  modoEdicionZona: ModoEdicionZona;
  zonaBorradorCeldas: CeldaCoord[];
  zonaColorActivo: string;
  mostrarZonas: boolean;
  setPantalla: (p: PantallaApp) => void;
  setHerramienta: (h: HerramientaActiva) => void;
  setPiezaActiva: (tipo: TipoPieza) => void;
  setObjetoActivoId: (id: string) => void;
  setNivelColocacion: (n: number) => void;
  rotarCamaraDelta: (deltaGrados: number) => void;
  setAnguloCamara: (grados: number) => void;
  setTabDerecho: (tab: TabDerecho) => void;
  setSeleccion: (s: SeleccionActiva | null) => void;
  setModoEdicionZona: (modo: ModoEdicionZona) => void;
  agregarCeldaZonaBorrador: (c: CeldaCoord) => void;
  limpiarZonaBorrador: () => void;
  setZonaColorActivo: (color: string) => void;
  toggleMostrarZonas: () => void;
}

export interface BaseSlice {
  baseActiva: DisenoBase;
  historial: DisenoBase[];
  setNombreBase: (nombre: string) => void;
  colocarPieza: (tipo: TipoPieza, gx: number, gy: number, orientacion?: OrientacionArista) => void;
  colocarObjeto: (objetoId: string, gx: number, gy: number) => { ok: boolean; motivo?: string; nivelRequerido?: number };
  mejorarObjeto: (id: string) => { ok: boolean; motivo?: string; nivelRequerido?: number };
  rotarObjeto: (id: string) => void;
  eliminarEnCeldaOArista: (gx: number, gy: number, orientacion?: OrientacionArista) => void;
  eliminarPorId: (tipo: 'pieza' | 'objeto' | 'zona', id: string) => void;
  cambiarNivelPieza: (id: string, nivel: number) => void;
  mejorarMasivo: (objetivo: 'paredes' | 'suelos' | 'puertas' | 'ventanas', nivel: number) => void;
  confirmarZona: (etiqueta: string, color: string, celdas: CeldaCoord[]) => void;
  actualizarZona: (id: string, etiqueta: string, color: string) => void;
  agregarCeldaAZona: (zonaId: string, celda: CeldaCoord) => void;
  quitarCeldaDeZona: (zonaId: string, celda: CeldaCoord) => void;
  deshacer: () => void;
  cargarBaseEnEditor: (base: DisenoBase) => void;
}

export interface PersistenciaSlice {
  indiceBases: IndiceBaseItem[];
  idioma: IdiomaApp;
  inicializarPersistencia: () => void;
  guardarBaseActiva: () => void;
  crearNuevaBase: (nombre?: string) => string;
  abrirBasePorId: (id: string) => void;
  duplicarBasePorId: (id: string) => void;
  borrarBasePorId: (id: string) => void;
  importarBaseNueva: (base: Omit<DisenoBase, 'id' | 'fechaCreacion' | 'fechaActualizacion'>) => string;
  setIdioma: (idioma: IdiomaApp) => void;
  borrarTodosDatosLocales: () => void;
  obtenerTodasBasesCompletas: () => DisenoBase[];
}

export type BaseStore = DatosSlice & HerramientaSlice & BaseSlice & PersistenciaSlice;
