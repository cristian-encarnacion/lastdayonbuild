import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function BovedaBlindadaSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.68} d={0.68} h={22} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.34} d={0.34} h={3} zOffset={22} colorTecho="#D97706" colorIzq="#B45309" colorDer="#92400E" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}
