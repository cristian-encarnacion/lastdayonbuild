export const GRID_BASE_COLS = 18;
export const GRID_BASE_ROWS = 18;
export const GRID_EXPANSION_ROWS = 6;
export const GRID_COLS_DEFAULT = GRID_BASE_COLS;
export const GRID_ROWS_DEFAULT = GRID_BASE_ROWS + GRID_EXPANSION_ROWS;

export const PICKUP_OBSTACLE = {
  gx: 11,
  gy: 20,
  ancho: 5,
  alto: 4,
} as const;

export type TipoMaterial = 'basico' | 'especial';

export interface MaterialDef {
  id: string;
  nombre: string;
  nombreEn: string;
  tipo: TipoMaterial;
  icono: string;
  color: string;
  url: string;
  fechaVerificacion: string;
  pendiente?: boolean;
}

export interface CostoItem {
  materialId: string;
  cantidad: number;
  pendiente?: boolean;
}

export type TipoPieza = 'suelo' | 'pared' | 'puerta' | 'ventana';
export type OrientacionArista = 'N' | 'W';

export interface NivelPiezaDef {
  nivel: number;
  nombreMaterial: string;
  nombreMaterialEn: string;
  costo: CostoItem[];
  url: string;
  fechaVerificacion: string;
  pendiente?: boolean;
}

export interface PiezaConstruccionDef {
  id: TipoPieza;
  nombre: string;
  nombreEn: string;
  tipo: TipoPieza;
  orden: number;
  url: string;
  fechaVerificacion: string;
  niveles: NivelPiezaDef[];
}

export type CategoriaObjeto = 'especial' | 'adornos' | 'muebles' | 'bancos_trabajo';

export interface ObjetoJuegoDef {
  id: string;
  nombre: string;
  nombreEn: string;
  categoria: CategoriaObjeto;
  nivelMinimo: {
    pisoMinimo: number;
    paredMinimo: number;
  };
  limitePorBase: number | null;
  grupoLimite?: string;
  limiteGrupo?: number;
  costo: CostoItem[];
  tamano: {
    ancho: number;
    alto: number;
  };
  ubicacion: 'suelo' | 'tierra' | 'cualquiera';
  capacidad?: string;
  capacidadEn?: string;
  esAlmacenEspecial?: boolean;
  mejoraSiguienteId?: string;
  url: string;
  fechaVerificacion: string;
  pendiente?: boolean;
}

export interface PiezaColocada {
  id: string;
  tipo: TipoPieza;
  gx: number;
  gy: number;
  orientacion?: OrientacionArista;
  nivel: number;
}

export interface ObjetoColocado {
  id: string;
  objetoId: string;
  gx: number;
  gy: number;
  rotacion?: 0 | 90;
}

export interface CeldaCoord {
  gx: number;
  gy: number;
}

export interface ZonaBase {
  id: string;
  etiqueta: string;
  color: string;
  celdas: CeldaCoord[];
}

export interface DisenoBase {
  version: number;
  id: string;
  nombre: string;
  gridCols?: number;
  gridRows?: number;
  gridSize: number;
  fechaCreacion: string;
  fechaActualizacion: string;
  piezas: PiezaColocada[];
  objetos: ObjetoColocado[];
  zonas: ZonaBase[];
}

export interface IndiceBaseItem {
  id: string;
  nombre: string;
  fechaActualizacion: string;
  totalPiezas: number;
  totalObjetos: number;
}

export type HerramientaActiva =
  | 'seleccionar'
  | 'colocar_pieza'
  | 'colocar_objeto'
  | 'borrar'
  | 'zona'
  | 'mejorar';

export type IdiomaApp = 'es' | 'en';
export type PantallaApp = 'principal' | 'constructor' | 'settings' | 'ayudar' | 'juego';
export type TabDerecho = 'propiedades' | 'costo_total' | 'especiales';
