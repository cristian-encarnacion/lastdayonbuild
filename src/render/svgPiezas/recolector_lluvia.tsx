import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function RecolectorLluviaSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.64} d={0.64} h={6} colorTecho="#9A6F42" colorIzq="#7A542D" colorDer="#5E3E1F" borde="#3B240E" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.54} d={0.54} h={12} zOffset={6} colorTecho="#38BDF8" colorIzq="#0284C7" colorDer="#0369A1" borde="#0C4A6E" seleccionado={seleccionada} />
    </g>
  );
}
