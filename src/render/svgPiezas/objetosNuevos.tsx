import type { ObjetoColocado } from '../../datos/tipos';
import {
  CAMARA_DEFAULT,
  gridToScreen,
  type CamaraIso,
} from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

interface Props {
  objeto: ObjetoColocado;
  seleccionada: boolean;
  camara?: CamaraIso;
}

export function EstanteLingotesSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.48} h={5} colorTecho="#525D6B" colorIzq="#3E4754" colorDer="#2D343E" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.58} d={0.38} h={5} zOffset={5} colorTecho="#B45309" colorIzq="#92400E" colorDer="#78350F" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.46} h={4} zOffset={10} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.54} d={0.34} h={5} zOffset={14} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#1E293B" seleccionado={seleccionada} />
    </g>
  );
}

export function SecaderoCarneSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.38} h={3} colorTecho="#8B5A2B" colorIzq="#6E4420" colorDer="#543316" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.14} d={0.14} h={16} zOffset={3} colorTecho="#A16207" colorIzq="#854D0E" colorDer="#713F12" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.22} h={4} zOffset={16} colorTecho="#B91C1C" colorIzq="#991B1B" colorDer="#7F1D1D" borde="#450A0A" seleccionado={seleccionada} />
    </g>
  );
}

export function SoporteCurtirSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.44} h={4} colorTecho="#7C4D2B" colorIzq="#633A1D" colorDer="#4D2B14" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.56} d={0.3} h={14} zOffset={4} colorTecho="#C28852" colorIzq="#A16D3F" colorDer="#7D522D" borde="#3E2311" seleccionado={seleccionada} />
    </g>
  );
}

export function HogueraSvg({ objeto, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const c = gridToScreen(objeto.gx + 0.5, objeto.gy + 0.5, camara);
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.64} d={0.64} h={3} colorTecho="#6B7280" colorIzq="#4B5563" colorDer="#374151" borde="#1F2937" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.42} d={0.42} h={4} zOffset={3} colorTecho="#78350F" colorIzq="#5C2D0C" colorDer="#451A03" borde="#291508" seleccionado={seleccionada} />
      <polygon points={`${c.x - 5},${c.y - 7} ${c.x},${c.y - 18} ${c.x + 5},${c.y - 7}`} fill="#F97316" stroke="#9A3412" strokeWidth={0.8} />
      <polygon points={`${c.x - 2.5},${c.y - 7} ${c.x},${c.y - 14} ${c.x + 2.5},${c.y - 7}`} fill="#FACC15" />
    </g>
  );
}

export function HornilloSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.56} h={11} colorTecho="#6B7280" colorIzq="#4B5563" colorDer="#374151" borde="#1F2937" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.52} d={0.4} h={4} zOffset={11} colorTecho="#EA580C" colorIzq="#C2410C" colorDer="#9A3412" borde="#431407" seleccionado={seleccionada} />
    </g>
  );
}

export function BancoTrabajoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.74} d={0.52} h={10} colorTecho="#8B5A2B" colorIzq="#6E4420" colorDer="#543316" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.42} h={4} zOffset={10} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.22} d={0.22} h={5} zOffset={14} colorTecho="#94A3B8" colorIzq="#64748B" colorDer="#475569" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function MesaCosturaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.7} d={0.5} h={10} colorTecho="#9C6B3F" colorIzq="#7D522D" colorDer="#5E3C20" borde="#2E1B0E" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.34} d={0.28} h={5} zOffset={10} colorTecho="#334155" colorIzq="#1E293B" colorDer="#0F172A" borde="#020617" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.24} d={0.2} h={3} zOffset={10} colorTecho="#E2E8F0" colorIzq="#CBD5E1" colorDer="#94A3B8" borde="#334155" seleccionado={seleccionada} />
    </g>
  );
}

export function MesaMedicaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.52} h={11} colorTecho="#E2E8F0" colorIzq="#CBD5E1" colorDer="#94A3B8" borde="#334155" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.36} d={0.28} h={4} zOffset={11} colorTecho="#EF4444" colorIzq="#DC2626" colorDer="#B91C1C" borde="#7F1D1D" seleccionado={seleccionada} />
    </g>
  );
}

export function HornoRefinadoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.74} d={0.74} h={14} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.56} d={0.56} h={8} zOffset={14} colorTecho="#F97316" colorIzq="#7C2D12" colorDer="#581C0C" borde="#2A0E06" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.26} d={0.26} h={6} zOffset={22} colorTecho="#334155" colorIzq="#1E293B" colorDer="#0F172A" borde="#020617" seleccionado={seleccionada} />
    </g>
  );
}

export function MesaVertidoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.7} d={0.52} h={11} colorTecho="#6E4420" colorIzq="#543316" colorDer="#3E2311" borde="#241307" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.44} d={0.34} h={5} zOffset={11} colorTecho="#F59E0B" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}

export function PrensaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.64} h={9} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.5} d={0.46} h={11} zOffset={9} colorTecho="#3B82F6" colorIzq="#2563EB" colorDer="#1D4ED8" borde="#1E3A8A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.52} h={4} zOffset={20} colorTecho="#94A3B8" colorIzq="#64748B" colorDer="#475569" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function LaboratorioSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.74} d={0.56} h={12} colorTecho="#1E293B" colorIzq="#0F172A" colorDer="#020617" borde="#020617" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.6} d={0.4} h={6} zOffset={12} colorTecho="#38BDF8" colorIzq="#0284C7" colorDer="#0369A1" borde="#082F49" seleccionado={seleccionada} />
    </g>
  );
}

export function PuestoQuimicaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.74} d={0.54} h={11} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.42} d={0.32} h={8} zOffset={11} colorTecho="#4ADE80" colorIzq="#22C55E" colorDer="#16A34A" borde="#052E16" seleccionado={seleccionada} />
    </g>
  );
}

export function SistemaHidroponicoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.56} h={8} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#1E293B" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.58} d={0.42} h={6} zOffset={8} colorTecho="#4ADE80" colorIzq="#22C55E" colorDer="#15803D" borde="#052E16" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.46} h={3} zOffset={18} colorTecho="#A855F7" colorIzq="#9333EA" colorDer="#7E22CE" borde="#3B0764" seleccionado={seleccionada} />
    </g>
  );
}

export function BancoReparacionSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.74} d={0.54} h={11} colorTecho="#991B1B" colorIzq="#7F1D1D" colorDer="#450A0A" borde="#220505" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.54} d={0.36} h={5} zOffset={11} colorTecho="#FBBF24" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}

export function ExtractorSvg({
  objeto,
  seleccionada,
  camara,
  colorAcento,
}: Props & { colorAcento: string }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.74} d={0.74} h={6} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.48} d={0.48} h={13} zOffset={6} colorTecho={colorAcento} colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.28} d={0.28} h={6} zOffset={19} colorTecho="#FACC15" colorIzq="#EAB308" colorDer="#CA8A04" borde="#713F12" seleccionado={seleccionada} />
    </g>
  );
}

export function RadioSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.58} d={0.44} h={9} colorTecho="#785A40" colorIzq="#5E4530" colorDer="#473322" borde="#261A10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.46} d={0.34} h={8} zOffset={9} colorTecho="#4D5D3B" colorIzq="#3C4A2D" colorDer="#2C3620" borde="#161C10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.08} d={0.08} h={10} zOffset={17} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function CajaPerroSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={2} rotacion={objeto.rotacion} camara={camara} w={1.74} d={1.74} h={3} colorTecho="#8B5A2B" colorIzq="#6E4420" colorDer="#543316" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={2} rotacion={objeto.rotacion} camara={camara} w={1.36} d={1.36} h={12} zOffset={3} colorTecho="#A16207" colorIzq="#854D0E" colorDer="#713F12" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={2} rotacion={objeto.rotacion} camara={camara} w={1.48} d={1.48} h={4} zOffset={15} colorTecho="#7C2D12" colorIzq="#9A3412" colorDer="#7C2D12" borde="#3B0D02" seleccionado={seleccionada} />
    </g>
  );
}

export function GeneradorElectricoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.7} d={0.54} h={12} colorTecho="#F59E0B" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.44} d={0.36} h={4} zOffset={12} colorTecho="#334155" colorIzq="#1E293B" colorDer="#0F172A" borde="#020617" seleccionado={seleccionada} />
    </g>
  );
}

export function SierraCircularSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.56} h={10} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.46} d={0.14} h={9} zOffset={10} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#1E293B" seleccionado={seleccionada} />
    </g>
  );
}

export function EstacionDronSvg({ objeto, seleccionada, camara, mejora = false }: Props & { mejora?: boolean }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.74} d={0.64} h={8} colorTecho="#1E293B" colorIzq="#0F172A" colorDer="#020617" borde="#020617" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.48} d={0.42} h={5} zOffset={8} colorTecho={mejora ? '#F59E0B' : '#06B6D4'} colorIzq={mejora ? '#D97706' : '#0891B2'} colorDer={mejora ? '#B45309' : '#0E7490'} borde="#083344" seleccionado={seleccionada} />
    </g>
  );
}

export function PuestoPerrobotSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={2} rotacion={objeto.rotacion} camara={camara} w={1.72} d={1.62} h={6} colorTecho="#334155" colorIzq="#1E293B" colorDer="#0F172A" borde="#020617" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={2} rotacion={objeto.rotacion} camara={camara} w={1.24} d={1.16} h={9} zOffset={6} colorTecho="#38BDF8" colorIzq="#0284C7" colorDer="#0369A1" borde="#082F49" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={2} rotacion={objeto.rotacion} camara={camara} w={0.56} d={0.56} h={5} zOffset={15} colorTecho="#F59E0B" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}

export function MotoSvg({ objeto, seleccionada, camara, averiada = false }: Props & { averiada?: boolean }) {
  return (
    <g>
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        spanX={2}
        spanY={averiada ? 1 : 2}
        rotacion={objeto.rotacion}
        camara={camara}
        w={1.58}
        d={averiada ? 0.68 : 0.96}
        h={8}
        colorTecho={averiada ? '#78716C' : '#334155'}
        colorIzq={averiada ? '#57534E' : '#1E293B'}
        colorDer={averiada ? '#44403C' : '#0F172A'}
        borde="#020617"
        seleccionado={seleccionada}
      />
      <PrismaIso
        gx={objeto.gx}
        gy={objeto.gy}
        spanX={2}
        spanY={averiada ? 1 : 2}
        rotacion={objeto.rotacion}
        camara={camara}
        w={0.92}
        d={0.52}
        h={7}
        zOffset={8}
        colorTecho={averiada ? '#9A3412' : '#DC2626'}
        colorIzq={averiada ? '#7C2D12' : '#B91C1C'}
        colorDer={averiada ? '#581C0C' : '#991B1B'}
        borde="#450A0A"
        seleccionado={seleccionada}
      />
    </g>
  );
}

export function GarajeAtvSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={4} spanY={3} rotacion={objeto.rotacion} camara={camara} w={3.78} d={2.78} h={25} colorTecho="#4D5D3B" colorIzq="#3C4A2D" colorDer="#2C3620" borde="#161C10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={4} spanY={3} rotacion={objeto.rotacion} camara={camara} w={3.86} d={2.86} h={4} zOffset={25} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function TodoterrenoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={3} spanY={3} rotacion={objeto.rotacion} camara={camara} w={2.7} d={2.2} h={10} colorTecho="#334155" colorIzq="#1E293B" colorDer="#0F172A" borde="#020617" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={3} spanY={3} rotacion={objeto.rotacion} camara={camara} w={2.2} d={1.7} h={11} zOffset={10} colorTecho="#4D5D3B" colorIzq="#3C4A2D" colorDer="#2C3620" borde="#161C10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={3} spanY={3} rotacion={objeto.rotacion} camara={camara} w={1.2} d={1.2} h={6} zOffset={21} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function LanchaMotoraSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={4} rotacion={objeto.rotacion} camara={camara} w={1.68} d={3.68} h={9} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#1E293B" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={2} spanY={4} rotacion={objeto.rotacion} camara={camara} w={1.24} d={2.4} h={8} zOffset={9} colorTecho="#2563EB" colorIzq="#1D4ED8" colorDer="#1E40AF" borde="#172554" seleccionado={seleccionada} />
    </g>
  );
}

export function MascotaEstacionSvg({ objeto, seleccionada, camara, span = 1, color = '#D97706' }: Props & { span?: number; color?: string }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={span} spanY={span} rotacion={objeto.rotacion} camara={camara} w={span * 0.72} d={span * 0.72} h={4} colorTecho="#9C6B3F" colorIzq="#7D522D" colorDer="#5E3C20" borde="#2E1B0E" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} spanX={span} spanY={span} rotacion={objeto.rotacion} camara={camara} w={span * 0.48} d={span * 0.48} h={10} zOffset={4} colorTecho={color} colorIzq="#78350F" colorDer="#5C2D0C" borde="#291508" seleccionado={seleccionada} />
    </g>
  );
}

export function BloqueHieloSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.72} h={18} colorTecho="#BAE6FD" colorIzq="#7DD3FC" colorDer="#38BDF8" borde="#0284C7" seleccionado={seleccionada} />
  );
}

export function MuebleAltoSvg({ objeto, seleccionada, camara, techo, izq, der, altura = 22 }: Props & { techo: string; izq: string; der: string; altura?: number }) {
  return (
    <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.44} h={altura} colorTecho={techo} colorIzq={izq} colorDer={der} borde="#1E293B" seleccionado={seleccionada} />
  );
}

export function DuchaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.68} h={3} colorTecho="#8B5A2B" colorIzq="#6E4420" colorDer="#543316" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.56} d={0.56} h={19} zOffset={3} colorTecho="#A16207" colorIzq="#854D0E" colorDer="#713F12" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.4} d={0.4} h={4} zOffset={22} colorTecho="#38BDF8" colorIzq="#0284C7" colorDer="#0369A1" borde="#0C4A6E" seleccionado={seleccionada} />
    </g>
  );
}

export function BombaManualSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.64} h={5} colorTecho="#6B7280" colorIzq="#4B5563" colorDer="#374151" borde="#1F2937" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.28} d={0.28} h={15} zOffset={5} colorTecho="#DC2626" colorIzq="#B91C1C" colorDer="#991B1B" borde="#450A0A" seleccionado={seleccionada} />
    </g>
  );
}

export function SofaSvg({ objeto, seleccionada, camara, pantano = false }: Props & { pantano?: boolean }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.78} d={0.54} h={7} colorTecho={pantano ? '#4D7C0F' : '#B91C1C'} colorIzq={pantano ? '#3F6212' : '#991B1B'} colorDer={pantano ? '#365314' : '#7F1D1D'} borde="#1C1917" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.78} d={0.22} h={7} zOffset={7} colorTecho={pantano ? '#65A30D' : '#DC2626'} colorIzq={pantano ? '#4D7C0F' : '#B91C1C'} colorDer={pantano ? '#3F6212' : '#991B1B'} borde="#1C1917" seleccionado={seleccionada} />
    </g>
  );
}

export function TrampaSvg({ objeto, seleccionada, camara, variante }: Props & { variante: 'pinchos' | 'cable' | 'espino' }) {
  if (variante === 'cable') {
    return (
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.78} d={0.2} h={4} colorTecho="#D97706" colorIzq="#B45309" colorDer="#78350F" borde="#291508" seleccionado={seleccionada} />
    );
  }
  if (variante === 'espino') {
    return (
      <g>
        <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.82} d={0.34} h={5} colorTecho="#94A3B8" colorIzq="#64748B" colorDer="#475569" borde="#0F172A" seleccionado={seleccionada} />
        <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.24} h={5} zOffset={5} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#1E293B" seleccionado={seleccionada} />
      </g>
    );
  }
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.82} d={0.82} h={3} colorTecho="#78350F" colorIzq="#5C2D0C" colorDer="#451A03" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.6} d={0.6} h={6} zOffset={3} colorTecho="#A16207" colorIzq="#854D0E" colorDer="#713F12" borde="#291508" seleccionado={seleccionada} />
    </g>
  );
}

export function TrofeoParedSvg({ objeto, seleccionada, camara, color }: Props & { color: string }) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.48} d={0.24} h={10} zOffset={8} colorTecho="#78350F" colorIzq="#5C2D0C" colorDer="#451A03" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.34} d={0.26} h={7} zOffset={11} colorTecho={color} colorIzq={color} colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function PlantaJardinSvg({ objeto, seleccionada, camara = CAMARA_DEFAULT, copa = '#16A34A', flor }: Props & { copa?: string; flor?: string }) {
  const c = gridToScreen(objeto.gx + 0.5, objeto.gy + 0.5, camara);
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} camara={camara} w={0.56} d={0.56} h={4} colorTecho="#78350F" colorIzq="#5C2D0C" colorDer="#451A03" borde="#291508" seleccionado={seleccionada} />
      <ellipse cx={c.x} cy={c.y - 11} rx={9} ry={6} fill={copa} stroke="#052E16" strokeWidth={0.8} />
      <ellipse cx={c.x} cy={c.y - 16} rx={6.5} ry={4.5} fill={flor ?? copa} stroke="#052E16" strokeWidth={0.7} />
    </g>
  );
}

export function EstanqueDecorativoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.84} d={0.84} h={3} colorTecho="#6B7280" colorIzq="#4B5563" colorDer="#374151" borde="#1F2937" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.64} h={1.2} zOffset={3} colorTecho="#38BDF8" colorIzq="#0284C7" colorDer="#0369A1" borde="#0C4A6E" seleccionado={seleccionada} />
    </g>
  );
}

export function EsculturaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.66} h={6} colorTecho="#9CA3AF" colorIzq="#6B7280" colorDer="#4B5563" borde="#1F2937" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.42} d={0.42} h={16} zOffset={6} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#1E293B" seleccionado={seleccionada} />
    </g>
  );
}
