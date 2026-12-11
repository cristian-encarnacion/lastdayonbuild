import { DoorOpen, Eye, EyeOff, RotateCcw, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { t } from '../datos/i18n';
import { GRID_COLS_DEFAULT, GRID_ROWS_DEFAULT, type CeldaCoord, type ZonaBase } from '../datos/tipos';
import {
  VELOCIDAD_JUGADOR,
  centroPuerta,
  construirCajasSolidas,
  encontrarPuertaCercana,
  encontrarSpawnSeguro,
  moverJugadorConColisiones,
  puedeCerrarPuerta,
  screenDeltaAGridDelta,
  zonaEnPosicion,
  type PosJugador,
} from '../dominio/fisicaJuego';
import {
  detectarAristaCercana,
  gridToScreen,
  screenToCelda,
  screenToGridFloat,
  type CamaraIso,
} from '../dominio/isometria';
import { useBaseStore } from '../estado/useBaseStore';
import { CapaGrid } from '../render/CapaGrid';
import { CapaPiezas } from '../render/CapaPiezas';
import { CapaEtiquetasZonas, CapaZonas } from '../render/CapaZonas';
import { encontrarObjetoEnCelda } from '../render/hoverEditor';
import type { EstadoJugadorRender } from '../render/svgPiezas/JugadorCapsulaSvg';
import { usarAtajosEditor } from '../render/usarAtajosEditor';

const ZOOM_JUEGO_INICIAL = 1.35;
const CELDAS_VACIAS: CeldaCoord[] = [];
const ZONAS_VACIAS: ZonaBase[] = [];

interface HoverObjetoInfo {
  id: string;
  nombre: string;
  capacidad?: string;
}

export function PantallaJuego() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 960, h: 640 });
  const [zoom, setZoom] = useState(ZOOM_JUEGO_INICIAL);
  const [hoverObjeto, setHoverObjeto] = useState<HoverObjetoInfo | null>(null);
  const hoverCursorRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const base = useBaseStore((s) => s.baseActiva);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const anguloCamara = useBaseStore((s) => s.anguloCamara);
  const mostrarZonas = useBaseStore((s) => s.mostrarZonas);
  const rotarCamaraDelta = useBaseStore((s) => s.rotarCamaraDelta);
  const setAnguloCamara = useBaseStore((s) => s.setAnguloCamara);
  const toggleMostrarZonas = useBaseStore((s) => s.toggleMostrarZonas);
  const setPantalla = useBaseStore((s) => s.setPantalla);

  const cols = base.gridCols ?? GRID_COLS_DEFAULT;
  const rows = base.gridRows ?? GRID_ROWS_DEFAULT;

  const spawnInicial = useMemo(
    () => encontrarSpawnSeguro(base.piezas, base.objetos, objetosCatalogo, cols, rows),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [base.id]
  );

  const [jugador, setJugador] = useState<EstadoJugadorRender>(() => ({
    x: spawnInicial.x,
    y: spawnInicial.y,
    angulo: Math.PI / 4,
    moviendo: false,
    fase: 0,
  }));
  const jugadorRef = useRef(jugador);
  jugadorRef.current = jugador;

  const [puertasAbiertas, setPuertasAbiertas] = useState<Set<string>>(() => new Set());
  const puertasAbiertasRef = useRef(puertasAbiertas);
  puertasAbiertasRef.current = puertasAbiertas;

  const cajasSolidas = useMemo(
    () => construirCajasSolidas(base.piezas, base.objetos, objetosCatalogo, puertasAbiertas),
    [base.piezas, base.objetos, objetosCatalogo, puertasAbiertas]
  );
  const cajasSolidasRef = useRef(cajasSolidas);
  cajasSolidasRef.current = cajasSolidas;

  const [avisoPuerta, setAvisoPuerta] = useState<string | null>(null);
  const destinoClickRef = useRef<PosJugador | null>(null);
  const teclasRef = useRef<Set<string>>(new Set());

  const [anguloVisual, setAnguloVisual] = useState(anguloCamara);
  const anguloVisualRef = useRef(anguloCamara);
  const anguloObjetivoRef = useRef(anguloCamara);
  const animCamaraRef = useRef<number | null>(null);

  useEffect(() => {
    anguloObjetivoRef.current = anguloCamara;
    const diffInicial = ((anguloCamara - anguloVisualRef.current) % 360 + 540) % 360 - 180;
    if (Math.abs(diffInicial) < 0.04) {
      anguloVisualRef.current = anguloCamara;
      setAnguloVisual(anguloCamara);
      return;
    }
    if (animCamaraRef.current !== null) return;

    let ultimoTiempo = performance.now();
    const animar = (ahora: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ahora - ultimoTiempo) / 1000));
      ultimoTiempo = ahora;
      const objetivo = anguloObjetivoRef.current;
      const diff = ((objetivo - anguloVisualRef.current) % 360 + 540) % 360 - 180;

      if (Math.abs(diff) < 0.04) {
        anguloVisualRef.current = objetivo;
        setAnguloVisual(objetivo);
        animCamaraRef.current = null;
        return;
      }

      const factor = 1 - Math.exp(-20 * dt);
      const siguiente = (((anguloVisualRef.current + diff * factor) % 360) + 360) % 360;
      anguloVisualRef.current = siguiente;
      setAnguloVisual(siguiente);
      animCamaraRef.current = requestAnimationFrame(animar);
    };

    animCamaraRef.current = requestAnimationFrame(animar);
  }, [anguloCamara]);

  useEffect(() => {
    return () => {
      if (animCamaraRef.current !== null) {
        cancelAnimationFrame(animCamaraRef.current);
        animCamaraRef.current = null;
      }
    };
  }, []);

  const camara: CamaraIso = useMemo(
    () => ({
      angulo: anguloVisual,
      cols,
      rows,
    }),
    [anguloVisual, cols, rows]
  );
  const camaraRef = useRef(camara);
  camaraRef.current = camara;

  const svgRectRef = useRef<{ left: number; top: number } | null>(null);
  const ultimaCeldaHoverRef = useRef<CeldaCoord | null>(null);
  const catalogoMap = useMemo(() => {
    const m = new Map<string, (typeof objetosCatalogo)[number]>();
    for (const d of objetosCatalogo) m.set(d.id, d);
    return m;
  }, [objetosCatalogo]);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      svgRectRef.current = { left: rect.left, top: rect.top };
      setSize({ w: el.clientWidth || 960, h: el.clientHeight || 640 });
    };
    update();
    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const { rotandoConZ, actualizarPosMouse } = usarAtajosEditor(svgRef, setZoom);

  const togglePuerta = useCallback(
    (puertaId?: string) => {
      const target = puertaId
        ? base.piezas.find((p) => p.id === puertaId && p.tipo === 'puerta') ?? null
        : encontrarPuertaCercana(jugadorRef.current, base.piezas);
      if (!target) return;

      const estaAbierta = puertasAbiertasRef.current.has(target.id);
      if (estaAbierta && !puedeCerrarPuerta(jugadorRef.current, target)) {
        setAvisoPuerta(tr.puertaBloqueada);
        setTimeout(() => setAvisoPuerta(null), 1600);
        return;
      }

      setPuertasAbiertas((prev) => {
        const next = new Set(prev);
        if (next.has(target.id)) next.delete(target.id);
        else next.add(target.id);
        return next;
      });
    },
    [base.piezas, tr.puertaBloqueada]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
        teclasRef.current.add(k);
        destinoClickRef.current = null;
      } else if ((k === 'e' || e.key === ' ') && !e.repeat) {
        e.preventDefault();
        togglePuerta();
      } else if (e.key === 'Escape') {
        setPantalla('constructor');
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      teclasRef.current.delete(e.key.toLowerCase());
    };

    const onBlur = () => {
      teclasRef.current.clear();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [setPantalla, togglePuerta]);

  useEffect(() => {
    let ultimo = performance.now();
    let rafId = 0;

    const tick = (ahora: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ahora - ultimo) / 1000));
      ultimo = ahora;

      const teclas = teclasRef.current;
      let svx = 0;
      let svy = 0;
      if (teclas.has('w') || teclas.has('arrowup')) svy -= 1;
      if (teclas.has('s') || teclas.has('arrowdown')) svy += 1;
      if (teclas.has('a') || teclas.has('arrowleft')) svx -= 1;
      if (teclas.has('d') || teclas.has('arrowright')) svx += 1;

      const j = jugadorRef.current;
      let gxDir = 0;
      let gyDir = 0;
      let pasoDist = VELOCIDAD_JUGADOR * dt;

      if (svx !== 0 || svy !== 0) {
        const vec = screenDeltaAGridDelta(svx, svy, camaraRef.current);
        gxDir = vec.gx;
        gyDir = vec.gy;
      } else if (destinoClickRef.current) {
        const ddx = destinoClickRef.current.x - j.x;
        const ddy = destinoClickRef.current.y - j.y;
        const dist = Math.hypot(ddx, ddy);
        if (dist < 0.08) {
          destinoClickRef.current = null;
        } else {
          gxDir = ddx / dist;
          gyDir = ddy / dist;
          pasoDist = Math.min(pasoDist, dist);
        }
      }

      if (gxDir !== 0 || gyDir !== 0) {
        const siguientePos = moverJugadorConColisiones(
          j,
          gxDir * pasoDist,
          gyDir * pasoDist,
          base.piezas,
          base.objetos,
          objetosCatalogo,
          puertasAbiertasRef.current,
          cols,
          rows,
          cajasSolidasRef.current
        );
        const movReal = Math.hypot(siguientePos.x - j.x, siguientePos.y - j.y);
        if (destinoClickRef.current && movReal < 0.002) {
          destinoClickRef.current = null;
        }
        const nuevoAngulo = Math.atan2(gyDir, gxDir);
        const nuevoEstado: EstadoJugadorRender = {
          x: siguientePos.x,
          y: siguientePos.y,
          angulo: nuevoAngulo,
          moviendo: movReal > 0.001,
          fase: j.fase + dt * 11,
        };
        jugadorRef.current = nuevoEstado;
        setJugador(nuevoEstado);
      } else if (j.moviendo) {
        const quieto: EstadoJugadorRender = { ...j, moviendo: false };
        jugadorRef.current = quieto;
        setJugador(quieto);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [base.piezas, base.objetos, objetosCatalogo, cols, rows]);

  const centroJugadorScreen = gridToScreen(jugador.x, jugador.y, camara);
  const pan = {
    x: -centroJugadorScreen.x * zoom,
    y: -centroJugadorScreen.y * zoom + 16,
  };
  const panRef = useRef(pan);
  panRef.current = pan;

  const puertaCercana = encontrarPuertaCercana(jugador, base.piezas);
  const puertaCercanaAbierta = puertaCercana ? puertasAbiertas.has(puertaCercana.id) : false;
  const puertaCentroScreen = puertaCercana
    ? gridToScreen(centroPuerta(puertaCercana).x, centroPuerta(puertaCercana).y, camara)
    : null;

  const zonaActual = zonaEnPosicion(jugador, base.zonas);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      actualizarPosMouse(e.clientX, e.clientY);
      let rect = svgRectRef.current;
      if (!rect) {
        const svg = svgRef.current;
        if (!svg) return;
        const r = svg.getBoundingClientRect();
        rect = { left: r.left, top: r.top };
        svgRectRef.current = rect;
      }
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      hoverCursorRef.current = { x: relX, y: relY };

      if (tooltipRef.current) {
        tooltipRef.current.style.transform = `translate3d(${Math.round(relX)}px, ${Math.round(relY - 14)}px, 0) translate(-50%, -100%)`;
      }

      const pt = {
        x: (relX - size.w / 2 - panRef.current.x) / zoom,
        y: (relY - size.h / 2 - panRef.current.y) / zoom,
      };
      const celda = screenToCelda(pt.x, pt.y, camaraRef.current);
      const prevCelda = ultimaCeldaHoverRef.current;
      if (prevCelda?.gx === celda?.gx && prevCelda?.gy === celda?.gy) {
        return;
      }
      ultimaCeldaHoverRef.current = celda;

      const obj = celda
        ? encontrarObjetoEnCelda(celda.gx, celda.gy, base.objetos, objetosCatalogo, catalogoMap)
        : undefined;

      if (!obj) {
        setHoverObjeto((prev) => (prev === null ? prev : null));
        return;
      }
      const def = catalogoMap.get(obj.objetoId);
      const nombre = def ? (idioma === 'es' ? def.nombre : def.nombreEn) : obj.objetoId;
      const capacidad = def?.capacidad
        ? idioma === 'es'
          ? def.capacidad
          : def.capacidadEn ?? def.capacidad
        : undefined;

      setHoverObjeto((prev) =>
        prev?.id === obj.id && prev.nombre === nombre ? prev : { id: obj.id, nombre, capacidad }
      );
    },
    [actualizarPosMouse, base.objetos, catalogoMap, idioma, objetosCatalogo, size.h, size.w, zoom]
  );

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (rotandoConZ || e.button !== 0) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const pt = {
      x: (e.clientX - rect.left - size.w / 2 - pan.x) / zoom,
      y: (e.clientY - rect.top - size.h / 2 - pan.y) / zoom,
    };

    const arista = detectarAristaCercana(pt.x, pt.y, camara);
    if (arista) {
      const puertaClick = base.piezas.find(
        (p) =>
          p.tipo === 'puerta' &&
          p.gx === arista.gx &&
          p.gy === arista.gy &&
          p.orientacion === arista.orientacion
      );
      if (puertaClick) {
        const c = centroPuerta(puertaClick);
        if (Math.hypot(jugador.x - c.x, jugador.y - c.y) <= 1.8) {
          togglePuerta(puertaClick.id);
          return;
        }
      }
    }

    const destino = screenToGridFloat(pt.x, pt.y, camara);
    if (destino.gx >= 0 && destino.gy >= 0 && destino.gx <= cols && destino.gy <= rows) {
      destinoClickRef.current = { x: destino.gx, y: destino.gy };
    }
  };

  return (
    <div className="relative flex-1 overflow-hidden bg-[#141619] select-none">
      <svg
        ref={svgRef}
        className={`h-full w-full ${rotandoConZ ? 'cursor-grabbing' : 'cursor-pointer'}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoverObjeto(null)}
        onPointerDown={handlePointerDown}
        onContextMenu={(e) => e.preventDefault()}
        onWheel={(e) =>
          setZoom((z) =>
            Math.max(0.65, Math.min(2.4, Number((z + (e.deltaY < 0 ? 0.1 : -0.1)).toFixed(2))))
          )
        }
      >
        <g transform={`translate(${size.w / 2 + pan.x}, ${size.h / 2 + pan.y}) scale(${zoom})`}>
          <CapaGrid camara={camara} />
          <CapaPiezas
            camara={camara}
            piezas={base.piezas}
            objetos={base.objetos}
            seleccion={null}
            puertasAbiertas={puertasAbiertas}
            jugador={jugador}
            hoveredObjetoId={hoverObjeto?.id ?? null}
          />
          <CapaZonas
            camara={camara}
            zonas={mostrarZonas ? base.zonas : ZONAS_VACIAS}
            borradorCeldas={CELDAS_VACIAS}
            borradorColor="#D97706"
            zonaSeleccionadaId={null}
            mostrarExpansion={mostrarZonas}
          />
          {puertaCentroScreen && (
            <circle
              cx={puertaCentroScreen.x}
              cy={puertaCentroScreen.y - 12}
              r={14}
              fill="none"
              stroke={puertaCercanaAbierta ? '#10B981' : '#F59E0B'}
              strokeWidth={1.6}
              strokeDasharray="3 3"
              opacity={0.9}
            />
          )}
          <CapaEtiquetasZonas
            camara={camara}
            zonas={base.zonas}
            visible={mostrarZonas && Math.round(zoom * 100) <= 100}
            etiquetaExpansion={tr.espacioDesbloqueableEtiqueta}
          />
        </g>
      </svg>

      {hoverObjeto && (
        <div
          ref={tooltipRef}
          style={{
            transform: `translate3d(${Math.round(hoverCursorRef.current.x)}px, ${Math.round(
              hoverCursorRef.current.y - 14
            )}px, 0) translate(-50%, -100%)`,
          }}
          className="pointer-events-none absolute top-0 left-0 z-20 rounded border border-amber-500/60 bg-[#1C1F24]/95 px-2.5 py-1 shadow-lg whitespace-nowrap"
        >
          <span className="text-xs font-semibold text-[#F1EFEA]">{hoverObjeto.nombre}</span>
          {hoverObjeto.capacidad && (
            <span className="ml-1.5 text-[11px] text-amber-300">· {hoverObjeto.capacidad}</span>
          )}
        </div>
      )}

      <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap items-center gap-2">
        <div className="rounded border border-emerald-600/50 bg-[#1C1F24]/95 px-3 py-1.5 text-xs font-semibold text-emerald-300">
          {tr.modoJuegoTitulo} · {base.nombre}
        </div>
        {zonaActual && (
          <div
            className="inline-flex items-center gap-1.5 rounded border bg-[#1C1F24]/95 px-3 py-1.5 text-xs font-semibold text-[#F1EFEA]"
            style={{ borderColor: zonaActual.color }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: zonaActual.color }}
            />
            <span>{zonaActual.etiqueta}</span>
          </div>
        )}
      </div>

      {avisoPuerta && (
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 rounded border border-red-800/70 bg-[#1C1F24]/95 px-3 py-1.5 text-xs font-medium text-red-300">
          {avisoPuerta}
        </div>
      )}

      {puertaCercana && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
          <button
            type="button"
            onClick={() => togglePuerta(puertaCercana.id)}
            className="inline-flex items-center gap-2 rounded-md border border-amber-500/70 bg-[#1C1F24]/95 px-4 py-2 text-xs font-semibold text-amber-300 shadow-lg hover:bg-[#252A31] transition-colors"
          >
            <DoorOpen className="h-4 w-4" />
            <kbd className="rounded border border-[#2E343D] bg-[#141619] px-1.5 py-0.5 font-mono text-[10px] text-[#F1EFEA]">
              E
            </kbd>
            <span>{puertaCercanaAbierta ? tr.cerrarPuertaBtn : tr.abrirPuertaBtn}</span>
          </button>
        </div>
      )}

      <div className="pointer-events-none absolute bottom-4 left-4 rounded border border-[#2E343D] bg-[#1C1F24]/90 px-3 py-1.5 text-[11px] text-[#9AA0A6]">
        {tr.controlesJuego}
      </div>

      <div className="absolute right-4 bottom-4 flex items-center gap-1 rounded-md border border-[#2E343D] bg-[#1C1F24]/95 p-1">
        <button
          type="button"
          onClick={() => rotarCamaraDelta(45)}
          className="inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-mono text-[#D4D1CA] hover:bg-[#252A31] hover:text-amber-400 transition-colors"
          title={tr.rotarCamara}
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span className="tabular-nums">{Math.round(anguloVisual)}°</span>
        </button>
        <div className="h-4 w-px bg-[#2E343D]" />
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
          className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
          title={tr.zoomOut}
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="px-1.5 font-mono text-xs text-[#9AA0A6] tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.15).toFixed(2))))}
          className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
          title={tr.zoomIn}
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setZoom(ZOOM_JUEGO_INICIAL);
            setAnguloCamara(0);
          }}
          className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
          title={tr.centrarVista}
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <div className="h-4 w-px bg-[#2E343D]" />
        <button
          type="button"
          onClick={toggleMostrarZonas}
          className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium transition-colors ${
            mostrarZonas
              ? 'bg-amber-600/20 text-amber-300 hover:bg-amber-600/30'
              : 'text-[#6E7580] hover:bg-[#252A31] hover:text-[#F1EFEA]'
          }`}
          title={mostrarZonas ? tr.ocultarZonas : tr.mostrarZonas}
        >
          {mostrarZonas ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>{tr.zonasBtn}</span>
        </button>
      </div>
    </div>
  );
}
