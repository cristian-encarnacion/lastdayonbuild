import { useCallback, useEffect, useRef, useState } from 'react';
import { useBaseStore } from '../estado/useBaseStore';

const VELOCIDAD_ROTACION = 0.85;
const RADIO_MINIMO_PX = 18;
const MAX_PASO_GRADOS = 35;

export function usarAtajosEditor(
  svgRef: React.RefObject<SVGSVGElement | null>,
  setZoom: React.Dispatch<React.SetStateAction<number>>
) {
  const [rotandoConZ, setRotandoConZ] = useState(false);
  const ultimoAnguloRef = useRef<number | null>(null);
  const ultimaPosRef = useRef<{ x: number; y: number } | null>(null);

  const seleccion = useBaseStore((s) => s.seleccion);
  const deshacer = useBaseStore((s) => s.deshacer);
  const rotarCamaraDelta = useBaseStore((s) => s.rotarCamaraDelta);
  const rotarObjeto = useBaseStore((s) => s.rotarObjeto);
  const eliminarPorId = useBaseStore((s) => s.eliminarPorId);
  const setSeleccion = useBaseStore((s) => s.setSeleccion);
  const setHerramienta = useBaseStore((s) => s.setHerramienta);
  const setNivelColocacion = useBaseStore((s) => s.setNivelColocacion);

  const anguloDesdeCentro = useCallback(
    (clientX: number, clientY: number): number | null => {
      const el = svgRef.current;
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const dx = clientX - (rect.left + rect.width / 2);
      const dy = clientY - (rect.top + rect.height / 2);
      if (Math.hypot(dx, dy) < RADIO_MINIMO_PX) return null;
      return Math.atan2(dy, dx);
    },
    [svgRef]
  );

  const actualizarPosMouse = useCallback((clientX: number, clientY: number) => {
    ultimaPosRef.current = { x: clientX, y: clientY };
  }, []);

  useEffect(() => {
    if (!rotandoConZ) {
      ultimoAnguloRef.current = null;
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      ultimaPosRef.current = { x: e.clientX, y: e.clientY };
      const ang = anguloDesdeCentro(e.clientX, e.clientY);
      if (ang === null) return;

      if (ultimoAnguloRef.current !== null) {
        let delta = ang - ultimoAnguloRef.current;
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;
        const deltaDeg = ((delta * 180) / Math.PI) * VELOCIDAD_ROTACION;
        const clamped = Math.max(-MAX_PASO_GRADOS, Math.min(MAX_PASO_GRADOS, deltaDeg));
        if (Math.abs(clamped) > 0.01) {
          rotarCamaraDelta(clamped);
        }
      }
      ultimoAnguloRef.current = ang;
    };

    window.addEventListener('pointermove', onPointerMove);
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [rotandoConZ, anguloDesdeCentro, rotarCamaraDelta]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') {
        e.preventDefault();
        deshacer();
      } else if (k === 'z' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (!e.repeat) {
          if (ultimaPosRef.current) {
            ultimoAnguloRef.current = anguloDesdeCentro(
              ultimaPosRef.current.x,
              ultimaPosRef.current.y
            );
          }
          setRotandoConZ(true);
        }
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && seleccion) {
        e.preventDefault();
        eliminarPorId(seleccion.tipo, seleccion.id);
      } else if (e.key === 'Escape') {
        setSeleccion(null);
      } else if (k === 'v' || k === 'q') {
        setHerramienta('seleccionar');
      } else if (k === 'b') {
        setHerramienta('colocar_pieza');
      } else if (k === 'u') {
        setHerramienta('mejorar');
      } else if (k === 'g') {
        setHerramienta('zona');
      } else if (k === 'e' || k === 'x') {
        setHerramienta('borrar');
      } else if (k === 'r' && seleccion?.tipo === 'objeto') {
        rotarObjeto(seleccion.id);
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        setNivelColocacion(Number(e.key));
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(0.45, Number((z - 0.15).toFixed(2))));
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'z') {
        setRotandoConZ(false);
        ultimoAnguloRef.current = null;
      }
    };

    const onBlur = () => {
      setRotandoConZ(false);
      ultimoAnguloRef.current = null;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [
    anguloDesdeCentro,
    deshacer,
    eliminarPorId,
    rotarObjeto,
    seleccion,
    setHerramienta,
    setNivelColocacion,
    setSeleccion,
    setZoom,
  ]);

  return { rotandoConZ, actualizarPosMouse };
}
