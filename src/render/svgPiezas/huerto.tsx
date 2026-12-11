import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

export function HuertoSvg({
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
        spanX={2}
        spanY={2}
        rotacion={objeto.rotacion}
        camara={camara}
        w={1.76}
        d={1.76}
        h={5}
        colorTecho="#5C4028"
        colorIzq="#7D848C"
        colorDer="#5D636B"
        borde="#2F343A"
        seleccionado={seleccionada}
      />
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        spanX={2}
        spanY={2}
        rotacion={objeto.rotacion}
        camara={camara}
        w={1.32}
        d={1.32}
        h={4}
        zOffset={5}
        colorTecho="#65A30D"
        colorIzq="#4D7C0F"
        colorDer="#3F6212"
        borde="#1A2E05"
        seleccionado={seleccionada}
      />
    </g>
  );
}
