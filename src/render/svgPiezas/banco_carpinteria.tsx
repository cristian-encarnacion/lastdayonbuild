import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function BancoCarpinteriaSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.52} h={13} colorTecho="#B88450" colorIzq="#8C5832" colorDer="#6E4222" borde="#361E0A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.28} d={0.44} h={6} zOffset={13} colorTecho="#94A3B8" colorIzq="#64748B" colorDer="#475569" borde="#1E293B" seleccionado={seleccionada} />
    </g>
  );
}
