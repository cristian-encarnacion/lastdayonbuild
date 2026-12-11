import { memo, useMemo } from 'react';
import type { ObjetoColocado, PiezaColocada } from '../datos/tipos';
import { profundidadRotada, type CamaraIso } from '../dominio/isometria';
import type { SeleccionActiva } from '../estado/tiposStore';
import { JugadorCapsulaSvg, type EstadoJugadorRender } from './svgPiezas/JugadorCapsulaSvg';
import { renderObjetoSvg, renderPiezaSvg } from './svgPiezas/registroSvg';

interface Props {
  camara: CamaraIso;
  piezas: PiezaColocada[];
  objetos: ObjetoColocado[];
  seleccion: SeleccionActiva | null;
  puertasAbiertas?: Set<string>;
  jugador?: EstadoJugadorRender | null;
  hoveredObjetoId?: string | null;
}

type ElementoEstaticoOrdenado =
  | { kind: 'pieza'; depth: number; item: PiezaColocada }
  | { kind: 'objeto'; depth: number; item: ObjetoColocado };

const PiezaItemMemo = memo(function PiezaItemMemo({
  pieza,
  seleccionada,
  camara,
  abierta,
}: {
  pieza: PiezaColocada;
  seleccionada: boolean;
  camara: CamaraIso;
  abierta: boolean;
}) {
  return <g>{renderPiezaSvg(pieza, seleccionada, camara, abierta)}</g>;
});

const ObjetoItemMemo = memo(function ObjetoItemMemo({
  objeto,
  seleccionada,
  camara,
}: {
  objeto: ObjetoColocado;
  seleccionada: boolean;
  camara: CamaraIso;
}) {
  return <g>{renderObjetoSvg(objeto, seleccionada, camara)}</g>;
});

const CapaSuelos = memo(function CapaSuelos({
  camara,
  suelos,
  sueloSeleccionadoId,
}: {
  camara: CamaraIso;
  suelos: PiezaColocada[];
  sueloSeleccionadoId: string | null;
}) {
  return (
    <>
      {suelos.map((p) => (
        <PiezaItemMemo
          key={p.id}
          pieza={p}
          seleccionada={sueloSeleccionadoId === p.id}
          camara={camara}
          abierta={false}
        />
      ))}
    </>
  );
});

export const CapaPiezas = memo(function CapaPiezas({
  camara,
  piezas,
  objetos,
  seleccion,
  puertasAbiertas,
  jugador,
  hoveredObjetoId,
}: Props) {
  const { suelos, elevadosEstaticos } = useMemo(() => {
    const listaSuelos: PiezaColocada[] = [];
    const listaElevados: ElementoEstaticoOrdenado[] = [];

    for (const p of piezas) {
      if (p.tipo === 'suelo') {
        listaSuelos.push(p);
      } else {
        const cx = p.orientacion === 'N' ? p.gx + 0.5 : p.gx;
        const cy = p.orientacion === 'W' ? p.gy + 0.5 : p.gy;
        const depth = profundidadRotada(cx, cy, camara);
        listaElevados.push({ kind: 'pieza', depth, item: p });
      }
    }

    for (const o of objetos) {
      const depth = profundidadRotada(o.gx + 0.5, o.gy + 0.5, camara) + 0.1;
      listaElevados.push({ kind: 'objeto', depth, item: o });
    }

    listaElevados.sort((a, b) => a.depth - b.depth);
    return { suelos: listaSuelos, elevadosEstaticos: listaElevados };
  }, [piezas, objetos, camara]);

  const indiceJugador = useMemo(() => {
    if (!jugador) return -1;
    const depthJ = profundidadRotada(jugador.x, jugador.y, camara) + 0.08;
    let lo = 0;
    let hi = elevadosEstaticos.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (elevadosEstaticos[mid].depth <= depthJ) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }, [elevadosEstaticos, jugador, camara]);

  const sueloSeleccionadoId = seleccion?.tipo === 'pieza' ? seleccion.id : null;
  const piezaSeleccionadaId = seleccion?.tipo === 'pieza' ? seleccion.id : null;
  const objetoSeleccionadoId = seleccion?.tipo === 'objeto' ? seleccion.id : null;

  const renderElevado = (el: ElementoEstaticoOrdenado) => {
    if (el.kind === 'pieza') {
      const esSel = piezaSeleccionadaId === el.item.id;
      const abierta =
        el.item.tipo === 'puerta' ? Boolean(puertasAbiertas?.has(el.item.id)) : false;
      return (
        <PiezaItemMemo
          key={el.item.id}
          pieza={el.item}
          seleccionada={esSel}
          camara={camara}
          abierta={abierta}
        />
      );
    }
    const esSel = objetoSeleccionadoId === el.item.id || hoveredObjetoId === el.item.id;
    return (
      <ObjetoItemMemo
        key={el.item.id}
        objeto={el.item}
        seleccionada={esSel}
        camara={camara}
      />
    );
  };

  return (
    <g pointerEvents="none">
      <CapaSuelos
        camara={camara}
        suelos={suelos}
        sueloSeleccionadoId={sueloSeleccionadoId}
      />
      {jugador
        ? [
            ...elevadosEstaticos.slice(0, indiceJugador).map(renderElevado),
            <JugadorCapsulaSvg key="jugador-capsula" jugador={jugador} camara={camara} />,
            ...elevadosEstaticos.slice(indiceJugador).map(renderElevado),
          ]
        : elevadosEstaticos.map(renderElevado)}
    </g>
  );
});
