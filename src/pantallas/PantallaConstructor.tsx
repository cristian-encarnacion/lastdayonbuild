import { EditorIsometrico } from '../render/EditorIsometrico';
import { BarraCostos } from '../ui/BarraCostos';
import { SidebarCatalogo } from '../ui/SidebarCatalogo';
import { SidebarPropiedades } from '../ui/SidebarPropiedades';
import { ToolbarHerramientas } from '../ui/ToolbarHerramientas';

export function PantallaConstructor() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <ToolbarHerramientas />
      <div className="flex flex-1 overflow-hidden">
        <SidebarCatalogo />
        <EditorIsometrico />
        <SidebarPropiedades />
      </div>
      <BarraCostos />
    </div>
  );
}
