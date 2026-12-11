import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function GarajeSvg({
  objeto,
  seleccionada,
  camara,
}: {
  objeto: ObjetoColocado;
  seleccionada: boolean;
  camara?: CamaraIso;
}) {
  return (
    <g>
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        spanX={4}
        spanY={3}
        rotacion={objeto.rotacion}
        camara={camara}
        w={3.72}
        d={2.72}
        h={24}
        colorTecho="#64748B"
        colorIzq="#475569"
        colorDer="#334155"
        borde="#0F172A"
        seleccionado={seleccionada}
      />
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        spanX={4}
        spanY={3}
        rotacion={objeto.rotacion}
        camara={camara}
        w={3.82}
        d={2.82}
        h={4}
        zOffset={24}
        colorTecho="#7C3A2D"
        colorIzq="#5A2920"
        colorDer="#451D16"
        borde="#1F2937"
        seleccionado={seleccionada}
      />
    </g>
  );
}
