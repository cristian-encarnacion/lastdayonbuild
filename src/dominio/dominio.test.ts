import assert from 'node:assert/strict';
import test from 'node:test';
import almacenes from '../datos/almacenes.json';
import construccion from '../datos/construccion.json';
import objetos from '../datos/objetos.json';
import {
  GRID_BASE_COLS,
  GRID_BASE_ROWS,
  GRID_COLS_DEFAULT,
  GRID_EXPANSION_ROWS,
  GRID_ROWS_DEFAULT,
  PICKUP_OBSTACLE,
  type CategoriaObjeto,
  type MaterialDef,
  type ObjetoColocado,
  type ObjetoJuegoDef,
  type PiezaColocada,
  type PiezaConstruccionDef,
} from '../datos/tipos';
import { calcularCostoAcumuladoPieza, calcularCostoTotalBase } from './costos';
import { exportarDisenoJson, validarEImportarDiseno } from './exportacion';
import {
  CAMARA_DEFAULT,
  detectarAristaCercana,
  gridToScreen,
  screenToCelda,
  type CamaraIso,
} from './isometria';
import {
  celdasOcupadasPorObjeto,
  contarObjetosPorLimite,
  limpiarParedesHuerfanas,
  obtenerNivelMinimoPermitidoPieza,
  puedeCambiarNivelPieza,
  validarColocacionObjeto,
  validarColocacionPieza,
  validarMejoraObjeto,
} from './validaciones';
import {
  agregarCeldaAZona,
  agregarZonaSinSolapar,
  quitarCeldaDeZona,
} from './zonas';
import {
  encontrarPuertaCercana,
  encontrarSpawnSeguro,
  moverJugadorConColisiones,
  puedeCerrarPuerta,
} from './fisicaJuego';
import { crearBaseMedianaPrueba } from '../estado/baseInicial';

const catPiezas = construccion as PiezaConstruccionDef[];
const catObjetos = objetos as ObjetoJuegoDef[];
const catMats = almacenes as MaterialDef[];

test('costo acumulativo suma niveles anteriores sin candados', () => {
  const c1 = calcularCostoAcumuladoPieza('pared', 1, catPiezas);
  const c2 = calcularCostoAcumuladoPieza('pared', 2, catPiezas);
  assert.equal(c1.mapa.tronco_pino, 1);
  assert.equal(c2.mapa.tronco_pino, 1);
  assert.equal(c2.mapa.ladrillo_piedra, 5);
  assert.equal(c2.mapa.tablon_pino, 10);
});

test('costo total de la base separa materiales basicos y especiales y omite pendientes', () => {
  const piezas: PiezaColocada[] = [
    { id: 'p1', tipo: 'suelo', gx: 0, gy: 0, nivel: 5 },
  ];
  const resumen = calcularCostoTotalBase(
    piezas,
    [{ id: 'o1', objetoId: 'boveda_blindada', gx: 0, gy: 0 }],
    catPiezas,
    catObjetos,
    catMats
  );
  assert.equal(resumen.tienePendientes, true);
  assert.ok(resumen.basicos.some((m) => m.material.id === 'ladrillo_piedra'));
  assert.ok(resumen.especiales.some((m) => m.material.id === 'barra_titanio' && m.cantidad === 10));
});

test('validacion de nivel minimo y limite por base (40 almacenamiento)', () => {
  const cofre = catObjetos.find((o) => o.id === 'cofre')!;
  const estanteria = catObjetos.find((o) => o.id === 'estanteria')!;
  const boveda = catObjetos.find((o) => o.id === 'boveda_blindada')!;

  const piso1: PiezaColocada[] = [{ id: 'f1', tipo: 'suelo', gx: 2, gy: 2, nivel: 1 }];
  const resFail = validarColocacionObjeto(cofre, 2, 2, 20, 18, piso1, [], catObjetos);
  assert.equal(resFail.valido, false);
  assert.equal(resFail.motivo, 'piso_minimo');

  const piso2: PiezaColocada[] = [{ id: 'f1', tipo: 'suelo', gx: 2, gy: 2, nivel: 2 }];
  const resOk = validarColocacionObjeto(cofre, 2, 2, 20, 18, piso2, [], catObjetos);
  assert.equal(resOk.valido, true);

  const piso3SinPared: PiezaColocada[] = [{ id: 'f1', tipo: 'suelo', gx: 2, gy: 2, nivel: 3 }];
  const resParedFail = validarColocacionObjeto(boveda, 2, 2, 20, 18, piso3SinPared, [], catObjetos);
  assert.equal(resParedFail.valido, false);
  assert.equal(resParedFail.motivo, 'pared_minima');

  const piso3ConPared: PiezaColocada[] = [
    ...piso3SinPared,
    { id: 'w1', tipo: 'pared', gx: 2, gy: 2, orientacion: 'N', nivel: 3 },
  ];
  const resParedOk = validarColocacionObjeto(boveda, 2, 2, 20, 18, piso3ConPared, [], catObjetos);
  assert.equal(resParedOk.valido, true);

  const cuarenta = Array.from({ length: 40 }, (_, i) => ({
    id: `c-${i}`,
    objetoId: 'caja_pequena',
    gx: i % 10,
    gy: Math.floor(i / 10),
  }));
  const lim = contarObjetosPorLimite(estanteria, cuarenta, catObjetos);
  assert.equal(lim.actual, 40);
  assert.equal(lim.maximo, 40);
  assert.equal(lim.alcanzado, true);
});

test('reglas de construccion: pared requiere suelo adyacente y borrar suelo limpia huerfanas', () => {
  const sinSuelo = validarColocacionPieza('pared', 3, 3, 'N', 20, 18, []);
  assert.equal(sinSuelo.valido, false);
  assert.equal(sinSuelo.motivo, 'sin_suelo');

  const piezas: PiezaColocada[] = [
    { id: 'f1', tipo: 'suelo', gx: 3, gy: 3, nivel: 1 },
    { id: 'f2', tipo: 'suelo', gx: 3, gy: 2, nivel: 1 },
  ];
  const conSuelo = validarColocacionPieza('pared', 3, 3, 'N', 20, 18, piezas);
  assert.equal(conSuelo.valido, true);

  const conParedes: PiezaColocada[] = [
    { id: 'f2', tipo: 'suelo', gx: 3, gy: 2, nivel: 1 },
    { id: 'w-compartida', tipo: 'pared', gx: 3, gy: 3, orientacion: 'N', nivel: 1 },
    { id: 'w-huerfana', tipo: 'puerta', gx: 3, gy: 4, orientacion: 'N', nivel: 1 },
  ];
  const limpias = limpiarParedesHuerfanas(conParedes);
  assert.ok(limpias.some((p) => p.id === 'w-compartida'));
  assert.ok(!limpias.some((p) => p.id === 'w-huerfana'));
});

test('mejora de almacenamiento respeta nivel de suelo incluso con limite 40/40', () => {
  const caja: ObjetoColocado = { id: 'c0', objetoId: 'caja_pequena', gx: 0, gy: 0 };
  const cuarenta: ObjetoColocado[] = [
    caja,
    ...Array.from({ length: 39 }, (_, i) => ({
      id: `cx-${i}`,
      objetoId: 'caja_pequena',
      gx: (i + 1) % 10,
      gy: Math.floor((i + 1) / 10),
    })),
  ];

  const sueloNv1: PiezaColocada[] = [{ id: 's1', tipo: 'suelo', gx: 0, gy: 0, nivel: 1 }];
  const fail = validarMejoraObjeto(caja, 20, 18, sueloNv1, cuarenta, catObjetos);
  assert.equal(fail.validacion.valido, false);
  assert.equal(fail.validacion.motivo, 'piso_minimo');

  const sueloNv2: PiezaColocada[] = [{ id: 's1', tipo: 'suelo', gx: 0, gy: 0, nivel: 2 }];
  const ok = validarMejoraObjeto(caja, 20, 18, sueloNv2, cuarenta, catObjetos);
  assert.equal(ok.validacion.valido, true);
  assert.equal(ok.siguienteDef?.id, 'cofre');
});

test('cuadricula 18x24 bloquea camioneta 5x4 y valida objetos multi-celda', () => {
  const huerto = catObjetos.find((o) => o.id === 'huerto')!;
  const garaje = catObjetos.find((o) => o.id === 'garaje')!;

  assert.equal(celdasOcupadasPorObjeto(1, 1, huerto).length, 4);
  assert.equal(celdasOcupadasPorObjeto(1, 1, garaje).length, 12);

  const resCamioneta = validarColocacionObjeto(huerto, 14, 20, 18, 24, [], [], catObjetos);
  assert.equal(resCamioneta.valido, false);
  assert.equal(resCamioneta.motivo, 'camioneta');

  const resEsquinaLibre = validarColocacionObjeto(huerto, 16, 20, 18, 24, [], [], catObjetos);
  assert.equal(resEsquinaLibre.valido, true);

  const resHuertoOk = validarColocacionObjeto(huerto, 1, 1, 20, 18, [], [], catObjetos);
  assert.equal(resHuertoOk.valido, true);

  const resGarajeOk = validarColocacionObjeto(garaje, 2, 2, 20, 18, [], [], catObjetos);
  assert.equal(resGarajeOk.valido, true);

  const resGarajeConSuelo = validarColocacionObjeto(
    garaje,
    2,
    2,
    20,
    18,
    [{ id: 'sg', tipo: 'suelo', gx: 2, gy: 2, nivel: 1 }],
    [],
    catObjetos
  );
  assert.equal(resGarajeConSuelo.valido, false);
  assert.equal(resGarajeConSuelo.motivo, 'solo_tierra');
});

test('zonas reemplazan celdas solapadas sin duplicar', () => {
  const z1 = { id: 'z1', etiqueta: 'A', color: '#D97706', celdas: [{ gx: 0, gy: 0 }, { gx: 1, gy: 0 }] };
  const z2 = { id: 'z2', etiqueta: 'B', color: '#4D7C0F', celdas: [{ gx: 1, gy: 0 }] };
  const res = agregarZonaSinSolapar([z1], z2);
  assert.equal(res.length, 2);
  assert.equal(res[0].celdas.length, 1);
  assert.equal(res[1].celdas.length, 1);
});

test('proyeccion isometrica y deteccion de aristas en angulos continuos de camara', () => {
  for (const angulo of [0, 37, 90, 145, 270]) {
    const cam: CamaraIso = { ...CAMARA_DEFAULT, angulo };
    const centro = gridToScreen(3.5, 4.5, cam);
    const celda = screenToCelda(centro.x, centro.y, cam);
    assert.deepEqual(celda, { gx: 3, gy: 4 });

    const bordeN = gridToScreen(3.5, 4, cam);
    const arista = detectarAristaCercana(bordeN.x, bordeN.y, cam);
    assert.deepEqual(arista, { gx: 3, gy: 4, orientacion: 'N' });
  }
});

test('exportacion e importacion conservan el diseno y rechazan esquemas rotos', () => {
  const json = exportarDisenoJson({
    version: 1,
    id: 'base-1',
    nombre: 'Fortaleza',
    gridCols: 20,
    gridRows: 18,
    gridSize: 20,
    fechaCreacion: '2026-11-30T00:00:00Z',
    fechaActualizacion: '2026-11-30T00:00:00Z',
    piezas: [{ id: 'p1', tipo: 'suelo', gx: 1, gy: 1, nivel: 3 }],
    objetos: [{ id: 'o1', objetoId: 'cofre', gx: 1, gy: 1, rotacion: 90 }],
    zonas: [{ id: 'z1', etiqueta: 'Armas', color: '#B91C1C', celdas: [{ gx: 1, gy: 1 }] }],
  });
  const imp = validarEImportarDiseno(json);
  assert.equal(imp.ok, true);
  if (imp.ok) {
    assert.equal(imp.datos.nombre, 'Fortaleza');
    assert.equal(imp.datos.gridCols, 20);
    assert.equal(imp.datos.gridRows, 18);
    assert.equal(imp.datos.piezas[0].nivel, 3);
    assert.equal(imp.datos.objetos[0].rotacion, 90);
    assert.equal(imp.datos.zonas[0].etiqueta, 'Armas');
  }
  const malo = validarEImportarDiseno('{"version": "x"}');
  assert.equal(malo.ok, false);
});

test('almacenes especiales de la wiki validan suelo, tierra y limites por base', () => {
  const almacen = catObjetos.find((o) => o.id === 'almacen_materiales')!;
  const cajaFuerte = catObjetos.find((o) => o.id === 'caja_fuerte')!;
  const maniqui = catObjetos.find((o) => o.id === 'maniqui')!;

  const conSuelo: PiezaColocada[] = [{ id: 's1', tipo: 'suelo', gx: 1, gy: 1, nivel: 3 }];
  const resAlmacenEnSuelo = validarColocacionObjeto(almacen, 1, 1, 20, 18, conSuelo, [], catObjetos);
  assert.equal(resAlmacenEnSuelo.valido, false);
  assert.equal(resAlmacenEnSuelo.motivo, 'solo_tierra');

  const resAlmacenEnTierra = validarColocacionObjeto(almacen, 1, 1, 20, 18, [], [], catObjetos);
  assert.equal(resAlmacenEnTierra.valido, true);

  const cincoCajasFuertes: ObjetoColocado[] = Array.from({ length: 5 }, (_, i) => ({
    id: `sf-${i}`,
    objetoId: 'caja_fuerte',
    gx: i,
    gy: 0,
  }));
  assert.equal(contarObjetosPorLimite(cajaFuerte, cincoCajasFuertes, catObjetos).alcanzado, true);
  assert.equal(contarObjetosPorLimite(maniqui, cincoCajasFuertes, catObjetos).maximo, 4);
});

test('fisica de modo juego bloquea paredes y objetos y permite cruzar puertas abiertas', () => {
  const piezas: PiezaColocada[] = [
    { id: 's1', tipo: 'suelo', gx: 2, gy: 2, nivel: 2 },
    { id: 's2', tipo: 'suelo', gx: 2, gy: 1, nivel: 2 },
    { id: 'w1', tipo: 'pared', gx: 2, gy: 2, orientacion: 'N', nivel: 2 },
    { id: 'd1', tipo: 'puerta', gx: 3, gy: 2, orientacion: 'N', nivel: 2 },
  ];
  const objetosJuego: ObjetoColocado[] = [
    { id: 'o1', objetoId: 'cofre', gx: 5, gy: 5 },
  ];

  // Intento cruzar pared en y=2 desde y=2.4 hacia y=1.5 -> bloqueado antes de y=2
  const trasPared = moverJugadorConColisiones(
    { x: 2.5, y: 2.4 },
    0,
    -0.9,
    piezas,
    objetosJuego,
    catObjetos,
    new Set(),
    20,
    18
  );
  assert.ok(trasPared.y > 2.2);

  // Puerta cerrada bloquea el paso
  const trasPuertaCerrada = moverJugadorConColisiones(
    { x: 3.5, y: 2.4 },
    0,
    -0.9,
    piezas,
    objetosJuego,
    catObjetos,
    new Set(),
    20,
    18
  );
  assert.ok(trasPuertaCerrada.y > 2.2);

  // Puerta abierta permite cruzar por el centro del marco
  const abiertas = new Set(['d1']);
  const trasPuertaAbierta = moverJugadorConColisiones(
    { x: 3.5, y: 2.4 },
    0,
    -0.9,
    piezas,
    objetosJuego,
    catObjetos,
    abiertas,
    20,
    18
  );
  assert.ok(trasPuertaAbierta.y < 1.8);

  // Deteccion de puerta cercana y bloqueo de cierre cuando el jugador esta en el marco
  const puertaCerca = encontrarPuertaCercana({ x: 3.5, y: 2.0 }, piezas);
  assert.equal(puertaCerca?.id, 'd1');
  assert.equal(puedeCerrarPuerta({ x: 3.5, y: 2.0 }, piezas[3]), false);
  assert.equal(puedeCerrarPuerta({ x: 3.5, y: 2.5 }, piezas[3]), true);

  // Cofre solido impide atravesar su centro
  const trasCofre = moverJugadorConColisiones(
    { x: 5.5, y: 4.5 },
    0,
    1.0,
    piezas,
    objetosJuego,
    catObjetos,
    new Set(),
    20,
    18
  );
  assert.ok(trasCofre.y < 5.1);
});

test('base mediana de prueba cumple todas las reglas de construccion, objetos, zonas y spawn', () => {
  const base = crearBaseMedianaPrueba();
  const cols = base.gridCols ?? 20;
  const rows = base.gridRows ?? 18;

  // Todas las piezas tienen colocacion valida (sin paredes huerfanas ni en camioneta)
  for (const p of base.piezas) {
    const res = validarColocacionPieza(p.tipo, p.gx, p.gy, p.orientacion, cols, rows, base.piezas);
    assert.equal(res.valido, true, `Pieza invalida ${p.id}: ${res.motivo}`);
  }

  // Cada objeto cumple requisitos de piso/tierra/camioneta/solapamiento/limites
  for (let i = 0; i < base.objetos.length; i++) {
    const obj = base.objetos[i];
    const def = catObjetos.find((d) => d.id === obj.objetoId);
    assert.ok(def, `Objeto desconocido ${obj.objetoId}`);
    const otros = base.objetos.filter((_, idx) => idx !== i);
    const res = validarColocacionObjeto(
      def,
      obj.gx,
      obj.gy,
      cols,
      rows,
      base.piezas,
      otros,
      catObjetos,
      obj.rotacion ?? 0
    );
    assert.equal(res.valido, true, `Objeto invalido ${obj.id} (${obj.objetoId}): ${res.motivo}`);
  }

  // Zonas no se solapan y cubren sus areas
  const celdasVistas = new Set<string>();
  for (const z of base.zonas) {
    for (const c of z.celdas) {
      const k = `${c.gx}:${c.gy}`;
      assert.equal(celdasVistas.has(k), false, `Celda duplicada en zonas: ${k}`);
      celdasVistas.add(k);
    }
  }
  assert.equal(base.zonas.length, 4);

  // Roundtrip JSON y spawn seguro
  const json = exportarDisenoJson(base);
  const reimp = validarEImportarDiseno(json);
  assert.equal(reimp.ok, true);

  const spawn = encontrarSpawnSeguro(base.piezas, base.objetos, catObjetos, cols, rows);
  assert.ok(spawn.x >= 0 && spawn.x <= cols && spawn.y >= 0 && spawn.y <= rows);
});

test('agregarCeldaAZona y quitarCeldaDeZona expanden y eliminan cuadrados sin solapar', () => {
  const z1 = { id: 'z1', etiqueta: 'Taller', color: '#D97706', celdas: [{ gx: 1, gy: 1 }] };
  const z2 = { id: 'z2', etiqueta: 'Patio', color: '#4D7C0F', celdas: [{ gx: 2, gy: 1 }, { gx: 2, gy: 2 }] };

  // Expandir z1 hacia una celda de z2 la mueve sin duplicar
  const expandida = agregarCeldaAZona([z1, z2], 'z1', { gx: 2, gy: 1 });
  assert.ok(expandida);
  assert.equal(expandida[0].celdas.length, 2);
  assert.equal(expandida[1].celdas.length, 1);

  // Agregar celda ya existente retorna null (no-op)
  assert.equal(agregarCeldaAZona(expandida, 'z1', { gx: 1, gy: 1 }), null);

  // Quitar celda de z1 la reduce; quitar su ultima celda elimina la zona
  const reducida = quitarCeldaDeZona(expandida, 'z1', { gx: 1, gy: 1 });
  assert.ok(reducida);
  assert.equal(reducida[0].celdas.length, 1);

  const sinZ1 = quitarCeldaDeZona(reducida, 'z1', { gx: 2, gy: 1 });
  assert.ok(sinZ1);
  assert.equal(sinZ1.length, 1);
  assert.equal(sinZ1[0].id, 'z2');
});

test('catalogo de objetos cubre las 4 categorias y base cuenta con 18x18 + 6 espacios arriba a la derecha', () => {
  assert.equal(GRID_BASE_COLS, 18);
  assert.equal(GRID_BASE_ROWS, 18);
  assert.equal(GRID_EXPANSION_ROWS, 6);
  assert.equal(GRID_COLS_DEFAULT, 18);
  assert.equal(GRID_ROWS_DEFAULT, 24);
  assert.equal(PICKUP_OBSTACLE.gx, 11);
  assert.equal(GRID_COLS_DEFAULT - (PICKUP_OBSTACLE.gx + PICKUP_OBSTACLE.ancho), 2);
  assert.ok(PICKUP_OBSTACLE.gy >= GRID_EXPANSION_ROWS);
  assert.ok(PICKUP_OBSTACLE.gy + PICKUP_OBSTACLE.alto <= GRID_ROWS_DEFAULT);

  const categoriasEsperadas: CategoriaObjeto[] = ['especial', 'adornos', 'muebles', 'bancos_trabajo'];
  const presentes = new Set(catObjetos.map((o) => o.categoria));
  for (const cat of categoriasEsperadas) {
    assert.ok(presentes.has(cat), `Falta categoria ${cat}`);
  }
  for (const o of catObjetos) {
    assert.ok(categoriasEsperadas.includes(o.categoria), `Categoria invalida en ${o.id}: ${o.categoria}`);
  }
});

test('no permite bajar de nivel suelo ni pared requerida por elementos encima o adyacentes', () => {
  const sueloNv2: PiezaColocada = { id: 's1', tipo: 'suelo', gx: 4, gy: 4, nivel: 2 };
  const cofreEncima: ObjetoColocado[] = [{ id: 'o1', objetoId: 'cofre', gx: 4, gy: 4 }];

  const minSuelo = obtenerNivelMinimoPermitidoPieza(sueloNv2, [sueloNv2], cofreEncima, catObjetos);
  assert.equal(minSuelo.nivelMinimo, 2);
  assert.ok(minSuelo.objetosBloqueantes.some((d) => d.id === 'cofre'));

  const bajarSueloFail = puedeCambiarNivelPieza(sueloNv2, 1, [sueloNv2], cofreEncima, catObjetos);
  assert.equal(bajarSueloFail.permitido, false);

  const subirSueloOk = puedeCambiarNivelPieza(sueloNv2, 3, [sueloNv2], cofreEncima, catObjetos);
  assert.equal(subirSueloOk.permitido, true);

  // Boveda blindada requiere suelo nv 3 y al menos 1 pared adyacente nv 3
  const sueloNv3: PiezaColocada = { id: 's2', tipo: 'suelo', gx: 6, gy: 6, nivel: 3 };
  const paredUnica: PiezaColocada = { id: 'w1', tipo: 'pared', gx: 6, gy: 6, orientacion: 'N', nivel: 3 };
  const boveda: ObjetoColocado[] = [{ id: 'o2', objetoId: 'boveda_blindada', gx: 6, gy: 6 }];

  const bajarParedFail = puedeCambiarNivelPieza(
    paredUnica,
    2,
    [sueloNv3, paredUnica],
    boveda,
    catObjetos
  );
  assert.equal(bajarParedFail.permitido, false);
  assert.equal(bajarParedFail.nivelMinimo, 3);

  // Si hay otra pared adyacente nivel 3, bajar la primera si esta permitido
  const segundaPared: PiezaColocada = { id: 'w2', tipo: 'pared', gx: 6, gy: 6, orientacion: 'W', nivel: 3 };
  const bajarParedConRespaldoOk = puedeCambiarNivelPieza(
    paredUnica,
    2,
    [sueloNv3, paredUnica, segundaPared],
    boveda,
    catObjetos
  );
  assert.equal(bajarParedConRespaldoOk.permitido, true);
});

test('catalogo ampliado tiene IDs unicos, materiales validos y reglas reales para nuevos objetos', () => {
  const ids = new Set<string>();
  const matIds = new Set(catMats.map((m) => m.id));

  for (const obj of catObjetos) {
    assert.equal(ids.has(obj.id), false, `ID duplicado en objetos.json: ${obj.id}`);
    ids.add(obj.id);
    for (const c of obj.costo) {
      assert.ok(matIds.has(c.materialId), `Material desconocido ${c.materialId} en ${obj.id}`);
    }
  }

  // Prensa requiere suelo nivel 4 (hierro)
  const prensa = catObjetos.find((o) => o.id === 'prensa')!;
  const suelo3: PiezaColocada[] = [{ id: 's1', tipo: 'suelo', gx: 2, gy: 2, nivel: 3 }];
  const suelo4: PiezaColocada[] = [{ id: 's1', tipo: 'suelo', gx: 2, gy: 2, nivel: 4 }];
  assert.equal(validarColocacionObjeto(prensa, 2, 2, 18, 24, suelo3, [], catObjetos).valido, false);
  assert.equal(validarColocacionObjeto(prensa, 2, 2, 18, 24, suelo4, [], catObjetos).valido, true);

  // Lancha motora 2x4 gira a 4x2 con rotacion 90 y requiere suelo nivel 3
  const lancha = catObjetos.find((o) => o.id === 'lancha_motora')!;
  assert.equal(celdasOcupadasPorObjeto(1, 1, lancha, 0).length, 8);
  const celdasRot = celdasOcupadasPorObjeto(1, 1, lancha, 90);
  assert.equal(Math.max(...celdasRot.map((c) => c.gx)), 4);
  assert.equal(Math.max(...celdasRot.map((c) => c.gy)), 2);

  // Hoguera ('cualquiera') funciona en tierra y sobre suelo nivel 1
  const hoguera = catObjetos.find((o) => o.id === 'hoguera')!;
  assert.equal(validarColocacionObjeto(hoguera, 3, 3, 18, 24, [], [], catObjetos).valido, true);
  assert.equal(
    validarColocacionObjeto(
      hoguera,
      3,
      3,
      18,
      24,
      [{ id: 's3', tipo: 'suelo', gx: 3, gy: 3, nivel: 1 }],
      [],
      catObjetos
    ).valido,
    true
  );

  // Mirada depredadora requiere pared nivel 3 adyacente
  const mirada = catObjetos.find((o) => o.id === 'mirada_depredadora')!;
  const soloSuelo1: PiezaColocada[] = [{ id: 'sm', tipo: 'suelo', gx: 5, gy: 5, nivel: 1 }];
  assert.equal(validarColocacionObjeto(mirada, 5, 5, 18, 24, soloSuelo1, [], catObjetos).motivo, 'pared_minima');
  assert.equal(
    validarColocacionObjeto(
      mirada,
      5,
      5,
      18,
      24,
      [...soloSuelo1, { id: 'wm', tipo: 'pared', gx: 5, gy: 5, orientacion: 'N', nivel: 3 }],
      [],
      catObjetos
    ).valido,
    true
  );

  // Puesto carga perrobot ocupa 2x2 sobre suelo nv 2 y parterre/bano_flores tienen limite 3
  const perrobot = catObjetos.find((o) => o.id === 'puesto_perrobot')!;
  assert.equal(celdasOcupadasPorObjeto(2, 2, perrobot).length, 4);
  const parterre = catObjetos.find((o) => o.id === 'parterre_neumatico')!;
  const banoFlores = catObjetos.find((o) => o.id === 'bano_flores')!;
  assert.equal(parterre.limitePorBase, 3);
  assert.equal(banoFlores.limitePorBase, 3);
  assert.equal(banoFlores.ubicacion, 'cualquiera');

  // Solo la boveda blindada conceptual permanece marcada como pendiente
  const pendientes = catObjetos.filter((o) => o.pendiente).map((o) => o.id);
  assert.deepEqual(pendientes, ['boveda_blindada']);
});



