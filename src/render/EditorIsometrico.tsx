import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { t } from '../datos/i18n';
import {
  GRID_COLS_DEFAULT,
  GRID_ROWS_DEFAULT,
  type CeldaCoord,
  type ZonaBase,
} from '../datos/tipos';
import {
  clavePieza,
  detectarAristaCercana,
  screenToCelda,
  type AristaCoord,
  type CamaraIso,
} from '../dominio/isometria';
import { celdasOcupadasPorObjeto } from '../dominio/validaciones';
import { useBaseStore } from '../estado/useBaseStore';
import { CapaGrid } from './CapaGrid';
import { CapaPiezas } from './CapaPiezas';
import { CapaPreview } from './CapaPreview';
import { CapaEtiquetasZonas, CapaZonas } from './CapaZonas';
import { ControlesCanvas } from './ControlesCanvas';
import { encontrarObjetoEnCelda, evaluarHoverEditor } from './hoverEditor';
import { usarAtajosEditor } from './usarAtajosEditor';

const ZOOM_INICIAL = 0.62;
const PAN_INICIAL = { x: 56, y: -221 };
const ZONAS_VACIAS: ZonaBase[] = [];
const FOOTPRINT_VACIO: CeldaCoord[] = [];

export function EditorIsometrico() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const worldGroupRef = useRef<SVGGElement | null>(null);
  const svgRectRef = useRef<{ left: number; top: number } | null>(null);

  const [size, setSize] = useState({ w: 800, h: 600 });
  const sizeRef = useRef(size);
  sizeRef.current = size;

  const [zoom, setZoom] = useState(ZOOM_INICIAL);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;

  const [pan, setPan] = useState(PAN_INICIAL);
  const panRef = useRef(pan);
  const panRafRef = useRef<number | null>(null);

  const [arrastrandoPan, setArrastrandoPan] = useState(false);
  const arrastrandoPanRef = useRef(false);
  const arrastrandoAccionRef = useRef(false);
  const ultimoPanPosRef = useRef({ x: 0, y: 0 });
  const ultimoDragKeyRef = useRef<string | null>(null);

  const [hoverCelda, setHoverCelda] = useState<CeldaCoord | null>(null);
  const hoverCeldaRef = useRef<CeldaCoord | null>(null);
  const [hoverArista, setHoverArista] = useState<AristaCoord | null>(null);
  const hoverAristaRef = useRef<AristaCoord | null>(null);

  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const base = useBaseStore((s) => s.baseActiva);
  const herramienta = useBaseStore((s) => s.herramienta);
  const piezaActiva = useBaseStore((s) => s.piezaActiva);
  const nivelColocacion = useBaseStore((s) => s.nivelColocacion);
  const objetoActivoId = useBaseStore((s) => s.objetoActivoId);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const seleccion = useBaseStore((s) => s.seleccion);
  const modoEdicionZona = useBaseStore((s) => s.modoEdicionZona);
  const anguloCamara = useBaseStore((s) => s.anguloCamara);
  const zonaBorradorCeldas = useBaseStore((s) => s.zonaBorradorCeldas);
  const zonaColorActivo = useBaseStore((s) => s.zonaColorActivo);
  const mostrarZonas = useBaseStore((s) => s.mostrarZonas);

  const colocarPieza = useBaseStore((s) => s.colocarPieza);
  const colocarObjeto = useBaseStore((s) => s.colocarObjeto);
  const mejorarObjeto = useBaseStore((s) => s.mejorarObjeto);
  const eliminarEnCeldaOArista = useBaseStore((s) => s.eliminarEnCeldaOArista);
  const cambiarNivelPieza = useBaseStore((s) => s.cambiarNivelPieza);
  const setSeleccion = useBaseStore((s) => s.setSeleccion);
  const rotarCamaraDelta = useBaseStore((s) => s.rotarCamaraDelta);
  const setAnguloCamara = useBaseStore((s) => s.setAnguloCamara);
  const agregarCeldaZonaBorrador = useBaseStore((s) => s.agregarCeldaZonaBorrador);
  const agregarCeldaAZona = useBaseStore((s) => s.agregarCeldaAZona);
  const quitarCeldaDeZona = useBaseStore((s) => s.quitarCeldaDeZona);
  const toggleMostrarZonas = useBaseStore((s) => s.toggleMostrarZonas);

  const [anguloVisual, setAnguloVisual] = useState(anguloCamara);
  const anguloVisualRef = useRef(anguloCamara);
  const anguloObjetivoRef = useRef(anguloCamara);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    anguloObjetivoRef.current = anguloCamara;
    const diffInicial = ((anguloCamara - anguloVisualRef.current) % 360 + 540) % 360 - 180;
    if (Math.abs(diffInicial) < 0.04) {
      anguloVisualRef.current = anguloCamara;
      setAnguloVisual(anguloCamara);
      return;
    }

    if (animFrameRef.current !== null) return;

    let ultimoTiempo = performance.now();
    const animar = (ahora: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ahora - ultimoTiempo) / 1000));
      ultimoTiempo = ahora;

      const objetivo = anguloObjetivoRef.current;
      const diff = ((objetivo - anguloVisualRef.current) % 360 + 540) % 360 - 180;

      if (Math.abs(diff) < 0.04) {
        anguloVisualRef.current = objetivo;
        setAnguloVisual(objetivo);
        animFrameRef.current = null;
        return;
      }

      const factor = 1 - Math.exp(-20 * dt);
      const siguiente = (((anguloVisualRef.current + diff * factor) % 360) + 360) % 360;
      anguloVisualRef.current = siguiente;
      setAnguloVisual(siguiente);
      animFrameRef.current = requestAnimationFrame(animar);
    };

    animFrameRef.current = requestAnimationFrame(animar);
  }, [anguloCamara]);

  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      if (panRafRef.current !== null) {
        cancelAnimationFrame(panRafRef.current);
        panRafRef.current = null;
      }
    };
  }, []);

  const camara: CamaraIso = useMemo(
    () => ({
      angulo: anguloVisual,
      cols: base.gridCols ?? GRID_COLS_DEFAULT,
      rows: base.gridRows ?? GRID_ROWS_DEFAULT,
    }),
    [anguloVisual, base.gridCols, base.gridRows]
  );

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      svgRectRef.current = { left: rect.left, top: rect.top };
      setSize({ w: el.clientWidth || 800, h: el.clientHeight || 600 });
    };
    update();
    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const { rotandoConZ, actualizarPosMouse } = usarAtajosEditor(svgRef, setZoom);

  const modoArista = herramienta === 'colocar_pieza' && piezaActiva !== 'suelo';

  const eventoAPuntoSvg = useCallback((clientX: number, clientY: number) => {
    let rect = svgRectRef.current;
    if (!rect) {
      const svg = svgRef.current;
      if (!svg) return { x: 0, y: 0 };
      const r = svg.getBoundingClientRect();
      rect = { left: r.left, top: r.top };
      svgRectRef.current = rect;
    }
    return {
      x: (clientX - rect.left - sizeRef.current.w / 2 - panRef.current.x) / zoomRef.current,
      y: (clientY - rect.top - sizeRef.current.h / 2 - panRef.current.y) / zoomRef.current,
    };
  }, []);

  const editandoCeldasZona = seleccion?.tipo === 'zona' && modoEdicionZona !== null;

  const ejecutarAccionArrastre = useCallback(
    (celda: CeldaCoord | null, arista: AristaCoord | null) => {
      const dragKey =
        herramienta === 'borrar'
          ? `${arista ? `${arista.gx}:${arista.gy}:${arista.orientacion}` : 'noa'}|${celda ? `${celda.gx}:${celda.gy}` : 'noc'}`
          : celda
          ? `${celda.gx}:${celda.gy}`
          : null;

      if (!dragKey || dragKey === ultimoDragKeyRef.current) return;
      ultimoDragKeyRef.current = dragKey;

      if (editandoCeldasZona && seleccion?.tipo === 'zona' && celda) {
        if (modoEdicionZona === 'agregar') {
          agregarCeldaAZona(seleccion.id, celda);
        } else if (modoEdicionZona === 'quitar') {
          quitarCeldaDeZona(seleccion.id, celda);
        }
      } else if (herramienta === 'zona' && celda) {
        agregarCeldaZonaBorrador(celda);
      } else if (herramienta === 'colocar_pieza' && piezaActiva === 'suelo' && celda) {
        colocarPieza('suelo', celda.gx, celda.gy);
      } else if (herramienta === 'borrar') {
        if (
          arista &&
          base.piezas.some(
            (p) =>
              p.tipo !== 'suelo' &&
              p.gx === arista.gx &&
              p.gy === arista.gy &&
              p.orientacion === arista.orientacion
          )
        ) {
          eliminarEnCeldaOArista(arista.gx, arista.gy, arista.orientacion);
        } else if (celda) {
          eliminarEnCeldaOArista(celda.gx, celda.gy);
        }
      }
    },
    [
      agregarCeldaAZona,
      agregarCeldaZonaBorrador,
      base.piezas,
      colocarPieza,
      editandoCeldasZona,
      eliminarEnCeldaOArista,
      herramienta,
      modoEdicionZona,
      piezaActiva,
      quitarCeldaDeZona,
      seleccion,
    ]
  );

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    actualizarPosMouse(e.clientX, e.clientY);
    if (rotandoConZ) return;

    if (arrastrandoPanRef.current) {
      const dx = e.clientX - ultimoPanPosRef.current.x;
      const dy = e.clientY - ultimoPanPosRef.current.y;
      ultimoPanPosRef.current = { x: e.clientX, y: e.clientY };
      panRef.current = { x: panRef.current.x + dx, y: panRef.current.y + dy };
      if (panRafRef.current === null) {
        panRafRef.current = requestAnimationFrame(() => {
          panRafRef.current = null;
          if (worldGroupRef.current) {
            worldGroupRef.current.setAttribute(
              'transform',
              `translate(${sizeRef.current.w / 2 + panRef.current.x}, ${
                sizeRef.current.h / 2 + panRef.current.y
              }) scale(${zoomRef.current})`
            );
          }
        });
      }
      return;
    }

    const pt = eventoAPuntoSvg(e.clientX, e.clientY);
    const celda = screenToCelda(pt.x, pt.y, camara);
    const arista = detectarAristaCercana(pt.x, pt.y, camara);

    const prevCelda = hoverCeldaRef.current;
    if (prevCelda?.gx !== celda?.gx || prevCelda?.gy !== celda?.gy) {
      hoverCeldaRef.current = celda;
      setHoverCelda(celda);
    }

    const prevArista = hoverAristaRef.current;
    if (
      prevArista?.gx !== arista?.gx ||
      prevArista?.gy !== arista?.gy ||
      prevArista?.orientacion !== arista?.orientacion
    ) {
      hoverAristaRef.current = arista;
      setHoverArista(arista);
    }

    if (arrastrandoAccionRef.current) {
      ejecutarAccionArrastre(celda, arista);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (rotandoConZ) return;
    if (svgRef.current) {
      const r = svgRef.current.getBoundingClientRect();
      svgRectRef.current = { left: r.left, top: r.top };
    }
    if (e.button === 1 || e.button === 2 || e.altKey || e.shiftKey) {
      e.preventDefault();
      arrastrandoPanRef.current = true;
      setArrastrandoPan(true);
      ultimoPanPosRef.current = { x: e.clientX, y: e.clientY };
      return;
    }
    const pt = eventoAPuntoSvg(e.clientX, e.clientY);
    const celda = screenToCelda(pt.x, pt.y, camara);
    const arista = detectarAristaCercana(pt.x, pt.y, camara);

    if (
      editandoCeldasZona ||
      herramienta === 'zona' ||
      (herramienta === 'colocar_pieza' && piezaActiva === 'suelo') ||
      herramienta === 'borrar'
    ) {
      arrastrandoAccionRef.current = true;
      ultimoDragKeyRef.current = null;
      ejecutarAccionArrastre(celda, arista);
      return;
    }
    if (herramienta === 'colocar_pieza' && arista) {
      colocarPieza(piezaActiva, arista.gx, arista.gy, arista.orientacion);
      return;
    }
    if (herramienta === 'colocar_objeto' && celda) {
      colocarObjeto(objetoActivoId, celda.gx, celda.gy);
      return;
    }
    if (herramienta === 'mejorar') {
      const pArista =
        arista &&
        base.piezas.find(
          (p) =>
            p.tipo !== 'suelo' &&
            p.gx === arista.gx &&
            p.gy === arista.gy &&
            p.orientacion === arista.orientacion
        );
      if (pArista) {
        cambiarNivelPieza(pArista.id, Math.min(5, pArista.nivel + 1));
      } else if (celda) {
        const obj = encontrarObjetoEnCelda(celda.gx, celda.gy, base.objetos, objetosCatalogo);
        const def = obj && objetosCatalogo.find((d) => d.id === obj.objetoId);
        if (obj && def?.mejoraSiguienteId) {
          mejorarObjeto(obj.id);
        } else {
          const suelo = base.piezas.find(
            (p) => clavePieza(p.tipo, p.gx, p.gy) === clavePieza('suelo', celda.gx, celda.gy)
          );
          if (suelo) cambiarNivelPieza(suelo.id, Math.min(5, suelo.nivel + 1));
        }
      }
      return;
    }
    if (herramienta === 'seleccionar') {
      const obj = celda && encontrarObjetoEnCelda(celda.gx, celda.gy, base.objetos, objetosCatalogo);
      if (obj) return setSeleccion({ tipo: 'objeto', id: obj.id });
      const pArista =
        arista &&
        base.piezas.find(
          (p) =>
            p.tipo !== 'suelo' &&
            p.gx === arista.gx &&
            p.gy === arista.gy &&
            p.orientacion === arista.orientacion
        );
      if (pArista) return setSeleccion({ tipo: 'pieza', id: pArista.id });
      const suelo =
        celda && base.piezas.find((p) => p.tipo === 'suelo' && p.gx === celda.gx && p.gy === celda.gy);
      if (suelo) return setSeleccion({ tipo: 'pieza', id: suelo.id });
      const zona =
        celda && base.zonas.find((z) => z.celdas.some((c) => c.gx === celda.gx && c.gy === celda.gy));
      setSeleccion(zona ? { tipo: 'zona', id: zona.id } : null);
    }
  };

  const finalizarInteraccion = useCallback(() => {
    if (arrastrandoPanRef.current) {
      arrastrandoPanRef.current = false;
      setArrastrandoPan(false);
      if (panRafRef.current !== null) {
        cancelAnimationFrame(panRafRef.current);
        panRafRef.current = null;
      }
      setPan(panRef.current);
    }
    arrastrandoAccionRef.current = false;
    ultimoDragKeyRef.current = null;
  }, []);

  const hayAristaHover = Boolean(
    hoverArista &&
      base.piezas.some(
        (p) =>
          p.tipo !== 'suelo' &&
          p.gx === hoverArista.gx &&
          p.gy === hoverArista.gy &&
          p.orientacion === hoverArista.orientacion
      )
  );
  const mostrarArista =
    modoArista ||
    ((herramienta === 'borrar' || herramienta === 'mejorar' || herramienta === 'seleccionar') &&
      hayAristaHover);

  const footprintCeldas = useMemo(() => {
    if (herramienta !== 'colocar_objeto' || !hoverCelda) return FOOTPRINT_VACIO;
    const def = objetosCatalogo.find((o) => o.id === objetoActivoId);
    if (!def) return [hoverCelda];
    return celdasOcupadasPorObjeto(hoverCelda.gx, hoverCelda.gy, def).filter(
      (c) => c.gx >= 0 && c.gy >= 0 && c.gx < camara.cols && c.gy < camara.rows
    );
  }, [herramienta, hoverCelda, objetosCatalogo, objetoActivoId, camara.cols, camara.rows]);

  const hoverEval = useMemo(
    () =>
      evaluarHoverEditor({
        herramienta,
        piezaActiva,
        nivelColocacion,
        objetoActivoId,
        celda: hoverCelda,
        arista: hoverArista,
        camara,
        base,
        objetosCatalogo,
        tr,
      }),
    [
      herramienta,
      piezaActiva,
      nivelColocacion,
      objetoActivoId,
      hoverCelda,
      hoverArista,
      camara,
      base,
      objetosCatalogo,
      tr,
    ]
  );

  const handleRotarCamara = useCallback(() => rotarCamaraDelta(45), [rotarCamaraDelta]);
  const handleReset = useCallback(() => {
    panRef.current = PAN_INICIAL;
    setZoom(ZOOM_INICIAL);
    setPan(PAN_INICIAL);
    setAnguloCamara(0);
  }, [setAnguloCamara]);
  const handleZoomIn = useCallback(
    () => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2)))),
    []
  );
  const handleZoomOut = useCallback(
    () => setZoom((z) => Math.max(0.45, Number((z - 0.15).toFixed(2)))),
    []
  );

  return (
    <div className="relative flex-1 overflow-hidden bg-[#141619] select-none">
      <svg
        ref={svgRef}
        className={`h-full w-full ${
          rotandoConZ || arrastrandoPan ? 'cursor-grabbing' : 'cursor-crosshair'
        }`}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={finalizarInteraccion}
        onPointerLeave={finalizarInteraccion}
        onContextMenu={(e) => e.preventDefault()}
        onWheel={(e) =>
          setZoom((z) => Math.max(0.45, Math.min(2.2, Number((z + (e.deltaY < 0 ? 0.1 : -0.1)).toFixed(2)))))
        }
      >
        <g
          ref={worldGroupRef}
          transform={`translate(${size.w / 2 + pan.x}, ${size.h / 2 + pan.y}) scale(${zoom})`}
        >
          <CapaGrid camara={camara} />
          <CapaPiezas camara={camara} piezas={base.piezas} objetos={base.objetos} seleccion={seleccion} />
          <CapaZonas
            camara={camara}
            zonas={mostrarZonas ? base.zonas : ZONAS_VACIAS}
            borradorCeldas={zonaBorradorCeldas}
            borradorColor={zonaColorActivo}
            zonaSeleccionadaId={seleccion?.tipo === 'zona' ? seleccion.id : null}
            mostrarExpansion={mostrarZonas}
          />
          {!rotandoConZ && (
            <CapaPreview
              camara={camara}
              herramienta={herramienta}
              piezaActiva={piezaActiva}
              hoverCelda={hoverCelda}
              hoverArista={hoverArista}
              mostrarArista={mostrarArista && !editandoCeldasZona}
              esValidoHover={hoverEval.valido}
              footprintCeldas={footprintCeldas}
              modoEdicionZona={editandoCeldasZona ? modoEdicionZona : null}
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

      <ControlesCanvas
        zoom={zoom}
        anguloCamara={anguloVisual}
        rotandoConZ={rotandoConZ}
        mostrarZonas={mostrarZonas}
        onToggleZonas={toggleMostrarZonas}
        onRotarCamara={handleRotarCamara}
        onReset={handleReset}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        hoverCelda={hoverCelda}
        hoverArista={hoverArista}
        modoArista={modoArista}
        avisoHover={hoverEval.msg}
      />
    </div>
  );
}
