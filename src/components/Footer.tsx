import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#12061E] text-[#F8F5ED]">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Marca e informações locais */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#391578] ring-1 ring-white/15">
                <img
                  src={BRAND_CONFIG.media.logo}
                  alt="Logo Fruit Power Açaí"
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-lg font-bold text-white">
                Fruit Power{' '}
                <span className="text-xs font-semibold tracking-wider text-[#96E43D] uppercase">
                  Açaí
                </span>
              </span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F8F5ED]/72">
              {BRAND_CONFIG.location}
              <br />
              {BRAND_CONFIG.hours.full}
            </p>
          </div>

          {/* Navegação essencial */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#96E43D] uppercase">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5ED]/80">
              {BRAND_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Canais oficiais */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#96E43D] uppercase">
              Canais Oficiais
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5ED]/80">
              <li>
                <a
                  href={BRAND_CONFIG.links.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#96E43D]"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.links.ifood}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#96E43D]"
                >
                  iFood
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#96E43D]"
                >
                  Instagram (@fruitpower_fabrica)
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#96E43D]"
                >
                  Facebook
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha final */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#F8F5ED]/55 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BRAND_CONFIG.name}. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href={BRAND_CONFIG.links.newneo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F8F5ED]/82 transition-colors duration-150 hover:text-[#96E43D]"
            >
              NEWNEO
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
