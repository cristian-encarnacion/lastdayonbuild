import { useEffect } from 'react';
import { useBaseStore } from './estado/useBaseStore';
import { PantallaAyudar } from './pantallas/PantallaAyudar';
import { PantallaConstructor } from './pantallas/PantallaConstructor';
import { PantallaJuego } from './pantallas/PantallaJuego';
import { PantallaPrincipal } from './pantallas/PantallaPrincipal';
import { PantallaSettings } from './pantallas/PantallaSettings';
import { BarraSuperior } from './ui/BarraSuperior';

export default function App() {
  const inicializarPersistencia = useBaseStore((s) => s.inicializarPersistencia);
  const pantalla = useBaseStore((s) => s.pantalla);

  useEffect(() => {
    inicializarPersistencia();
  }, [inicializarPersistencia]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#141619] text-[#F1EFEA]">
      <BarraSuperior />
      {pantalla === 'principal' && <PantallaPrincipal />}
      {pantalla === 'constructor' && <PantallaConstructor />}
      {pantalla === 'juego' && <PantallaJuego />}
      {pantalla === 'settings' && <PantallaSettings />}
      {pantalla === 'ayudar' && <PantallaAyudar />}
    </div>
  );
}
