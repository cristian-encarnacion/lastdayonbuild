import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function HornoFundicionSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.64} d={0.64} h={14} colorTecho="#7D848C" colorIzq="#5D636B" colorDer="#454A52" borde="#24272B" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.34} d={0.34} h={12} zOffset={14} colorTecho="#4B5563" colorIzq="#374151" colorDer="#1F2937" borde="#111827" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.22} d={0.22} h={4} zOffset={3} colorTecho="#EA580C" colorIzq="#C2410C" colorDer="#9A3412" borde="#431407" seleccionado={seleccionada} />
    </g>
  );
}
