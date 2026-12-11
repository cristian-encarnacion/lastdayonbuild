import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function EstanteriaSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.44} h={4} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.4} h={8} zOffset={4} colorTecho="#9A6F42" colorIzq="#7A542D" colorDer="#5E3E1F" borde="#1E293B" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.44} h={4} zOffset={13} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.4} h={7} zOffset={17} colorTecho="#7D848C" colorIzq="#5D636B" colorDer="#454A52" borde="#1E293B" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.44} h={3} zOffset={24} colorTecho="#94A3B8" colorIzq="#64748B" colorDer="#475569" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}
