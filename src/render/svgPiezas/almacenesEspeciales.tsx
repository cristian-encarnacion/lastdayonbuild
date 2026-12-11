import type { ObjetoColocado } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import { PrismaIso } from './PrismaIso';

interface Props {
  objeto: ObjetoColocado;
  seleccionada: boolean;
  camara?: CamaraIso;
}

export function AlmacenMaterialesSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.78} d={0.72} h={18} colorTecho="#525D6B" colorIzq="#3E4754" colorDer="#2D343E" borde="#181C22" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.82} d={0.76} h={4} zOffset={18} colorTecho="#B45309" colorIzq="#92400E" colorDer="#78350F" borde="#3B1A06" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.36} d={0.32} h={5} zOffset={22} colorTecho="#9A6F42" colorIzq="#7A542D" colorDer="#5E3E1F" borde="#2B1B0D" seleccionado={seleccionada} />
    </g>
  );
}

export function NeveraSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.54} d={0.52} h={17} colorTecho="#CBD5E1" colorIzq="#94A3B8" colorDer="#64748B" borde="#1E293B" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.56} d={0.54} h={1} zOffset={17} colorTecho="#38BDF8" colorIzq="#0284C7" colorDer="#0369A1" borde="#0C4A6E" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.54} d={0.52} h={8} zOffset={18} colorTecho="#E2E8F0" colorIzq="#CBD5E1" colorDer="#94A3B8" borde="#1E293B" seleccionado={seleccionada} />
    </g>
  );
}

export function NeveraPescadoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.52} h={13} colorTecho="#67E8F9" colorIzq="#06B6D4" colorDer="#0E7490" borde="#164E63" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.7} d={0.54} h={4} zOffset={13} colorTecho="#E0F2FE" colorIzq="#7DD3FC" colorDer="#38BDF8" borde="#0C4A6E" seleccionado={seleccionada} />
    </g>
  );
}

export function ArmeroSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.44} h={5} colorTecho="#3F4A56" colorIzq="#2D3742" colorDer="#1E252D" borde="#0F141A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.38} h={17} zOffset={5} colorTecho="#4D5D3B" colorIzq="#3C4A2D" colorDer="#2C3620" borde="#161C10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.44} h={3} zOffset={22} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function EstanteriaLibrosSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.4} h={4} colorTecho="#7C4D2B" colorIzq="#633A1D" colorDer="#4D2B14" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.36} h={7} zOffset={4} colorTecho="#B45309" colorIzq="#92400E" colorDer="#78350F" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.4} h={3} zOffset={11} colorTecho="#8B5A2B" colorIzq="#6E4420" colorDer="#543316" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.36} h={7} zOffset={14} colorTecho="#3B82F6" colorIzq="#2563EB" colorDer="#1D4ED8" borde="#1E3A8A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.42} h={3} zOffset={21} colorTecho="#9A6F42" colorIzq="#7A542D" colorDer="#5E3E1F" borde="#291508" seleccionado={seleccionada} />
    </g>
  );
}

export function BotiquinParedSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.52} d={0.42} h={20} colorTecho="#F1F5F9" colorIzq="#CBD5E1" colorDer="#94A3B8" borde="#334155" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.26} d={0.26} h={2} zOffset={20} colorTecho="#EF4444" colorIzq="#DC2626" colorDer="#B91C1C" borde="#7F1D1D" seleccionado={seleccionada} />
    </g>
  );
}

export function PercheroCosturaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.44} h={5} colorTecho="#8B5A2B" colorIzq="#6E4420" colorDer="#543316" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.58} d={0.38} h={8} zOffset={5} colorTecho="#D6C7B2" colorIzq="#B5A48B" colorDer="#8F7E66" borde="#423629" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.56} d={0.36} h={8} zOffset={13} colorTecho="#C26A4A" colorIzq="#9E5136" colorDer="#7A3C27" borde="#3B1A10" seleccionado={seleccionada} />
    </g>
  );
}

export function AlmacenChatarraSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.56} h={14} colorTecho="#785A40" colorIzq="#5E4530" colorDer="#473322" borde="#261A10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.54} d={0.44} h={5} zOffset={14} colorTecho="#D97706" colorIzq="#B45309" colorDer="#78350F" borde="#2E1B0E" seleccionado={seleccionada} />
    </g>
  );
}

export function AlmacenExplosivosSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.52} h={14} colorTecho="#4D5D3B" colorIzq="#3C4A2D" colorDer="#2C3620" borde="#161C10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.54} h={4} zOffset={14} colorTecho="#DC2626" colorIzq="#B91C1C" colorDer="#991B1B" borde="#450A0A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.24} d={0.24} h={2} zOffset={18} colorTecho="#FACC15" colorIzq="#EAB308" colorDer="#CA8A04" borde="#713F12" seleccionado={seleccionada} />
    </g>
  );
}

export function AlmacenEquipoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.52} h={22} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.5} d={0.4} h={4} zOffset={22} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function AlmacenPiezasSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.52} h={15} colorTecho="#2563EB" colorIzq="#1D4ED8" colorDer="#1E40AF" borde="#172554" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.54} h={4} zOffset={15} colorTecho="#F59E0B" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}

export function CajaDivisionSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.52} h={14} colorTecho="#334155" colorIzq="#1E293B" colorDer="#0F172A" borde="#020617" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.22} h={4} zOffset={14} colorTecho="#14B8A6" colorIzq="#0D9488" colorDer="#0F766E" borde="#042F2E" seleccionado={seleccionada} />
    </g>
  );
}

export function BarOtraRondaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.72} d={0.48} h={15} colorTecho="#6E3B26" colorIzq="#542B1B" colorDer="#3D1E12" borde="#1F0E08" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.76} d={0.52} h={3} zOffset={15} colorTecho="#D97706" colorIzq="#B45309" colorDer="#92400E" borde="#451A03" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.24} d={0.24} h={6} zOffset={18} colorTecho="#FDE68A" colorIzq="#F59E0B" colorDer="#D97706" borde="#78350F" seleccionado={seleccionada} />
    </g>
  );
}

export function TanqueCombustibleSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.68} h={4} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.56} d={0.56} h={17} zOffset={4} colorTecho="#DC2626" colorIzq="#B91C1C" colorDer="#991B1B" borde="#450A0A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.26} d={0.26} h={3} zOffset={21} colorTecho="#FACC15" colorIzq="#EAB308" colorDer="#CA8A04" borde="#713F12" seleccionado={seleccionada} />
    </g>
  );
}

export function AlmacenMineralesSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.68} d={0.58} h={13} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.52} d={0.42} h={5} zOffset={13} colorTecho="#94A3B8" colorIzq="#64748B" colorDer="#475569" borde="#1E293B" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.28} d={0.28} h={3} zOffset={18} colorTecho="#C26A3A" colorIzq="#9A4E27" colorDer="#783A1B" borde="#3D1C0B" seleccionado={seleccionada} />
    </g>
  );
}

export function CajaElectronicaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.64} d={0.52} h={14} colorTecho="#1E293B" colorIzq="#0F172A" colorDer="#020617" borde="#020617" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.54} h={3} zOffset={14} colorTecho="#10B981" colorIzq="#059669" colorDer="#047857" borde="#022C22" seleccionado={seleccionada} />
    </g>
  );
}

export function EstanteriaCargaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.7} d={0.48} h={4} colorTecho="#D97706" colorIzq="#B45309" colorDer="#78350F" borde="#2E1B0E" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.42} h={8} zOffset={4} colorTecho="#9A6F42" colorIzq="#7A542D" colorDer="#5E3E1F" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.7} d={0.48} h={3} zOffset={12} colorTecho="#F59E0B" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.42} h={8} zOffset={15} colorTecho="#64748B" colorIzq="#475569" colorDer="#334155" borde="#0F172A" seleccionado={seleccionada} />
    </g>
  );
}

export function DespensaMesaSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.62} d={0.5} h={14} colorTecho="#A66D3B" colorIzq="#8A572C" colorDer="#6D411D" borde="#361E0A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.66} d={0.54} h={3} zOffset={14} colorTecho="#E5C07B" colorIzq="#C69B56" colorDer="#9A7235" borde="#422B14" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.34} d={0.3} h={4} zOffset={17} colorTecho="#F97316" colorIzq="#EA580C" colorDer="#C2410C" borde="#431407" seleccionado={seleccionada} />
    </g>
  );
}

export function TriunfoSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.58} d={0.54} h={13} colorTecho="#5E3A24" colorIzq="#472B1A" colorDer="#331E12" borde="#1C0F08" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.36} d={0.36} h={8} zOffset={13} colorTecho="#FBBF24" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}

export function ManiquiSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.48} d={0.48} h={3} colorTecho="#8B5A2B" colorIzq="#6E4420" colorDer="#543316" borde="#291508" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.28} d={0.24} h={10} zOffset={3} colorTecho="#525D6B" colorIzq="#3E4754" colorDer="#2D343E" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.42} d={0.3} h={10} zOffset={13} colorTecho="#4D5D3B" colorIzq="#3C4A2D" colorDer="#2C3620" borde="#161C10" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.22} d={0.22} h={5} zOffset={23} colorTecho="#D6B99B" colorIzq="#B8997A" colorDer="#94765A" borde="#4A3828" seleccionado={seleccionada} />
    </g>
  );
}

export function CajaFuerteSvg({ objeto, seleccionada, camara }: Props) {
  return (
    <g>
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.58} d={0.56} h={19} colorTecho="#475569" colorIzq="#334155" colorDer="#1E293B" borde="#0F172A" seleccionado={seleccionada} />
      <PrismaIso gx={objeto.gx} gy={objeto.gy} rotacion={objeto.rotacion} camara={camara} w={0.28} d={0.28} h={2} zOffset={19} colorTecho="#FBBF24" colorIzq="#D97706" colorDer="#B45309" borde="#451A03" seleccionado={seleccionada} />
    </g>
  );
}
