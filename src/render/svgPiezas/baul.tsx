import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function BaulSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.52} h={15} colorTecho="#7C4D2B" colorIzq="#633A1D" colorDer="#4D2B14" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.54} h={5} zOffset={15} colorTecho="#4F5D6B" colorIzq="#3E4A56" colorDer="#2D3742" borde="#1A202C" seleccionado={seleccionada} />
    </g>
  );
}
