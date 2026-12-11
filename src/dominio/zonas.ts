import type { CeldaCoord, ZonaBase } from '../datos/tipos';

export const COLORES_ZONA = [
  { id: 'ambar', nombre: 'Ámbar', hex: '#D97706' },
  { id: 'cobre', nombre: 'Terracota', hex: '#B45309' },
  { id: 'oliva', nombre: 'Oliva', hex: '#4D7C0F' },
  { id: 'pizarra', nombre: 'Acero', hex: '#0284C7' },
  { id: 'oxido', nombre: 'Óxido', hex: '#B91C1C' },
  { id: 'titanio', nombre: 'Grafito', hex: '#64748B' },
];

export function claveCelda(c: CeldaCoord): string {
  return `${c.gx}:${c.gy}`;
}

export function eliminarCeldasDeZonas(zonas: ZonaBase[], celdas: CeldaCoord[]): ZonaBase[] {
  const borrarSet = new Set(celdas.map(claveCelda));
  return zonas
    .map((z) => ({
      ...z,
      celdas: z.celdas.filter((c) => !borrarSet.has(claveCelda(c))),
    }))
    .filter((z) => z.celdas.length > 0);
}

export function agregarZonaSinSolapar(zonas: ZonaBase[], nueva: ZonaBase): ZonaBase[] {
  const limpias = eliminarCeldasDeZonas(zonas, nueva.celdas);
  if (nueva.celdas.length === 0) return limpias;
  return [...limpias, nueva];
}

export function centroideZona(celdas: CeldaCoord[]): CeldaCoord {
  if (celdas.length === 0) return { gx: 0, gy: 0 };
  const sum = celdas.reduce(
    (acc, c) => ({ gx: acc.gx + c.gx, gy: acc.gy + c.gy }),
    { gx: 0, gy: 0 }
  );
  return {
    gx: sum.gx / celdas.length,
    gy: sum.gy / celdas.length,
  };
}

export function agregarCeldaAZona(
  zonas: ZonaBase[],
  zonaId: string,
  celda: CeldaCoord
): ZonaBase[] | null {
  const target = zonas.find((z) => z.id === zonaId);
  if (!target) return null;
  const k = claveCelda(celda);
  if (target.celdas.some((c) => claveCelda(c) === k)) return null;

  return zonas
    .map((z) => {
      if (z.id === zonaId) {
        return { ...z, celdas: [...z.celdas, celda] };
      }
      return {
        ...z,
        celdas: z.celdas.filter((c) => claveCelda(c) !== k),
      };
    })
    .filter((z) => z.celdas.length > 0);
}

export function quitarCeldaDeZona(
  zonas: ZonaBase[],
  zonaId: string,
  celda: CeldaCoord
): ZonaBase[] | null {
  const target = zonas.find((z) => z.id === zonaId);
  if (!target) return null;
  const k = claveCelda(celda);
  if (!target.celdas.some((c) => claveCelda(c) === k)) return null;

  return zonas
    .map((z) =>
      z.id === zonaId
        ? { ...z, celdas: z.celdas.filter((c) => claveCelda(c) !== k) }
        : z
    )
    .filter((z) => z.celdas.length > 0);
}
