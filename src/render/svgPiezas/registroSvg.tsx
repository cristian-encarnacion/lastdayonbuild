import type { ObjetoColocado, PiezaColocada } from '../../datos/tipos';
import type { CamaraIso } from '../../dominio/isometria';
import {
  AlmacenChatarraSvg,
  AlmacenEquipoSvg,
  AlmacenExplosivosSvg,
  AlmacenMaterialesSvg,
  AlmacenMineralesSvg,
  AlmacenPiezasSvg,
  ArmeroSvg,
  BarOtraRondaSvg,
  BotiquinParedSvg,
  CajaDivisionSvg,
  CajaElectronicaSvg,
  CajaFuerteSvg,
  DespensaMesaSvg,
  EstanteriaCargaSvg,
  EstanteriaLibrosSvg,
  ManiquiSvg,
  NeveraPescadoSvg,
  NeveraSvg,
  PercheroCosturaSvg,
  TanqueCombustibleSvg,
  TriunfoSvg,
} from './almacenesEspeciales';
import { BancoCarpinteriaSvg } from './banco_carpinteria';
import { BaulSvg } from './baul';
import { BovedaBlindadaSvg } from './boveda_blindada';
import { CajaPequenaSvg } from './caja_pequena';
import { CofreSvg } from './cofre';
import {
  CamaComodaSvg,
  FelpudoSvg,
  LamparaPieSvg,
  MacetaPlantaSvg,
  MesaComedorSvg,
} from './decorMuebles';
import { EstanteriaSvg } from './estanteria';
import { GarajeSvg } from './garaje';
import { HornoFundicionSvg } from './horno_fundicion';
import { HuertoSvg } from './huerto';
import { MesaCanteroSvg } from './mesa_cantero';
import { ParedSvg } from './pared';
import { PuertaSvg } from './puerta';
import { RecicladoraSvg } from './recicladora';
import { RecolectorLluviaSvg } from './recolector_lluvia';
import { SueloSvg } from './suelo';
import { VentanaSvg } from './ventana';
import {
  BancoReparacionSvg,
  BancoTrabajoSvg,
  BloqueHieloSvg,
  BombaManualSvg,
  CajaPerroSvg,
  DuchaSvg,
  EsculturaSvg,
  EstacionDronSvg,
  EstanqueDecorativoSvg,
  EstanteLingotesSvg,
  ExtractorSvg,
  GarajeAtvSvg,
  GeneradorElectricoSvg,
  HogueraSvg,
  HornilloSvg,
  HornoRefinadoSvg,
  LaboratorioSvg,
  LanchaMotoraSvg,
  MascotaEstacionSvg,
  MesaCosturaSvg,
  MesaMedicaSvg,
  MesaVertidoSvg,
  MotoSvg,
  MuebleAltoSvg,
  PlantaJardinSvg,
  PrensaSvg,
  PuestoPerrobotSvg,
  PuestoQuimicaSvg,
  RadioSvg,
  SecaderoCarneSvg,
  SierraCircularSvg,
  SistemaHidroponicoSvg,
  SofaSvg,
  SoporteCurtirSvg,
  TodoterrenoSvg,
  TrampaSvg,
  TrofeoParedSvg,
} from './objetosNuevos';

export function renderPiezaSvg(
  pieza: PiezaColocada,
  seleccionada: boolean,
  camara?: CamaraIso,
  abierta?: boolean
) {
  switch (pieza.tipo) {
    case 'suelo':
      return <SueloSvg pieza={pieza} seleccionada={seleccionada} camara={camara} />;
    case 'pared':
      return <ParedSvg pieza={pieza} seleccionada={seleccionada} camara={camara} />;
    case 'puerta':
      return <PuertaSvg pieza={pieza} seleccionada={seleccionada} camara={camara} abierta={abierta} />;
    case 'ventana':
      return <VentanaSvg pieza={pieza} seleccionada={seleccionada} camara={camara} />;
  }
}

export function renderObjetoSvg(
  objeto: ObjetoColocado,
  seleccionada: boolean,
  camara?: CamaraIso
) {
  switch (objeto.objetoId) {
    case 'caja_pequena':
      return <CajaPequenaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'cofre':
      return <CofreSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'baul':
      return <BaulSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'estanteria':
      return <EstanteriaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'almacen_materiales':
      return <AlmacenMaterialesSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'nevera':
      return <NeveraSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'nevera_pescado':
      return <NeveraPescadoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'armero':
      return <ArmeroSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'estanteria_libros':
      return <EstanteriaLibrosSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'botiquin_pared':
      return <BotiquinParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'perchero_costura':
      return <PercheroCosturaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'almacen_chatarra':
      return <AlmacenChatarraSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'almacen_explosivos':
      return <AlmacenExplosivosSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'almacen_equipo':
      return <AlmacenEquipoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'almacen_piezas':
      return <AlmacenPiezasSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'caja_division':
      return <CajaDivisionSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'bar_otra_ronda':
      return <BarOtraRondaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'tanque_combustible':
      return <TanqueCombustibleSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'almacen_minerales':
      return <AlmacenMineralesSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'caja_electronica':
      return <CajaElectronicaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'estanteria_carga':
      return <EstanteriaCargaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'despensa_mesa':
      return <DespensaMesaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'triunfo':
      return <TriunfoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'maniqui':
      return <ManiquiSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'caja_fuerte':
      return <CajaFuerteSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'mesa_cantero':
      return <MesaCanteroSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'banco_carpinteria':
      return <BancoCarpinteriaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'recicladora':
      return <RecicladoraSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'horno_fundicion':
      return <HornoFundicionSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'recolector_lluvia':
      return <RecolectorLluviaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'huerto':
      return <HuertoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'garaje':
      return <GarajeSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'boveda_blindada':
      return <BovedaBlindadaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'felpudo':
      return <FelpudoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'maceta_planta':
      return <MacetaPlantaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'lampara_pie':
      return <LamparaPieSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'cama_comoda':
      return <CamaComodaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'mesa_comedor':
      return <MesaComedorSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'estante_lingotes':
      return <EstanteLingotesSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'secadero_carne':
      return <SecaderoCarneSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'soporte_curtir':
      return <SoporteCurtirSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'hoguera':
      return <HogueraSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'hornillo':
      return <HornilloSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'banco_trabajo':
      return <BancoTrabajoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'mesa_costura':
      return <MesaCosturaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'mesa_medica':
      return <MesaMedicaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'horno_refinado':
      return <HornoRefinadoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'mesa_vertido':
      return <MesaVertidoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'prensa':
      return <PrensaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'laboratorio':
      return <LaboratorioSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'puesto_quimica':
      return <PuestoQuimicaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'sistema_hidroponico':
      return <SistemaHidroponicoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'banco_reparacion':
      return <BancoReparacionSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'extractor_aluminio':
      return <ExtractorSvg objeto={objeto} seleccionada={seleccionada} camara={camara} colorAcento="#94A3B8" />;
    case 'extractor_cobre':
      return <ExtractorSvg objeto={objeto} seleccionada={seleccionada} camara={camara} colorAcento="#D97706" />;
    case 'extractor_titanio':
      return <ExtractorSvg objeto={objeto} seleccionada={seleccionada} camara={camara} colorAcento="#38BDF8" />;
    case 'extractor_azufre':
      return <ExtractorSvg objeto={objeto} seleccionada={seleccionada} camara={camara} colorAcento="#FACC15" />;
    case 'extractor_eco':
      return <ExtractorSvg objeto={objeto} seleccionada={seleccionada} camara={camara} colorAcento="#A855F7" />;
    case 'radio':
      return <RadioSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'caja_perro':
      return <CajaPerroSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'generador_electrico':
      return <GeneradorElectricoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'sierra_circular':
      return <SierraCircularSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'puesto_carga_dron':
      return <EstacionDronSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'banco_mejora_dron':
      return <EstacionDronSvg objeto={objeto} seleccionada={seleccionada} camara={camara} mejora />;
    case 'moto':
      return <MotoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'garaje_atv':
      return <GarajeAtvSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'todoterreno':
      return <TodoterrenoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'lancha_motora':
      return <LanchaMotoraSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'arbol_gatos':
      return <MascotaEstacionSvg objeto={objeto} seleccionada={seleccionada} camara={camara} span={1} color="#F59E0B" />;
    case 'corral_gatos':
      return <MascotaEstacionSvg objeto={objeto} seleccionada={seleccionada} camara={camara} span={2} color="#FB923C" />;
    case 'puesto_perrobot':
      return <PuestoPerrobotSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'moto_averiada':
      return <MotoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} averiada />;
    case 'bloque_hielo':
      return <BloqueHieloSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'motor_atv_averiado':
      return <GeneradorElectricoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'armario':
      return <MuebleAltoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} techo="#8B5A2B" izq="#6E4420" der="#543316" altura={24} />;
    case 'ducha':
      return <DuchaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'espejo':
      return <MuebleAltoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} techo="#BAE6FD" izq="#7DD3FC" der="#38BDF8" altura={21} />;
    case 'bomba_manual':
      return <BombaManualSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'soporte_armas':
      return <MuebleAltoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} techo="#64748B" izq="#475569" der="#334155" altura={20} />;
    case 'bano_exterior':
      return <MuebleAltoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} techo="#7C4D2B" izq="#633A1D" der="#4D2B14" altura={24} />;
    case 'gramofono':
      return <MuebleAltoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} techo="#F59E0B" izq="#78350F" der="#5C2D0C" altura={16} />;
    case 'sofa_acogedor':
      return <SofaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'guardian_cienaga':
      return <SofaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} pantano />;
    case 'trampa_pinchos':
      return <TrampaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} variante="pinchos" />;
    case 'trampa_cable':
      return <TrampaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} variante="cable" />;
    case 'alambre_espino':
      return <TrampaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} variante="espino" />;
    case 'cabeza_ciego':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#DC2626" />;
    case 'cabeza_bruja':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#7E22CE" />;
    case 'picea':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#15803D" />;
    case 'parterre_neumatico':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#22C55E" flor="#FACC15" />;
    case 'bano_flores':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#16A34A" flor="#F472B6" />;
    case 'estanque_decorativo':
      return <EstanqueDecorativoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'escultura':
      return <EsculturaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
    case 'comedero_caballos':
      return <MuebleAltoSvg objeto={objeto} seleccionada={seleccionada} camara={camara} techo="#9C6B3F" izq="#7D522D" der="#5E3C20" altura={11} />;
    case 'retono_pino':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#166534" />;
    case 'retono_roble':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#65A30D" />;
    case 'retono_cerezo':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#EC4899" flor="#F9A8D4" />;
    case 'seto':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#22C55E" />;
    case 'espirea':
      return <PlantaJardinSvg objeto={objeto} seleccionada={seleccionada} camara={camara} copa="#4ADE80" flor="#FFFFFF" />;
    case 'tablon_trofeos':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#38BDF8" />;
    case 'mirada_depredadora':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#EF4444" />;
    case 'mirada_toxica':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#84CC16" />;
    case 'mirada_escalofriante':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#38BDF8" />;
    case 'coagulo_sangre':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#991B1B" />;
    case 'dulce_pareja':
      return <TrofeoParedSvg objeto={objeto} seleccionada={seleccionada} camara={camara} color="#EC4899" />;
    default:
      return <CajaPequenaSvg objeto={objeto} seleccionada={seleccionada} camara={camara} />;
  }
}
