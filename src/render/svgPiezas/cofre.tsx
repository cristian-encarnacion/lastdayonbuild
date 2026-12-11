import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function CofreSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.58} d={0.48} h={13} colorTecho="#A66D3B" colorIzq="#8A572C" colorDer="#6D411D" borde="#361E0A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.6} d={0.5} h={4} zOffset={13} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#1E293B" seleccionado={seleccionada} />
    </g>
  );
}
