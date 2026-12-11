import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function CajaPequenaSvg({ objeto, seleccionada, camara }: { objeto: ObjetoColocado; seleccionada: boolean; camara?: CamaraIso }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.46} d={0.46} h={12} colorTecho="#B88754" colorIzq="#94683B" colorDer="#7A522B" borde="#422B14" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.48} d={0.48} h={3} zOffset={12} colorTecho="#CCA06E" colorIzq="#A57747" colorDer="#875D34" borde="#422B14" seleccionado={seleccionada} />
    </g>
  );
}
