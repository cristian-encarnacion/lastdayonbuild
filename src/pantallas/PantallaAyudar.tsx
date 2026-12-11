import { ExternalLink, Github, Heart, User } from 'lucide-react';
import { t } from '../datos/i18n';
import { useBaseStore } from '../estado/useBaseStore';

const PAYPAL_URL = 'https://paypal.me/cristianjosue0';
const GITHUB_PROFILE_URL = 'https://github.com/cristian-encarnacion';

export function PantallaAyudar() {
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);

  return (
    <main className="flex-1 overflow-y-auto bg-[#141619] px-6 py-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="border-b border-[#2E343D] pb-4">
          <h1 className="font-display text-2xl font-semibold text-[#F1EFEA]">
            {tr.ayudarTitulo}
          </h1>
          <p className="mt-1 text-sm text-[#9AA0A6]">{tr.ayudarSubtitulo}</p>
        </div>

        <section className="rounded-lg border border-[#2E343D] bg-[#1C1F24] p-5 space-y-2.5">
          <h2 className="text-sm font-semibold text-[#F1EFEA]">{tr.ayudarSobreTitulo}</h2>
          <p className="text-sm leading-relaxed text-[#D4D1CA]">
            {tr.ayudarSobreParrafo}
          </p>
        </section>

        <section className="rounded-lg border border-amber-500/35 bg-[#1C1F24] p-5 space-y-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-amber-400">
              <Heart className="h-4 w-4" />
              <h2 className="text-sm font-semibold text-[#F1EFEA]">
                {tr.ayudarPaypalTitulo}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#9AA0A6]">
              {tr.ayudarPaypalDesc}
            </p>
          </div>
          <a
            href={PAYPAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500 transition-colors"
          >
            <Heart className="h-3.5 w-3.5" />
            <span>{tr.ayudarPaypalBtn}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </section>

        <section className="rounded-lg border border-[#2E343D] bg-[#1C1F24] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2">
              <Github className="h-4 w-4 text-[#F1EFEA]" />
              <h2 className="text-sm font-semibold text-[#F1EFEA]">
                {tr.ayudarCreadorTitulo}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded border border-[#2E343D] bg-[#141619] px-2.5 py-1 text-xs text-[#D4D1CA]">
              <User className="h-3.5 w-3.5 text-amber-400" />
              <span>{tr.ayudarCreadorLabel}:</span>
              <span className="font-mono font-semibold text-[#F1EFEA]">
                cristian-encarnacion
              </span>
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#9AA0A6]">
            {tr.ayudarCreadorDesc}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#2E343D] bg-[#252A31] px-3.5 py-2 text-xs font-semibold text-[#F1EFEA] hover:border-amber-500 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{tr.ayudarVerPerfil}</span>
              <ExternalLink className="h-3 w-3 text-[#9AA0A6]" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
