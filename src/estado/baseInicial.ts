import {
  GRID_COLS_DEFAULT,
  GRID_EXPANSION_ROWS,
  GRID_ROWS_DEFAULT,
  type DisenoBase,
  type PiezaColocada,
} from '../datos/tipos';

export function crearBaseInicial(
  id = 'base-inicial',
  nombre = 'Refugio Inicial'
): DisenoBase {
  const ahora = new Date().toISOString();
  const dy = GRID_EXPANSION_ROWS;
  const piezas: PiezaColocada[] = [
    { id: 'p-f1', tipo: 'suelo', gx: 7, gy: 6 + dy, nivel: 1 },
    { id: 'p-f2', tipo: 'suelo', gx: 8, gy: 6 + dy, nivel: 1 },
    { id: 'p-f3', tipo: 'suelo', gx: 7, gy: 7 + dy, nivel: 1 },
    { id: 'p-f4', tipo: 'suelo', gx: 8, gy: 7 + dy, nivel: 1 },
    { id: 'p-w1', tipo: 'pared', gx: 7, gy: 6 + dy, orientacion: 'N', nivel: 1 },
    { id: 'p-w2', tipo: 'ventana', gx: 8, gy: 6 + dy, orientacion: 'N', nivel: 1 },
    { id: 'p-w3', tipo: 'pared', gx: 7, gy: 6 + dy, orientacion: 'W', nivel: 1 },
    { id: 'p-w4', tipo: 'pared', gx: 7, gy: 7 + dy, orientacion: 'W', nivel: 1 },
    { id: 'p-w5', tipo: 'pared', gx: 9, gy: 6 + dy, orientacion: 'W', nivel: 1 },
    { id: 'p-w6', tipo: 'pared', gx: 9, gy: 7 + dy, orientacion: 'W', nivel: 1 },
    { id: 'p-w7', tipo: 'puerta', gx: 7, gy: 8 + dy, orientacion: 'N', nivel: 1 },
    { id: 'p-w8', tipo: 'pared', gx: 8, gy: 8 + dy, orientacion: 'N', nivel: 1 },
  ];

  return {
    version: 1,
    id,
    nombre,
    gridCols: GRID_COLS_DEFAULT,
    gridRows: GRID_ROWS_DEFAULT,
    gridSize: GRID_ROWS_DEFAULT,
    fechaCreacion: ahora,
    fechaActualizacion: ahora,
    piezas,
    objetos: [{ id: 'obj-1', objetoId: 'caja_pequena', gx: 7, gy: 6 + dy, rotacion: 0 }],
    zonas: [
      {
        id: 'zona-1',
        etiqueta: 'Almacén',
        color: '#D97706',
        celdas: [{ gx: 7, gy: 6 + dy }, { gx: 8, gy: 6 + dy }],
      },
    ],
  };
}

export function crearBaseMedianaPrueba(
  id = 'base-mediana-prueba',
  nombre = 'Base Mediana (Prueba)'
): DisenoBase {
  const ahora = new Date().toISOString();
  const piezas: PiezaColocada[] = [];

  // Suelos 7x6 (gx: 5..11, gy: 4..9)
  // - Bóveda (gx: 5..7, gy: 4..6): Nivel 3
  // - Taller (gx: 8..11, gy: 4..6): Nivel 2
  // - Vestíbulo oeste/norte (gx: 5..7 gy: 7..9, gx: 8..11 gy: 7..8): Nivel 2
  // - Vestíbulo entrada este (gx: 8..11, gy: 9): Nivel 1
  for (let gy = 4; gy <= 9; gy++) {
    for (let gx = 5; gx <= 11; gx++) {
      let nivel = 2;
      if (gx <= 7 && gy <= 6) {
        nivel = 3;
      } else if (gx >= 8 && gy === 9) {
        nivel = 1;
      }
      piezas.push({
        id: `m-f-${gx}-${gy}`,
        tipo: 'suelo',
        gx,
        gy,
        nivel,
      });
    }
  }

  // Perímetro Norte (gy = 4, N)
  for (let gx = 5; gx <= 11; gx++) {
    const nivel = gx <= 7 ? 3 : 2;
    const tipo = gx === 9 || gx === 11 ? 'ventana' : 'pared';
    piezas.push({
      id: `m-wn-${gx}`,
      tipo,
      gx,
      gy: 4,
      orientacion: 'N',
      nivel,
    });
  }

  // Perímetro Sur (gy = 10, N)
  for (let gx = 5; gx <= 11; gx++) {
    const nivel = gx <= 8 ? 2 : 1;
    let tipo: PiezaColocada['tipo'] = 'pared';
    if (gx === 6 || gx === 10) tipo = 'ventana';
    if (gx === 8) tipo = 'puerta';
    piezas.push({
      id: `m-ws-${gx}`,
      tipo,
      gx,
      gy: 10,
      orientacion: 'N',
      nivel,
    });
  }

  // Perímetro Oeste (gx = 5, W)
  for (let gy = 4; gy <= 9; gy++) {
    const nivel = gy <= 6 ? 3 : 2;
    const tipo = gy === 8 ? 'ventana' : 'pared';
    piezas.push({
      id: `m-ww-${gy}`,
      tipo,
      gx: 5,
      gy,
      orientacion: 'W',
      nivel,
    });
  }

  // Perímetro Este (gx = 12, W)
  for (let gy = 4; gy <= 9; gy++) {
    const nivel = gy <= 6 ? 2 : 1;
    let tipo: PiezaColocada['tipo'] = 'pared';
    if (gy === 5) tipo = 'puerta';
    if (gy === 8) tipo = 'ventana';
    piezas.push({
      id: `m-we-${gy}`,
      tipo,
      gx: 12,
      gy,
      orientacion: 'W',
      nivel,
    });
  }

  // Divisor interior Bóveda / Taller (gx = 8, W, gy: 4..6)
  for (let gy = 4; gy <= 6; gy++) {
    piezas.push({
      id: `m-wiv-${gy}`,
      tipo: gy === 5 ? 'puerta' : 'pared',
      gx: 8,
      gy,
      orientacion: 'W',
      nivel: 3,
    });
  }

  // Divisor interior Norte / Sur (gy = 7, N, gx: 5..11)
  for (let gx = 5; gx <= 11; gx++) {
    const nivel = gx <= 7 ? 3 : 2;
    piezas.push({
      id: `m-wih-${gx}`,
      tipo: gx === 9 ? 'puerta' : 'pared',
      gx,
      gy: 7,
      orientacion: 'N',
      nivel,
    });
  }

  const dy = GRID_EXPANSION_ROWS;

  return {
    version: 1,
    id,
    nombre,
    gridCols: GRID_COLS_DEFAULT,
    gridRows: GRID_ROWS_DEFAULT,
    gridSize: GRID_ROWS_DEFAULT,
    fechaCreacion: ahora,
    fechaActualizacion: ahora,
    piezas: piezas.map((p) => ({ ...p, gy: p.gy + dy })),
    objetos: [
      // Bóveda (suelo lv 3)
      { id: 'm-obj-1', objetoId: 'estanteria', gx: 5, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-2', objetoId: 'estanteria', gx: 6, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-3', objetoId: 'almacen_explosivos', gx: 7, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-4', objetoId: 'baul', gx: 5, gy: 5 + dy, rotacion: 0 },
      { id: 'm-obj-5', objetoId: 'caja_fuerte', gx: 5, gy: 6 + dy, rotacion: 0 },
      { id: 'm-obj-6', objetoId: 'armero', gx: 6, gy: 6 + dy, rotacion: 0 },
      { id: 'm-obj-7', objetoId: 'baul', gx: 7, gy: 6 + dy, rotacion: 0 },

      // Taller (suelo lv 2)
      { id: 'm-obj-8', objetoId: 'recicladora', gx: 8, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-9', objetoId: 'banco_carpinteria', gx: 10, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-10', objetoId: 'mesa_cantero', gx: 11, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-11', objetoId: 'almacen_piezas', gx: 10, gy: 6 + dy, rotacion: 0 },
      { id: 'm-obj-12', objetoId: 'caja_electronica', gx: 11, gy: 6 + dy, rotacion: 0 },

      // Vestíbulo y Arsenal (suelo lv 1-2)
      { id: 'm-obj-13', objetoId: 'almacen_equipo', gx: 5, gy: 7 + dy, rotacion: 0 },
      { id: 'm-obj-14', objetoId: 'estanteria_libros', gx: 7, gy: 7 + dy, rotacion: 0 },
      { id: 'm-obj-15', objetoId: 'nevera', gx: 10, gy: 7 + dy, rotacion: 0 },
      { id: 'm-obj-16', objetoId: 'despensa_mesa', gx: 11, gy: 7 + dy, rotacion: 0 },
      { id: 'm-obj-17', objetoId: 'botiquin_pared', gx: 5, gy: 8 + dy, rotacion: 0 },
      { id: 'm-obj-18', objetoId: 'cofre', gx: 5, gy: 9 + dy, rotacion: 0 },
      { id: 'm-obj-19', objetoId: 'cofre', gx: 6, gy: 9 + dy, rotacion: 0 },
      { id: 'm-obj-20', objetoId: 'tanque_combustible', gx: 7, gy: 9 + dy, rotacion: 0 },
      { id: 'm-obj-21', objetoId: 'maniqui', gx: 10, gy: 9 + dy, rotacion: 0 },
      { id: 'm-obj-22', objetoId: 'caja_pequena', gx: 11, gy: 9 + dy, rotacion: 0 },

      // Patio exterior (tierra, sin suelo)
      { id: 'm-obj-23', objetoId: 'horno_fundicion', gx: 13, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-24', objetoId: 'horno_fundicion', gx: 14, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-25', objetoId: 'almacen_materiales', gx: 15, gy: 4 + dy, rotacion: 0 },
      { id: 'm-obj-26', objetoId: 'huerto', gx: 13, gy: 6 + dy, rotacion: 0 },
      { id: 'm-obj-27', objetoId: 'recolector_lluvia', gx: 15, gy: 6 + dy, rotacion: 0 },
      { id: 'm-obj-28', objetoId: 'recolector_lluvia', gx: 15, gy: 7 + dy, rotacion: 0 },
    ],
    zonas: [
      {
        id: 'm-zona-boveda',
        etiqueta: 'Bóveda',
        color: '#B91C1C',
        celdas: [
          { gx: 5, gy: 4 + dy }, { gx: 6, gy: 4 + dy }, { gx: 7, gy: 4 + dy },
          { gx: 5, gy: 5 + dy }, { gx: 6, gy: 5 + dy }, { gx: 7, gy: 5 + dy },
          { gx: 5, gy: 6 + dy }, { gx: 6, gy: 6 + dy }, { gx: 7, gy: 6 + dy },
        ],
      },
      {
        id: 'm-zona-taller',
        etiqueta: 'Taller',
        color: '#D97706',
        celdas: [
          { gx: 8, gy: 4 + dy }, { gx: 9, gy: 4 + dy }, { gx: 10, gy: 4 + dy }, { gx: 11, gy: 4 + dy },
          { gx: 8, gy: 5 + dy }, { gx: 9, gy: 5 + dy }, { gx: 10, gy: 5 + dy }, { gx: 11, gy: 5 + dy },
          { gx: 8, gy: 6 + dy }, { gx: 9, gy: 6 + dy }, { gx: 10, gy: 6 + dy }, { gx: 11, gy: 6 + dy },
        ],
      },
      {
        id: 'm-zona-vestibulo',
        etiqueta: 'Vestíbulo',
        color: '#2563EB',
        celdas: [
          { gx: 5, gy: 7 + dy }, { gx: 6, gy: 7 + dy }, { gx: 7, gy: 7 + dy }, { gx: 8, gy: 7 + dy }, { gx: 9, gy: 7 + dy }, { gx: 10, gy: 7 + dy }, { gx: 11, gy: 7 + dy },
          { gx: 5, gy: 8 + dy }, { gx: 6, gy: 8 + dy }, { gx: 7, gy: 8 + dy }, { gx: 8, gy: 8 + dy }, { gx: 9, gy: 8 + dy }, { gx: 10, gy: 8 + dy }, { gx: 11, gy: 8 + dy },
          { gx: 5, gy: 9 + dy }, { gx: 6, gy: 9 + dy }, { gx: 7, gy: 9 + dy }, { gx: 8, gy: 9 + dy }, { gx: 9, gy: 9 + dy }, { gx: 10, gy: 9 + dy }, { gx: 11, gy: 9 + dy },
        ],
      },
      {
        id: 'm-zona-patio',
        etiqueta: 'Patio',
        color: '#4D7C0F',
        celdas: [
          { gx: 13, gy: 4 + dy }, { gx: 14, gy: 4 + dy }, { gx: 15, gy: 4 + dy },
          { gx: 13, gy: 5 + dy }, { gx: 14, gy: 5 + dy }, { gx: 15, gy: 5 + dy },
          { gx: 13, gy: 6 + dy }, { gx: 14, gy: 6 + dy }, { gx: 15, gy: 6 + dy },
          { gx: 13, gy: 7 + dy }, { gx: 14, gy: 7 + dy }, { gx: 15, gy: 7 + dy },
        ],
      },
    ],
  };
}
