import type { ObjetoColocado } from '../../datos/tipos';
import {
  CAMARA_DEFAULT,
  gridToScreen,
  puntosPoligono,
  type CamaraIso,
} from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

interface Props {
  objeto: ObjetoColocado;
  seleccionada: boolean;
  camara?: CamaraIso;
}

export function FelpudoSvg({ objeto, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const b = seleccionada ? '#F59E0B' : '#3E2723';
  return (
    <g>
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={0.62}
        d={0.44}
        h={2.2}
        colorTecho="#A16207"
        colorIzq="#854D0E"
        colorDer="#713F12"
        borde={b}
      />
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={0.44}
        d={0.28}
        h={0.8}
        zOffset={2.2}
        colorTecho="#CA8A04"
        colorIzq="#A16207"
        colorDer="#854D0E"
        borde={b}
      />
    </g>
  );
}

export function MacetaPlantaSvg({ objeto, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const b = seleccionada ? '#F59E0B' : '#1E293B';
  const c = gridToScreen(objeto.gx + 0.5, objeto.gy + 0.5, camara);
  return (
    <g>
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={0.38}
        d={0.38}
        h={9}
        colorTecho="#7C2D12"
        colorIzq="#9A3412"
        colorDer="#7C2D12"
        borde={b}
      />
      <ellipse cx={c.x} cy={c.y - 14} rx={8} ry={5} fill="#15803D" stroke="#052E16" strokeWidth={0.8} />
      <ellipse cx={c.x - 4} cy={c.y - 17} rx={5} ry={3.5} fill="#16A34A" stroke="#052E16" strokeWidth={0.7} />
      <ellipse cx={c.x + 4} cy={c.y - 16} rx={5} ry={3.5} fill="#22C55E" stroke="#052E16" strokeWidth={0.7} />
      <ellipse cx={c.x} cy={c.y - 20} rx={4.5} ry={3.5} fill="#4ADE80" stroke="#052E16" strokeWidth={0.7} />
    </g>
  );
}

export function LamparaPieSvg({ objeto, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const b = seleccionada ? '#F59E0B' : '#1E293B';
  const c = gridToScreen(objeto.gx + 0.5, objeto.gy + 0.5, camara);
  return (
    <g>
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={0.3}
        d={0.3}
        h={3}
        colorTecho="#475569"
        colorIzq="#334155"
        colorDer="#1E293B"
        borde={b}
      />
      <line x1={c.x} y1={c.y - 3} x2={c.x} y2={c.y - 22} stroke="#64748B" strokeWidth={2} />
      <polygon
        points={puntosPoligono([
          { x: c.x - 6, y: c.y - 20 },
          { x: c.x + 6, y: c.y - 20 },
          { x: c.x + 4, y: c.y - 28 },
          { x: c.x - 4, y: c.y - 28 },
        ])}
        fill="#FDE68A"
        stroke={b}
        strokeWidth={0.9}
      />
      <ellipse cx={c.x} cy={c.y - 28} rx={4} ry={1.6} fill="#F59E0B" />
    </g>
  );
}

export function CamaComodaSvg({ objeto, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const b = seleccionada ? '#F59E0B' : '#291D14';
  const rot90 = (objeto.rotacion ?? 0) === 90;
  return (
    <g>
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={rot90 ? 0.54 : 0.78}
        d={rot90 ? 0.78 : 0.54}
        h={7}
        colorTecho="#78350F"
        colorIzq="#5C2D0C"
        colorDer="#451A03"
        borde={b}
      />
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={rot90 ? 0.48 : 0.72}
        d={rot90 ? 0.72 : 0.48}
        h={4}
        zOffset={7}
        colorTecho="#CBD5E1"
        colorIzq="#94A3B8"
        colorDer="#64748B"
        borde={b}
      />
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={rot90 ? 0.46 : 0.5}
        d={rot90 ? 0.5 : 0.46}
        h={2}
        zOffset={11}
        colorTecho="#B91C1C"
        colorIzq="#991B1B"
        colorDer="#7F1D1D"
        borde={b}
      />
    </g>
  );
}

export function MesaComedorSvg({ objeto, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const b = seleccionada ? '#F59E0B' : '#2E1B0E';
  return (
    <g>
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={0.44}
        d={0.44}
        h={9}
        colorTecho="#6D4325"
        colorIzq="#54321B"
        colorDer="#3E2311"
        borde={b}
      />
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        camara={camara}
        w={0.72}
        d={0.72}
        h={3.5}
        zOffset={9}
        colorTecho="#9C6B3F"
        colorIzq="#7D522D"
        colorDer="#5E3C20"
        borde={b}
      />
    </g>
  );
}
