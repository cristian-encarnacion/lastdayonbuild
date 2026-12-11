import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function MesaCanteroSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.56} h={12} colorTecho="#9BA2AB" colorIzq="#7D848C" colorDer="#5D636B" borde="#2F343A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.34} d={0.34} h={6} zOffset={12} colorTecho="#B4BCC4" colorIzq="#8E959D" colorDer="#6B727A" borde="#2F343A" seleccionado={seleccionada} />
    </g>
  );
}
