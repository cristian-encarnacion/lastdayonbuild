import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function RecicladoraSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.66} d={0.62} h={18} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.4} d={0.4} h={6} zOffset={18} colorTecho="#D97706" colorIzq="#B45309" colorDer="#92400E" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}
